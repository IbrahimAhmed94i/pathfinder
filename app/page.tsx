import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const { error } = await supabase
    .from("career_paths")
    .select("id", { count: "exact", head: true });

  return (
    <main style={{ padding: "4rem 1.5rem", textAlign: "center" }}>
      <h1>Pathfinder</h1>
      <p>Discover your path in science, technology, engineering and math.</p>
      <p style={{ marginTop: "2rem", opacity: 0.7 }}>
        Database: {error ? `error (${error.message})` : "connected"}
      </p>
    </main>
  );
}
