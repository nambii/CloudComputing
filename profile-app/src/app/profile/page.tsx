import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/organisms/Navbar";
import ProfileCard from "@/components/organisms/ProfileCard";
import type { Profile } from "@/lib/types";

export default async function ProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (!profile?.full_name) redirect("/profile/setup");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar email={user.email ?? ""} />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <ProfileCard profile={profile} />
      </main>
    </div>
  );
}
