import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { buttonStyles } from "@/components/ui/button";
import {
  rankCareerPaths,
  rankOpportunities,
  type CareerPath,
  type Opportunity,
  type Rule,
} from "@/lib/recommendations";

export const metadata = { title: "Recommended for you" };

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function RecommendationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("interests")
    .eq("id", user.id)
    .single();

  const interests: string[] = profile?.interests ?? [];

  if (interests.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-brand-400" />
        <h1 className="mt-6 text-3xl font-bold">Tell us what you like first</h1>
        <p className="mt-3 text-ink-300">
          Pick a few interests in your profile and we will rank careers and
          opportunities for you.
        </p>
        <Link href="/profile" className={buttonStyles("primary", "mt-8")}>
          Complete your profile
        </Link>
      </div>
    );
  }

  const [rulesRes, pathsRes, oppsRes] = await Promise.all([
    supabase
      .from("scoring_rules")
      .select("interest, career_path_id, weight")
      .eq("active", true),
    supabase
      .from("career_paths")
      .select("id, slug, title, summary")
      .eq("published", true),
    supabase
      .from("opportunities")
      .select("id, career_path_id, title, organization, kind, url, deadline")
      .eq("published", true),
  ]);

  const rules = (rulesRes.data ?? []) as Rule[];
  const paths = (pathsRes.data ?? []) as CareerPath[];
  const opportunities = (oppsRes.data ?? []) as Opportunity[];

  const today = new Date().toISOString().slice(0, 10);
  const pathMatches = rankCareerPaths(interests, rules, paths);
  const oppMatches = rankOpportunities(pathMatches, opportunities, today).slice(0, 12);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-3xl font-bold">Recommended for you</h1>
      <p className="mt-2 text-ink-300">
        Based on your interests: {interests.join(", ")}.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Career paths</h2>
        {pathMatches.length === 0 ? (
          <p className="mt-4 text-ink-300">
            No matches yet. Try adding more interests to your profile.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pathMatches.slice(0, 6).map((m) => (
              <div
                key={m.path.id}
                className="rounded-2xl border border-ink-700 bg-ink-900 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{m.path.title}</h3>
                  <span className="shrink-0 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-300">
                    Score {m.score}
                  </span>
                </div>
                {m.path.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-300">
                    {m.path.summary}
                  </p>
                )}
                <p className="mt-4 text-xs text-ink-500">
                  Matched because of: {m.matchedInterests.join(", ")}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-semibold">Opportunities</h2>
        {oppMatches.length === 0 ? (
          <p className="mt-4 text-ink-300">
            No open opportunities match your interests right now.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {oppMatches.map(({ opportunity: o, pathTitle }) => (
              <div
                key={o.id}
                className="flex flex-col gap-4 rounded-2xl border border-ink-700 bg-ink-900 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{o.title}</h3>
                    {o.kind && (
                      <span className="rounded-full border border-ink-700 px-2.5 py-0.5 text-xs capitalize text-ink-300">
                        {o.kind}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-ink-300">
                    {[o.organization, o.deadline ? `Deadline ${formatDate(o.deadline)}` : null]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="mt-1 text-xs text-ink-500">Fits: {pathTitle}</p>
                </div>
                {o.url && (
                  <a
                    href={o.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles("secondary", "shrink-0")}
                  >
                    View
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
