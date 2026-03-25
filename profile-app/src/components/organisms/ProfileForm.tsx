"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/atoms/Button";
import ErrorBanner from "@/components/atoms/ErrorBanner";
import AvatarUpload from "@/components/molecules/AvatarUpload";
import FormField from "@/components/molecules/FormField";
import type { Profile } from "@/lib/types";

interface ProfileFormProps {
  userId: string;
  initialProfile: Profile | null;
  isSetup: boolean;
}

export default function ProfileForm({ userId, initialProfile, isSetup }: ProfileFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    full_name: initialProfile?.full_name ?? "",
    username: initialProfile?.username ?? "",
    bio: initialProfile?.bio ?? "",
    phone: initialProfile?.phone ?? "",
    address_line1: initialProfile?.address_line1 ?? "",
    address_line2: initialProfile?.address_line2 ?? "",
    city: initialProfile?.city ?? "",
    state: initialProfile?.state ?? "",
    postal_code: initialProfile?.postal_code ?? "",
    country: initialProfile?.country ?? "",
    avatar_url: initialProfile?.avatar_url ?? "",
  });

  function set(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.full_name.trim()) {
      setError("Full name is required");
      return;
    }

    setSaving(true);
    setError(null);

    const supabase = createClient();
    const { error: upsertError } = await supabase.from("profiles").upsert({
      id: userId,
      ...form,
      updated_at: new Date().toISOString(),
    });

    if (upsertError) {
      setError(upsertError.message);
      setSaving(false);
    } else {
      router.push("/profile");
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Avatar */}
      <div className="flex justify-center">
        <AvatarUpload
          uid={userId}
          url={form.avatar_url || null}
          name={form.full_name || null}
          onUpload={(url) => set("avatar_url", url)}
        />
      </div>

      {error && <ErrorBanner message={error} />}

      {/* Personal info */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            id="full_name"
            label="Full Name"
            required
            value={form.full_name}
            onChange={(e) => set("full_name", (e.target as HTMLInputElement).value)}
            placeholder="Jane Doe"
          />
          <FormField
            id="username"
            label="Username"
            value={form.username}
            onChange={(e) => set("username", (e.target as HTMLInputElement).value)}
            placeholder="janedoe"
          />
        </div>

        <FormField
          id="bio"
          label="Bio"
          as="textarea"
          rows={3}
          value={form.bio}
          onChange={(e) => set("bio", (e.target as HTMLTextAreaElement).value)}
          placeholder="Tell us about yourself..."
        />

        <FormField
          id="phone"
          label="Phone"
          type="tel"
          value={form.phone}
          onChange={(e) => set("phone", (e.target as HTMLInputElement).value)}
          placeholder="+1 (555) 000-0000"
        />
      </section>

      {/* Address */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Address
        </h2>

        <FormField
          id="address_line1"
          label="Address Line 1"
          value={form.address_line1}
          onChange={(e) => set("address_line1", (e.target as HTMLInputElement).value)}
          placeholder="123 Main St"
        />
        <FormField
          id="address_line2"
          label="Address Line 2"
          value={form.address_line2}
          onChange={(e) => set("address_line2", (e.target as HTMLInputElement).value)}
          placeholder="Apt, suite, etc. (optional)"
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="city"
            label="City"
            value={form.city}
            onChange={(e) => set("city", (e.target as HTMLInputElement).value)}
            placeholder="New York"
          />
          <FormField
            id="state"
            label="State / Province"
            value={form.state}
            onChange={(e) => set("state", (e.target as HTMLInputElement).value)}
            placeholder="NY"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="postal_code"
            label="Postal Code"
            value={form.postal_code}
            onChange={(e) => set("postal_code", (e.target as HTMLInputElement).value)}
            placeholder="10001"
          />
          <FormField
            id="country"
            label="Country"
            value={form.country}
            onChange={(e) => set("country", (e.target as HTMLInputElement).value)}
            placeholder="United States"
          />
        </div>
      </section>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" loading={saving}>
          {saving ? "Saving..." : isSetup ? "Save & Continue" : "Save Changes"}
        </Button>

        {!isSetup && (
          <Link href="/profile">
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </Link>
        )}
      </div>
    </form>
  );
}
