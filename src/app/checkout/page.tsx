"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { formatPrice, isValidEmail, isValidPhone } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import type { PaymentMethod } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { user, profile } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    customer_name: profile?.full_name || "",
    customer_email: user?.email || "",
    customer_phone: profile?.phone || "",
    company: profile?.company || "",
    delivery_address: "",
    city: "",
    notes: "",
    payment_method: "bank_transfer" as PaymentMethod,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Your cart is empty</h1>
        <p className="mt-2 text-neutral-500">Add some products before checking out.</p>
        <Link href="/products" className="btn-primary btn-md mt-6">
          Browse Products
        </Link>
      </div>
    );
  }

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.customer_name.trim()) newErrors.customer_name = "Name is required";
    if (!form.customer_email.trim()) newErrors.customer_email = "Email is required";
    else if (!isValidEmail(form.customer_email)) newErrors.customer_email = "Invalid email";
    if (!form.customer_phone.trim()) newErrors.customer_phone = "Phone is required";
    else if (!isValidPhone(form.customer_phone)) newErrors.customer_phone = "Invalid phone number";
    if (!form.delivery_address.trim()) newErrors.delivery_address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((item) => ({
            product_id: item.product_id,
            product_name: item.name,
            product_sku: item.sku,
            quantity: item.quantity,
            unit_price: item.unit_price,
          })),
          subtotal,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to create order");
      }

      clearCart();
      router.push(`/order-confirmation/${data.data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold text-neutral-900">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Billing Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-glass p-6">
            <h2 className="text-lg font-semibold text-neutral-900">
              Contact Information
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="input-label">Full Name *</label>
                <input
                  type="text"
                  value={form.customer_name}
                  onChange={(e) => updateField("customer_name", e.target.value)}
                  className={`input-field ${errors.customer_name ? "input-error" : ""}`}
                  placeholder="John Doe"
                />
                {errors.customer_name && (
                  <p className="mt-1 text-xs text-error-500">{errors.customer_name}</p>
                )}
              </div>
              <div>
                <label className="input-label">Email *</label>
                <input
                  type="email"
                  value={form.customer_email}
                  onChange={(e) => updateField("customer_email", e.target.value)}
                  className={`input-field ${errors.customer_email ? "input-error" : ""}`}
                  placeholder="john@company.com"
                />
                {errors.customer_email && (
                  <p className="mt-1 text-xs text-error-500">{errors.customer_email}</p>
                )}
              </div>
              <div>
                <label className="input-label">Phone *</label>
                <input
                  type="tel"
                  value={form.customer_phone}
                  onChange={(e) => updateField("customer_phone", e.target.value)}
                  className={`input-field ${errors.customer_phone ? "input-error" : ""}`}
                  placeholder="+92 300 1234567"
                />
                {errors.customer_phone && (
                  <p className="mt-1 text-xs text-error-500">{errors.customer_phone}</p>
                )}
              </div>
              <div>
                <label className="input-label">Company</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  className="input-field"
                  placeholder="Your Company (optional)"
                />
              </div>
            </div>
          </div>

          <div className="card-glass p-6">
            <h2 className="text-lg font-semibold text-neutral-900">
              Delivery Address
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="input-label">Address *</label>
                <input
                  type="text"
                  value={form.delivery_address}
                  onChange={(e) => updateField("delivery_address", e.target.value)}
                  className={`input-field ${errors.delivery_address ? "input-error" : ""}`}
                  placeholder="Street address, building, area"
                />
                {errors.delivery_address && (
                  <p className="mt-1 text-xs text-error-500">{errors.delivery_address}</p>
                )}
              </div>
              <div>
                <label className="input-label">City *</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className={`input-field ${errors.city ? "input-error" : ""}`}
                  placeholder="Karachi"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-error-500">{errors.city}</p>
                )}
              </div>
              <div>
                <label className="input-label">Order Notes</label>
                <input
                  type="text"
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  className="input-field"
                  placeholder="Special instructions (optional)"
                />
              </div>
            </div>
          </div>

          <div className="card-glass p-6">
            <h2 className="text-lg font-semibold text-neutral-900">
              Payment Method
            </h2>
            <div className="mt-4 space-y-3">
              {[
                { value: "bank_transfer" as PaymentMethod, label: "Bank Transfer", desc: "Direct bank transfer to our account" },
                { value: "jazzcash" as PaymentMethod, label: "JazzCash", desc: "Pay via JazzCash mobile account" },
                { value: "easypaisa" as PaymentMethod, label: "Easypaisa", desc: "Pay via Easypaisa mobile account" },
                { value: "cod" as PaymentMethod, label: "Cash on Delivery", desc: "Pay when you receive the order" },
              ].map((method) => (
                <label
                  key={method.value}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${
                    form.payment_method === method.value
                      ? "border-brand-500 bg-brand-50"
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment_method"
                    value={method.value}
                    checked={form.payment_method === method.value}
                    onChange={(e) => updateField("payment_method", e.target.value)}
                    className="h-4 w-4 text-brand-600"
                  />
                  <div>
                    <p className="font-medium text-neutral-900">{method.label}</p>
                    <p className="text-sm text-neutral-500">{method.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card-glass p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-neutral-900">
              Order Summary
            </h2>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product_id} className="flex justify-between text-sm">
                  <span className="text-neutral-600 truncate max-w-[180px]">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-medium text-neutral-900">
                    {formatPrice(item.unit_price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <hr className="my-4 border-neutral-200" />
            <div className="flex justify-between">
              <span className="font-semibold text-neutral-900">Total</span>
              <span className="text-xl font-bold text-brand-700">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-2 text-xs text-neutral-500">
              Shipping costs will be calculated and confirmed after order placement.
            </p>

            {error && (
              <div className="mt-4 rounded-lg bg-error-50 p-3 text-sm text-error-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary btn-md mt-6 w-full"
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
