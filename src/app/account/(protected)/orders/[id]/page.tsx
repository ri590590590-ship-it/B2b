import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/config";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { OrderWithItems } from "@/types";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Order #${id.slice(0, 8)} | ${siteConfig.name}`,
  };
}

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="rounded-lg bg-accent-50 p-6 text-center">
        <p className="text-accent-800">
          Supabase is not configured. Set up your .env.local file to view orders.
        </p>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/account/login");
  }

  let order: OrderWithItems | null = null;
  let error: string | null = null;

  try {
    order = await getOrderById(id, user.id);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load order";
  }

  if (!order && !error) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/account/orders"
        className="mb-4 inline-flex items-center text-sm text-brand-600 hover:text-brand-700"
      >
        &larr; Back to Orders
      </Link>

      {error && (
        <div className="mt-4 rounded-lg bg-error-50 p-4 text-sm text-error-700">
          {error}
        </div>
      )}

      {order && (
        <>
          <h1 className="text-2xl font-bold text-neutral-900">
            Order #{order.id.slice(0, 8)}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Placed on{" "}
            {new Date(order.created_at).toLocaleDateString("en-PK", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <div className="mt-2">
            <span className="badge badge-brand">{order.status}</span>
          </div>

          {/* Order Items */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-neutral-900">Items</h2>
            <div className="mt-4 space-y-3">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="card-glass flex items-center justify-between p-4"
                >
                  <div>
                    <p className="font-medium text-neutral-900">
                      {item.product_name}
                    </p>
                    <p className="text-sm text-neutral-500">
                      SKU: {item.product_sku} &times; {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium text-neutral-900">
                    Rs.{" "}
                    {Number(item.unit_price * item.quantity).toLocaleString(
                      "en-PK"
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-8">
            <div className="card-glass p-6">
              <h2 className="text-lg font-semibold text-neutral-900">
                Order Summary
              </h2>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Subtotal</span>
                  <span className="text-neutral-900">
                    Rs.{" "}
                    {Number(order.total).toLocaleString("en-PK")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Shipping</span>
                  <span className="text-neutral-900">
                    To be calculated
                  </span>
                </div>
                <hr className="border-neutral-200" />
                <div className="flex justify-between font-medium">
                  <span className="text-neutral-900">Total</span>
                  <span className="text-neutral-900">
                    Rs.{" "}
                    {Number(order.total).toLocaleString("en-PK")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="mt-8">
            <div className="card-glass p-6">
              <h2 className="text-lg font-semibold text-neutral-900">
                Customer Information
              </h2>
              <div className="mt-4 space-y-2 text-sm">
                <p>
                  <span className="text-neutral-500">Name:</span>{" "}
                  <span className="text-neutral-900">
                    {order.customer_name}
                  </span>
                </p>
                <p>
                  <span className="text-neutral-500">Phone:</span>{" "}
                  <span className="text-neutral-900">
                    {order.customer_phone}
                  </span>
                </p>
                <p>
                  <span className="text-neutral-500">Email:</span>{" "}
                  <span className="text-neutral-900">
                    {order.customer_email}
                  </span>
                </p>
                <p>
                  <span className="text-neutral-500">City:</span>{" "}
                  <span className="text-neutral-900">
                    {order.city}
                  </span>
                </p>
                <p>
                  <span className="text-neutral-500">Address:</span>{" "}
                  <span className="text-neutral-900">
                    {order.delivery_address}
                  </span>
                </p>
                {order.notes && (
                  <p>
                    <span className="text-neutral-500">Notes:</span>{" "}
                    <span className="text-neutral-900">
                      {order.notes}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
