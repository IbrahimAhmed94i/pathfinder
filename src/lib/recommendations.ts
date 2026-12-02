export interface StudentProfile {
  id: string;
  full_name: string;
  grade_level: string | number | null;
  interests: readonly string[] | null;
  skills: readonly string[] | null;
}

export interface CareerPath {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  published: boolean;
}

export interface ScoringRule {
  id: string;
  interest: string;
  career_path_id: string;
  weight: number;
  active: boolean;
}

export interface MatchedItem {
  label: string;
  weight: number;
}

export interface CareerRecommendation extends CareerPath {
  totalScore: number;
  matchedItems: MatchedItem[];
}

export interface GetCareerRecommendationsInput {
  profile: Pick<StudentProfile, 'interests' | 'skills'> | null | undefined;
  careerPaths: readonly CareerPath[];
  scoringRules: readonly ScoringRule[];
}

function collectNormalizedTerms(
  interests?: readonly string[] | null,
  skills?: readonly string[] | null,
): Set<string> {
  const terms = new Set<string>();

  for (const list of [interests, skills]) {
    if (!Array.isArray(list)) {
      continue;
    }

    for (const item of list) {
      if (typeof item !== 'string') {
        continue;
      }

      const normalized = item.trim().toLowerCase();
      if (normalized.length > 0) {
        terms.add(normalized);
      }
    }
  }

  return terms;
}

export function getCareerRecommendations({
  profile,
  careerPaths,
  scoringRules,
}: GetCareerRecommendationsInput): CareerRecommendation[] {
  if (!profile || careerPaths.length === 0 || scoringRules.length === 0) {
    return [];
  }

  const studentTerms = collectNormalizedTerms(profile.interests, profile.skills);
  if (studentTerms.size === 0) {
    return [];
  }

  const publishedPathsById = new Map<string, CareerPath>();
  for (const path of careerPaths) {
    if (path.published) {
      publishedPathsById.set(path.id, path);
    }
  }

  if (publishedPathsById.size === 0) {
    return [];
  }

  const aggregatedByPathId = new Map<
    string,
    { totalScore: number; matchedItems: MatchedItem[] }
  >();

  for (const rule of scoringRules) {
    if (!rule.active) {
      continue;
    }

    if (typeof rule.interest !== 'string' || !Number.isFinite(rule.weight) || rule.weight <= 0) {
      continue;
    }

    if (!publishedPathsById.has(rule.career_path_id)) {
      continue;
    }

    const label = rule.interest.trim();
    if (label.length === 0 || !studentTerms.has(label.toLowerCase())) {
      continue;
    }

    const entry = aggregatedByPathId.get(rule.career_path_id);
    if (entry) {
      entry.totalScore += rule.weight;
      entry.matchedItems.push({ label, weight: rule.weight });
    } else {
      aggregatedByPathId.set(rule.career_path_id, {
        totalScore: rule.weight,
        matchedItems: [{ label, weight: rule.weight }],
      });
    }
  }

  const recommendations: CareerRecommendation[] = [];

  for (const [careerPathId, aggregate] of aggregatedByPathId) {
    const careerPath = publishedPathsById.get(careerPathId);
    if (!careerPath) {
      continue;
    }

    aggregate.matchedItems.sort(
      (a, b) =>
        b.weight - a.weight ||
        a.label.toLowerCase().localeCompare(b.label.toLowerCase()) ||
        a.label.localeCompare(b.label),
    );

    recommendations.push({
      ...careerPath,
      totalScore: aggregate.totalScore,
      matchedItems: aggregate.matchedItems,
    });
  }

  recommendations.sort(
    (a, b) =>
      b.totalScore - a.totalScore ||
      a.title.localeCompare(b.title) ||
      a.id.localeCompare(b.id),
  );

  return recommendations;
}
