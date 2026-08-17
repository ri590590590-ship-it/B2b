import { getOrders } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Order } from "@/types";

export default async function OrdersPage() {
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

  let orders: Order[] = [];
  let error: string | null = null;

  try {
    orders = await getOrders(user.id);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load orders";
    orders = [];
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">My Orders</h1>
      <p className="mt-1 text-sm text-neutral-500">
        View and track your orders
      </p>

      {error && (
        <div className="mt-6 rounded-lg bg-error-50 p-4 text-sm text-error-700">
          {error}
        </div>
      )}

      {orders.length === 0 && !error && (
        <div className="mt-8 rounded-lg border border-neutral-200 p-8 text-center">
          <p className="text-neutral-500">You haven&apos;t placed any orders yet.</p>
          <Link
            href="/products"
            className="btn-primary btn-md mt-4 inline-block"
          >
            Browse Products
          </Link>
        </div>
      )}

      {orders.length > 0 && (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="card-glass card-hover block p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-neutral-900">
                    Order #{order.id.slice(0, 8)}
                  </p>
                  <p className="mt-1 text-sm text-neutral-500">
                    {new Date(order.created_at).toLocaleDateString("en-PK", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <span className="badge badge-brand">
                    {order.status}
                  </span>
                  <p className="mt-1 text-sm font-medium text-neutral-900">
                    Rs. {Number(order.total).toLocaleString("en-PK")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
