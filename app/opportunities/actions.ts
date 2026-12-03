"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function saveOpportunity(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const opportunityId = String(formData.get("opportunity_id") ?? "");
  if (!opportunityId) return;

  await supabase.from("saved_opportunities").insert({
    user_id: user.id,
    opportunity_id: opportunityId,
    status: "saved",
  });

  revalidatePath("/opportunities");
}
