import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Careers" };

type Path = { id: string; title: string; summary: string };
type Rule = { interest: string; career_path_id: string; weight: number };

export default async function CareersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let interests: string[] = [];
  if (user) {
    const { data: p } = await supabase
      .from("profiles")
      .select("interests")
      .eq("id", user.id)
      .single();
    interests = p?.interests ?? [];
  }

  const { data: paths } = await supabase
    .from("career_paths")
    .select("id, title, summary")
    .eq("published", true);
  const { data: rules } = await supabase
    .from("scoring_rules")
    .select("interest, career_path_id, weight")
    .eq("active", true);

  const score = new Map<string, number>();
  for (const r of (rules ?? []) as Rule[]) {
    if (interests.includes(r.interest)) {
      score.set(
        r.career_path_id,
        (score.get(r.career_path_id) ?? 0) + r.weight
      );
    }
  }

  const list = ((paths ?? []) as Path[]).sort(
    (a, b) =>
      (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0) ||
      a.title.localeCompare(b.title)
  );

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="text-3xl font-bold">Careers</h1>
      <p className="mt-2 text-ink-300">
        {interests.length > 0
          ? "Paths that match your interests appear first."
          : "Save your interests in your profile to see matches first."}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {list.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-ink-700 bg-ink-900 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold">{c.title}</h2>
              {(score.get(c.id) ?? 0) > 0 && (
                <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs text-brand-300">
                  Matches you
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-ink-300">{c.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
