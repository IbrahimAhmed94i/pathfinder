"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const KINDS = ["internship", "scholarship", "program", "competition"];

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  return data ? supabase : null;
}

export async function addOpportunity(formData: FormData) {
  const supabase = await requireAdmin();
  if (!supabase) return;

  const title = String(formData.get("title") ?? "").trim();
  const organization = String(formData.get("organization") ?? "").trim();
  const kind = String(formData.get("kind") ?? "");
  const url = String(formData.get("url") ?? "").trim();
  const deadline = String(formData.get("deadline") ?? "");
  const careerPathId = String(formData.get("career_path_id") ?? "");

  if (!title || !organization || !KINDS.includes(kind)) return;

  await supabase.from("opportunities").insert({
    title,
    organization,
    kind,
    url: url || null,
    deadline: deadline || null,
    career_path_id: careerPathId || null,
    published: true,
  });

  revalidatePath("/admin");
  revalidatePath("/opportunities");
}

export async function togglePublished(formData: FormData) {
  const supabase = await requireAdmin();
  if (!supabase) return;

  const id = String(formData.get("id") ?? "");
  const published = formData.get("published") === "true";
  if (!id) return;

  await supabase.from("opportunities").update({ published: !published }).eq("id", id);

  revalidatePath("/admin");
  revalidatePath("/opportunities");
    }
