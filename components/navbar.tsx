import Link from "next/link";
import { Compass, Menu } from "lucide-react";
import { buttonStyles, Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/auth/actions";

const publicLinks = [
  { href: "/careers", label: "Careers" },
  { href: "/opportunities", label: "Opportunities" },
];

const memberLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
];

export async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    isAdmin = !!admin;
  }

  const links = user
    ? [
        ...publicLinks,
        ...memberLinks,
        ...(isAdmin ? [{ href: "/admin", label: "Admin" }] : []),
      ]
    : publicLinks;

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800 bg-ink-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <Compass className="h-6 w-6 text-brand-400" />
          Pathfinder
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={buttonStyles("ghost")}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <form action={logout}>
              <Button type="submit" variant="secondary">
                Sign out
              </Button>
            </form>
          ) : (
            <>
              <Link href="/login" className={buttonStyles("ghost")}>
                Sign in
              </Link>
              <Link href="/signup" className={buttonStyles("primary")}>
                Get started
              </Link>
            </>
          )}
        </div>

        <details className="relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-ink-700 [&::-webkit-details-marker]:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-xl border border-ink-700 bg-ink-900 p-2 shadow-xl">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-ink-800"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-ink-800 pt-2">
              {user ? (
                <form action={logout}>
                  <Button type="submit" variant="secondary">
                    Sign out
                  </Button>
                </form>
              ) : (
                <>
                  <Link href="/login" className={buttonStyles("ghost")}>
                    Sign in
                  </Link>
                  <Link href="/signup" className={buttonStyles("primary")}>
                    Get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
