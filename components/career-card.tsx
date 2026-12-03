export type Career = {
  id: string;
  title: string;
  summary: string;
  interest: string;
  salary_range: string | null;
};

export function CareerCard({
  career,
  matched,
}: {
  career: Career;
  matched: boolean;
}) {
  return (
    <div className="rounded-xl border border-ink-700 bg-ink-900 p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold">{career.title}</h2>
        {matched && (
          <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs text-brand-300">
            Matches you
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-ink-300">{career.summary}</p>
      <p className="mt-3 text-xs text-ink-500">{career.interest}</p>
      {career.salary_range && (
        <p className="mt-1 text-sm text-ink-100">{career.salary_range}</p>
      )}
    </div>
  );
        }
