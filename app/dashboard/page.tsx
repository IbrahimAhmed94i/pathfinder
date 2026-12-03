import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { updateTracking, removeSaved } from "@/app/dashboard/actions";

export const metadata = { title: "Dashboard" };

const STATUSES = ["saved", "applied", "interview", "offer", "rejected"];

type Row = {
  id: string;
  status: string;
  notes: string | null;
  opportunities: {
    title: string;
    organization: string;
    deadline: string | null;
    url: string | null;
  } | null;
};

const inputClass =
  "w-full rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-ink-100";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const { data } = await supabase
    .from("saved_opportunities")
    .select(
      "id, status, notes, opportunities(title, organization, deadline, url)"
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as unknown as Row[];

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-3xl font-bold">
        Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}
      </h1>
      <p className="mt-2 text-ink-300">
        Your saved opportunities and application tracking.
      </p>

      {rows.length === 0 && (
        <p className="mt-8 text-ink-300">
          Nothing saved yet. Browse the Opportunities page and press Save.
        </p>
      )}

      <div className="mt-8 space-y-4">
        {rows.map((r) => (
          <div
            key={r.id}
            className="rounded-xl border border-ink-700 bg-ink-900 p-5"
          >
            <h2 className="text-lg font-semibold">
              {r.opportunities?.title ?? "Opportunity"}
            </h2>
            <p className="mt-1 text-xs text-ink-500">
              {r.opportunities?.organization}
              {r.opportunities?.deadline
                ? ` · Deadline: ${r.opportunities.deadline}`
                : ""}
            </p>

            <form action={updateTracking} className="mt-4 space-y-3">
              <input type="hidden" name="id" value={r.id} />
              <select
                name="status"
                defaultValue={r.status}
                className={inputClass}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <textarea
                name="notes"
                defaultValue={r.notes ?? ""}
                placeholder="Notes"
                rows={2}
                className={inputClass}
              />
              <Button type="submit" variant="secondary">
                Update
              </Button>
            </form>

            <form action={removeSaved} className="mt-2">
              <input type="hidden" name="id" value={r.id} />
              <button
                type="submit"
                className="text-xs text-red-300 underline"
              >
                Remove
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
      }
