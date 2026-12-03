import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { addOpportunity, togglePublished } from "@/app/admin/actions";

export const metadata = { title: "Admin" };

const inputClass =
  "w-full rounded-lg border border-ink-700 bg-ink-950 px-3 py-2 text-sm text-ink-100";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!admin) redirect("/dashboard");

  const { data: paths } = await supabase
    .from("career_paths")
    .select("id, title")
    .order("title");
  const { data: opps } = await supabase
    .from("opportunities")
    .select("id, title, organization, kind, published")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-3xl font-bold">Admin</h1>
      <p className="mt-2 text-ink-300">Manage opportunities.</p>

      <form
        action={addOpportunity}
        className="mt-8 space-y-3 rounded-xl border border-ink-700 bg-ink-900 p-5"
      >
        <h2 className="font-semibold">Add opportunity</h2>
        <input name="title" placeholder="Title" required className={inputClass} />
        <input name="organization" placeholder="Organization" required className={inputClass} />
        <select name="kind" className={inputClass} defaultValue="internship">
          <option value="internship">internship</option>
          <option value="scholarship">scholarship</option>
          <option value="program">program</option>
          <option value="competition">competition</option>
        </select>
        <select name="career_path_id" className={inputClass} defaultValue="">
          <option value="">No career path</option>
          {(paths ?? []).map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
        <input name="url" placeholder="https://..." className={inputClass} />
        <input name="deadline" type="date" className={inputClass} />
        <Button type="submit">Add</Button>
      </form>

      <div className="mt-8 space-y-3">
        {(opps ?? []).map((o) => (
          <div
            key={o.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-ink-700 bg-ink-900 p-4"
          >
            <div>
              <p className="font-medium">{o.title}</p>
              <p className="text-xs text-ink-500">
                {o.organization} · {o.kind} ·{" "}
                {o.published ? "published" : "hidden"}
              </p>
            </div>
            <form action={togglePublished}>
              <input type="hidden" name="id" value={o.id} />
              <input type="hidden" name="published" value={String(o.published)} />
              <Button type="submit" variant="secondary">
                {o.published ? "Hide" : "Show"}
              </Button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
