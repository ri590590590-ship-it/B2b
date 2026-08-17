"use client";

import { useAuth } from "@/hooks/use-auth";

export default function SettingsPage() {
  const { user, signOut } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">Settings</h1>
      <p className="mt-1 text-neutral-500">Manage your account settings</p>

      <div className="card-glass mt-8 p-6">
        <h2 className="text-lg font-semibold text-neutral-900">Account</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Signed in as <strong>{user?.email}</strong>
        </p>
        <button
          onClick={() => signOut()}
          className="btn-ghost btn-md mt-4 text-red-500 hover:bg-red-50 hover:text-red-700"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
