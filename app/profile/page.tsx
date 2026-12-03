import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile-form";

export const metadata = { title: "Your profile" };

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, grade_level, interests, skills")
    .eq("id", user.id)
    .single();

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-3xl font-bold">Your profile</h1>
      <p className="mt-2 text-ink-300">
        Tell us about yourself so we can find the best paths for you.
      </p>
      <ProfileForm
        initial={{
          full_name: profile?.full_name ?? "",
          grade_level: profile?.grade_level ?? "",
          interests: profile?.interests ?? [],
          skills: profile?.skills ?? [],
        }}
      />
    </div>
  );
}
