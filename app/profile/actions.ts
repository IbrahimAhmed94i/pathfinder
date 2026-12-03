"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { GRADE_LEVELS, INTERESTS } from "@/lib/constants";

export type ProfileState = { error?: string; success?: boolean } | undefined;

export async function updateProfile(
  _prev: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to sign in first." };
  }

  const fullName = String(formData.get("full_name") ?? "").trim();
  const gradeLevel = String(formData.get("grade_level") ?? "");
  const interests = formData
    .getAll("interests")
    .map(String)
    .filter((i) => INTERESTS.includes(i));
  const skills = String(formData.get("skills") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 30);

  if (!fullName) {
    return { error: "Please enter your name." };
  }
  if (!GRADE_LEVELS.includes(gradeLevel)) {
    return { error: "Please choose your level of study." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: fullName,
      grade_level: gradeLevel,
      interests,
      skills,
    })
    .eq("id", user.id);

  if (error) {
    return { error: "Could not save your profile. Please try again." };
  }

  revalidatePath("/profile");
  return { success: true };
}
