export type Rule = {
  interest: string;
  career_path_id: string;
  weight: number;
};

export type CareerPath = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
};

export type Opportunity = {
  id: string;
  career_path_id: string | null;
  title: string;
  organization: string | null;
  kind: string | null;
  url: string | null;
  deadline: string | null;
};

export type PathMatch = {
  path: CareerPath;
  score: number;
  matchedInterests: string[];
};

export type OpportunityMatch = {
  opportunity: Opportunity;
  score: number;
  pathTitle: string;
};

const norm = (s: string) => s.trim().toLowerCase();

export function rankCareerPaths(
  interests: string[],
  rules: Rule[],
  paths: CareerPath[]
): PathMatch[] {
  const chosen = new Set(interests.map(norm));
  const byPath = new Map<string, { score: number; matched: Set<string> }>();

  for (const rule of rules) {
    if (!chosen.has(norm(rule.interest))) continue;
    const entry = byPath.get(rule.career_path_id) ?? {
      score: 0,
      matched: new Set<string>(),
    };
    entry.score += rule.weight;
    entry.matched.add(rule.interest);
    byPath.set(rule.career_path_id, entry);
  }

  return paths
    .map((path) => {
      const entry = byPath.get(path.id);
      return {
        path,
        score: entry ? entry.score : 0,
        matchedInterests: entry ? Array.from(entry.matched) : [],
      };
    })
    .filter((m) => m.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.path.title.localeCompare(b.path.title)
    );
}

export function rankOpportunities(
  matches: PathMatch[],
  opportunities: Opportunity[],
  today: string
): OpportunityMatch[] {
  const byPath = new Map(matches.map((m) => [m.path.id, m]));

  return opportunities
    .filter(
      (o) =>
        o.career_path_id !== null &&
        byPath.has(o.career_path_id) &&
        (!o.deadline || o.deadline >= today)
    )
    .map((o) => {
      const match = byPath.get(o.career_path_id as string)!;
      return {
        opportunity: o,
        score: match.score,
        pathTitle: match.path.title,
      };
    })
    .sort((a, b) => {
      const da = a.opportunity.deadline ?? "9999-12-31";
      const db = b.opportunity.deadline ?? "9999-12-31";
      return (
        b.score - a.score ||
        da.localeCompare(db) ||
        a.opportunity.title.localeCompare(b.opportunity.title)
      );
    });
  }
