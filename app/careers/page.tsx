import { createClient } from "@/lib/supabase/server";
import { CareerCard, type Career } from "@/components/career-card";

export const metadata = { title: "Careers" };

export default async function CareersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let interests: string[] = [];
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("interests")
      .eq("id", user.id)
      .single();
    interests = profile?.interests ?? [];
  }

  const { data } = await supabase.from("careers").select("*");
  const careers = (data ?? []) as Career[];

  const sorted = [...careers].sort((a, b) => {
    const am = interests.includes(a.interest) ? 0 : 1;
    const bm = interests.includes(b.interest) ? 0 : 1;
    return am - bm || a.title.localeCompare(b.title);
  });

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="text-3xl font-bold">Careers</h1>
      <p className="mt-2 text-ink-300">
        {interests.length > 0
          ? "Paths that match your interests appear first."
          : "Sign in and save your interests to see matches first."}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {sorted.map((c) => (
          <CareerCard
            key={c.id}
            career={c}
            matched={interests.includes(c.interest)}
          />
        ))}
      </div>
    </div>
  );
}
