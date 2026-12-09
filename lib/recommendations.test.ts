import { describe, expect, it } from 'vitest';
import {
  rankCareerPaths,
  rankOpportunities,
  type CareerPath,
  type Opportunity,
  type Rule,
} from './recommendations';

const path = (id: string, title: string): CareerPath => ({
  id,
  slug: id,
  title,
  summary: null,
});
const rule = (interest: string, career_path_id: string, weight: number): Rule => ({
  interest,
  career_path_id,
  weight,
});
const opp = (
  id: string,
  career_path_id: string | null,
  deadline: string | null,
  title = id,
): Opportunity => ({
  id,
  career_path_id,
  title,
  organization: null,
  kind: null,
  url: null,
  deadline,
});

const paths = [
  path('ds', 'Data Scientist'),
  path('rob', 'Robotics Engineer'),
  path('civ', 'Civil Engineer'),
];
const rules = [
  rule('data science', 'ds', 10),
  rule('robotics', 'rob', 10),
  rule('robotics', 'ds', 3),
  rule('civil', 'civ', 10),
];
const both = ['data science', 'robotics'];

describe('rankCareerPaths', () => {
  it('adds the weights of every matching rule and ranks by total', () => {
    const result = rankCareerPaths(both, rules, paths);
    expect(result.map((m) => [m.path.id, m.score])).toEqual([
      ['ds', 13],
      ['rob', 10],
    ]);
  });

  it('gives the same result for the same input', () => {
    const first = rankCareerPaths([...both], [...rules], [...paths]);
    const second = rankCareerPaths([...both], [...rules], [...paths]);
    expect(second).toEqual(first);
  });

  it('ignores case and extra spaces in the chosen interests', () => {
    const result = rankCareerPaths([' Data Science '], rules, paths);
    expect(result.map((m) => [m.path.id, m.score])).toEqual([['ds', 10]]);
  });

  it('hides career paths with a score of zero', () => {
    const result = rankCareerPaths(['data science'], rules, paths);
    expect(result.map((m) => m.path.id)).toEqual(['ds']);
  });

  it('returns nothing when no interest matches a rule', () => {
    expect(rankCareerPaths(['gardening'], rules, paths)).toEqual([]);
    expect(rankCareerPaths([], rules, paths)).toEqual([]);
  });

  it('lists the interests that caused each match', () => {
    const result = rankCareerPaths(both, rules, paths);
    expect(result[0].matchedInterests).toEqual(['data science', 'robotics']);
    expect(result[1].matchedInterests).toEqual(['robotics']);
  });

  it('breaks ties by title, whatever the input order', () => {
    const tied = [rule('data science', 'ds', 10), rule('robotics', 'rob', 10)];
    const reversed = [path('rob', 'Robotics Engineer'), path('ds', 'Data Scientist')];
    const result = rankCareerPaths(both, tied, reversed);
    expect(result.map((m) => m.path.id)).toEqual(['ds', 'rob']);
  });
});

describe('rankOpportunities', () => {
  const matches = rankCareerPaths(both, rules, paths);
  const today = '2026-12-10';

  it('hides opportunities past their deadline and keeps the ones due today', () => {
    const result = rankOpportunities(
      matches,
      [opp('past', 'ds', '2026-12-01'), opp('today', 'ds', '2026-12-10')],
      today,
    );
    expect(result.map((m) => m.opportunity.id)).toEqual(['today']);
  });

  it('keeps opportunities that have no deadline', () => {
    const result = rankOpportunities(matches, [opp('open', 'ds', null)], today);
    expect(result.map((m) => m.opportunity.id)).toEqual(['open']);
  });

  it('hides opportunities without a career path or with an unmatched one', () => {
    const result = rankOpportunities(
      matches,
      [opp('none', null, null), opp('civil', 'civ', null), opp('ok', 'ds', null)],
      today,
    );
    expect(result.map((m) => m.opportunity.id)).toEqual(['ok']);
  });

  it('ranks by score, then nearest deadline, then title', () => {
    const result = rankOpportunities(
      matches,
      [
        opp('x', 'rob', '2027-01-01'),
        opp('y', 'ds', '2027-03-01'),
        opp('z', 'ds', '2027-02-01', 'Zeta'),
        opp('w', 'ds', null),
        opp('v', 'ds', '2027-02-01', 'Alpha'),
      ],
      today,
    );
    expect(result.map((m) => m.opportunity.id)).toEqual(['v', 'z', 'y', 'w', 'x']);
  });

  it('carries the score and the title of the career path', () => {
    const [first] = rankOpportunities(matches, [opp('a', 'ds', null)], today);
    expect(first.score).toBe(13);
    expect(first.pathTitle).toBe('Data Scientist');
  });
});
