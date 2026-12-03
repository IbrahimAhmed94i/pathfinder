import { createClient } from "@/lib/supabase/server";
import { SaveButton } from "@/components/save-button";

export const metadata = { title: "Opportunities" };

type Opp = {
  id: string;
  career_path_id: string | null;
  title: string;
  organization: string;
  kind: string;
  url: string | null;
  deadline: string | null;
  career_paths: { title: string } | null;
};

export default async function OpportunitiesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let interests: string[] = [];
  let savedIds = new Set<string>();
  if (user) {
    const { data: p } = await supabase
      .from("profiles")
      .select("interests")
      .eq("id", user.id)
      .single();
    interests = p?.interests ?? [];

    const { data: s } = await supabase
      .from("saved_opportunities")
      .select("opportunity_id")
      .eq("user_id", user.id);
    savedIds = new Set((s ?? []).map((r) => r.opportunity_id as string));
  }

  const { data: rules } = await supabase
    .from("scoring_rules")
    .select("interest, career_path_id, weight")
    .eq("active", true);

  const score = new Map<string, number>();
  for (const r of rules ?? []) {
    if (interests.includes(r.interest)) {
      score.set(
        r.career_path_id,
        (score.get(r.career_path_id) ?? 0) + r.weight
      );
    }
  }

  const { data } = await supabase
    .from("opportunities")
    .select(
      "id, career_path_id, title, organization, kind, url, deadline, career_paths(title)"
    )
    .eq("published", true);

  const list = ((data ?? []) as unknown as Opp[]).sort(
    (a, b) =>
      (score.get(b.career_path_id ?? "") ?? 0) -
        (score.get(a.career_path_id ?? "") ?? 0) ||
      a.title.localeCompare(b.title)
  );

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <h1 className="text-3xl font-bold">Opportunities</h1>
      <p className="mt-2 text-ink-300">
        Internships, scholarships, programs and competitions. Matches appear
        first.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {list.map((o) => (
          <div
            key={o.id}
            className="rounded-xl border border-ink-700 bg-ink-900 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold">{o.title}</h2>
              {(score.get(o.career_path_id ?? "") ?? 0) > 0 && (
                <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs text-brand-300">
                  Matches you
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-ink-500">
              {o.organization} · {o.kind}
              {o.career_paths ? ` · ${o.career_paths.title}` : ""}
            </p>
            {o.deadline && (
              <p className="mt-3 text-sm text-ink-100">
                Deadline: {o.deadline}
              </p>
            )}
            <div className="mt-4 flex items-center gap-4">
              {user && (
                <SaveButton opportunityId={o.id} saved={savedIds.has(o.id)} />
              )}
              {o.url && (
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-300 underline"
                >
                  Open
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
