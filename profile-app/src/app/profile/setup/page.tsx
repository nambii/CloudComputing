import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/Navbar";
import ProfileForm from "@/components/ProfileForm";
import type { Profile } from "@/lib/types";

export default async function SetupPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  // If profile already complete, send to profile page
  if (profile?.full_name) {
    redirect("/profile");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar email={user.email ?? ""} />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Set up your profile</h1>
            <p className="text-gray-500 mt-1">Tell us a bit about yourself to get started.</p>
          </div>
          <ProfileForm userId={user.id} initialProfile={profile} isSetup />
        </div>
      </main>
    </div>
  );
}
