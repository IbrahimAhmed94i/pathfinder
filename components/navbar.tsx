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

  const links = user ? [...publicLinks, ...memberLinks] : publicLinks;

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
          <summary className="cursor-pointer list-none rounded-lg p-2 hover:bg-ink-800">
            <Menu className="h-6 w-6" />
          </summary>
          <div className="absolute right-0 mt-2 flex w-56 flex-col gap-1 rounded-xl border border-ink-700 bg-ink-900 p-2 shadow-xl">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={buttonStyles("ghost", "justify-start")}
              >
                {l.label}
              </Link>
            ))}
            {user ? (
              <form action={logout}>
                <Button type="submit" variant="secondary" className="w-full">
                  Sign out
                </Button>
              </form>
            ) : (
              <>
                <Link href="/login" className={buttonStyles("ghost", "justify-start")}>
                  Sign in
                </Link>
                <Link href="/signup" className={buttonStyles("primary")}>
                  Get started
                </Link>
              </>
            )}
          </div>
        </details>
      </nav>
    </header>
  );
                                        }
