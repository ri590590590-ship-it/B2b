import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_name,
      customer_email,
      customer_phone,
      company,
      delivery_address,
      city,
      notes,
      payment_method,
      items,
      subtotal,
    } = body;

    // Validation
    if (!customer_name || !customer_email || !customer_phone || !delivery_address || !city) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Order must contain at least one item" },
        { status: 400 }
      );
    }

    // Calculate total server-side (never trust client-submitted totals)
    let calculatedSubtotal = 0;
    for (const item of items) {
      if (!item.product_id || !item.quantity || !item.unit_price) {
        return NextResponse.json(
          { success: false, error: "Invalid item data" },
          { status: 400 }
        );
      }
      const itemTotal = Number(item.unit_price) * Number(item.quantity);
      if (itemTotal < 0) {
        return NextResponse.json(
          { success: false, error: "Invalid item pricing" },
          { status: 400 }
        );
      }
      calculatedSubtotal += itemTotal;
    }

    // Get current user
    const supabase = await createClient();
    let user = null;
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      user = data.user;
    }

    // Generate order number
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomPart = String(Math.floor(Math.random() * 99999)).padStart(5, "0");
    const orderNumber = `NE-${datePart}-${randomPart}`;

    // Create order using admin client to bypass RLS for insert
    const adminClient = createAdminClient();

    const { data: order, error: orderError } = await adminClient
      .from("orders")
      .insert({
        user_id: user?.id || null,
        order_number: orderNumber,
        customer_name,
        customer_email,
        customer_phone,
        company: company || null,
        delivery_address,
        city,
        notes: notes || null,
        subtotal: calculatedSubtotal,
        total: calculatedSubtotal,
        status: "pending",
        payment_method: payment_method || null,
        payment_status: "unpaid",
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error("Error creating order:", orderError);
      return NextResponse.json(
        { success: false, error: "Failed to create order" },
        { status: 500 }
      );
    }

    // Create order items
    const orderItems = items.map((item: { product_id?: string; product_name: string; product_sku: string; quantity: number; unit_price: number }) => ({
      order_id: order.id,
      product_id: item.product_id || null,
      product_name: item.product_name,
      product_sku: item.product_sku,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: Number(item.unit_price) * Number(item.quantity),
    }));

    const { error: itemsError } = await adminClient
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      console.error("Error creating order items:", itemsError);
      // Clean up the order if items fail
      await adminClient.from("orders").delete().eq("id", order.id);
      return NextResponse.json(
        { success: false, error: "Failed to create order items" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: order.id,
        order_number: orderNumber,
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
