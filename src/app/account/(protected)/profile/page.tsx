"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { createClient } from "@/lib/supabase/client";

export default function ProfilePage() {
  const { profile, refreshProfile } = useAuth();
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [company, setCompany] = useState(profile?.company || "");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage(null);

    const supabase = createClient();
    if (!supabase) {
      setMessage({ type: "error", text: "Supabase is not configured. Set up environment variables to update your profile." });
      setIsSaving(false);
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        phone,
        company,
      })
      .eq("id", profile?.id);

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Profile updated successfully" });
      refreshProfile();
    }

    setIsSaving(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">My Profile</h1>
      <p className="mt-1 text-neutral-500">Manage your account information</p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-lg space-y-4">
        <div>
          <label className="input-label">Email</label>
          <input
            type="email"
            value={profile?.email || ""}
            className="input-field bg-neutral-100"
            disabled
          />
          <p className="mt-1 text-xs text-neutral-400">
            Email cannot be changed
          </p>
        </div>
        <div>
          <label className="input-label">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="input-label">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input-field"
            placeholder="+92 300 1234567"
          />
        </div>
        <div>
          <label className="input-label">Company</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="input-field"
            placeholder="Your company name"
          />
        </div>

        {message && (
          <div
            className={`rounded-lg p-3 text-sm ${
              message.type === "success"
                ? "bg-success-50 text-success-700"
                : "bg-error-50 text-error-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="btn-primary btn-md"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
