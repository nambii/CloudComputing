import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/organisms/Navbar";
import ProfileForm from "@/components/organisms/ProfileForm";
import type { Profile } from "@/lib/types";

export default async function EditProfilePage() {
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar email={user.email ?? ""} />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
            <p className="text-gray-500 mt-1">Update your profile information.</p>
          </div>
          <ProfileForm userId={user.id} initialProfile={profile} isSetup={false} />
        </div>
      </main>
    </div>
  );
}
