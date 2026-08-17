import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/config";
import Link from "next/link";
import type { OrderWithItems } from "@/types";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Order Confirmed #${id.slice(0, 8)} | ${siteConfig.name}`,
  };
}

export default async function OrderConfirmationPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="container-custom section-padding">
        <div className="mx-auto max-w-2xl text-center">
          <div className="rounded-lg bg-accent-50 p-8">
            <h1 className="text-2xl font-bold text-neutral-900">Order Placed!</h1>
            <p className="mt-2 text-neutral-500">
              Your order has been submitted. We will contact you shortly.
            </p>
            <p className="mt-4 text-sm text-accent-600">
              Order ID: {id.slice(0, 8)}
            </p>
            <Link href="/" className="btn-primary btn-md mt-6 inline-block">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let order: OrderWithItems | null = null;
  let error: string | null = null;

  try {
    order = await getOrderById(id, user?.id || "");
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load order";
  }

  if (!order && !error) {
    notFound();
  }

  return (
    <div className="container-custom section-padding">
      <div className="mx-auto max-w-2xl">
        {error && (
          <div className="rounded-lg bg-accent-50 p-8 text-center">
            <h1 className="text-2xl font-bold text-neutral-900">Order Placed!</h1>
            <p className="mt-2 text-neutral-500">
              Your order has been submitted. We will contact you shortly.
            </p>
            <p className="mt-4 text-sm text-accent-600">
              Order ID: {id.slice(0, 8)}
            </p>
            <Link href="/" className="btn-primary btn-md mt-6 inline-block">
              Return Home
            </Link>
          </div>
        )}

        {order && (
          <>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-50">
                <svg className="h-8 w-8 text-success-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="mt-4 text-2xl font-bold text-neutral-900">
                Order Confirmed!
              </h1>
              <p className="mt-2 text-neutral-500">
                Thank you for your order. We&apos;ll send you a confirmation shortly.
              </p>
              <p className="mt-1 text-sm text-neutral-400">
                Order #{order.id.slice(0, 8)}
              </p>
            </div>

            <div className="mt-8 space-y-4">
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
                      Qty: {item.quantity} &times; Rs.{" "}
                      {Number(item.unit_price).toLocaleString("en-PK")}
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

            <div className="mt-6 rounded-lg bg-brand-50 p-4">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-brand-900">Total</span>
                <span className="text-brand-900">
                  Rs.{" "}
                  {Number(order.total).toLocaleString("en-PK")}
                </span>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/account/orders"
                className="btn-primary btn-md"
              >
                View My Orders
              </Link>
              <Link
                href="/products"
                className="btn-secondary btn-md ml-4"
              >
                Continue Shopping
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
