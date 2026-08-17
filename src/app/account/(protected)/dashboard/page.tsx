"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";

export default function AccountDashboard() {
  const { user, profile } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Welcome back{profile?.full_name ? `, ${profile.full_name}` : ""}
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/account/orders"
          className="card-glass card-hover p-6"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100">
            <svg className="h-6 w-6 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h3 className="mt-4 font-semibold text-neutral-900">My Orders</h3>
          <p className="mt-1 text-sm text-neutral-500">
            View your order history
          </p>
        </Link>

        <Link
          href="/account/profile"
          className="card-glass card-hover p-6"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100">
            <svg className="h-6 w-6 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="mt-4 font-semibold text-neutral-900">My Profile</h3>
          <p className="mt-1 text-sm text-neutral-500">
            Manage your account details
          </p>
        </Link>

        <Link
          href="/account/settings"
          className="card-glass card-hover p-6"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100">
            <svg className="h-6 w-6 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="mt-4 font-semibold text-neutral-900">Settings</h3>
          <p className="mt-1 text-sm text-neutral-500">
            Account preferences
          </p>
        </Link>
      </div>

      {/* Quick Profile Card */}
      <div className="card-glass mt-8 p-6">
        <h2 className="text-lg font-semibold text-neutral-900">
          Account Details
        </h2>
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-500">Email</span>
            <span className="text-neutral-900">{user?.email || "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Name</span>
            <span className="text-neutral-900">
              {profile?.full_name || "—"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Phone</span>
            <span className="text-neutral-900">
              {profile?.phone || "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
