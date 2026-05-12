"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { GitHub } from "@/components/landing/icons";
import { Logo } from "@/components/logo";
import { CtaButton } from "@/components/ui/cta-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";
import { REPO_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const marketingNav = [{ href: "/docs/sdk", label: "Docs" }] as const;

const mobileMenuGroups = [
  {
    label: "Platform",
    links: [
      { label: "Dashboard", href: "/home" },
      { label: "Playground", href: "/playground" },
      { label: "Sources", href: "/sources" },
      { label: "Connectors", href: "/connectors" },
      { label: "API keys", href: "/keys" },
      { label: "Settings", href: "/settings" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Documentation", href: "/docs/sdk" },
      { label: "SDK guide", href: "/docs/sdk" },
      { label: "API reference", href: "/docs/api" },
      { label: "Playground guide", href: "/docs/playground" },
    ],
  },
] as const;

export function SiteHeader() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const loggedIn = Boolean(session?.user);
  const isAuthPage =
    pathname === "/sign-in" ||
    pathname === "/sign-up" ||
    pathname === "/create-workspace";
  const isAppShell =
    pathname.startsWith("/dashboard") ||
    pathname === "/home" ||
    pathname.startsWith("/playground") ||
    pathname.startsWith("/sources") ||
    pathname.startsWith("/connectors") ||
    pathname.startsWith("/keys") ||
    pathname.startsWith("/settings");

  useEffect(() => {
    setMenuOpen(false);
    setOpenMobileGroup(null);
  }, [pathname]);

  // The app shell and the auth pages carry their own chrome.
  if (isAuthPage || isAppShell) return null;

  return (
    <div className="sticky top-0 z-50 w-full">
      <header className="relative bg-background">
        <div className="mx-auto flex h-16 w-full min-w-0 max-w-[1180px] items-center gap-3 px-5 sm:h-14 sm:gap-6 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-[13px] font-medium tracking-tight text-ink"
          >
            <Logo size={16} className="rounded-[4px]" />
            <span>ContextMesh</span>
          </Link>

          {/* Desktop actions sit beside the logo; mobile uses one clear menu. */}
          <div className="ml-auto hidden shrink-0 items-center gap-2 lg:ml-0 lg:flex">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="ContextMesh on GitHub"
              className="rounded-full p-1.5 text-ink/50 transition-colors hover:text-ink"
            >
              <GitHub className="size-4" />
            </a>

            {isPending ? (
              // One pill resolves here either way, so the placeholder is one pill.
              <Skeleton className="h-8 w-24 rounded-full" aria-hidden />
            ) : loggedIn ? (
              <span className="contents" data-backend-warmup>
                <CtaButton href="/home" size="compact">
                  <span className="hidden min-[420px]:inline">
                    Open the workspace
                  </span>
                  <span className="min-[420px]:hidden">Open</span>
                </CtaButton>
              </span>
            ) : (
              // Auth is OAuth only and `/sign-up` redirects to `/sign-in`, so
              // signing in and signing up are the same click. One pill.
              <span className="contents" data-backend-warmup>
                <CtaButton href="/sign-in" size="compact">
                  Get started
                </CtaButton>
              </span>
            )}
          </div>

          <nav className="ml-auto hidden items-center gap-6 text-[13px] text-ink/50 lg:flex">
            {marketingNav.map((item) => {
              const active =
                !item.href.startsWith("/#") &&
                (pathname === item.href ||
                  pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "shrink-0 transition-colors hover:text-ink",
                    active && "text-ink",
                    item.label === "Docs" &&
                      "rounded-full bg-ink px-3 py-1.5 text-background hover:bg-ink/85 hover:text-background",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-xl bg-ink px-4 text-[14px] font-medium text-background transition-colors hover:bg-ink/85 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="marketing-mobile-menu"
          >
            Menu
            <Menu className="size-4" />
          </button>
        </div>

        {menuOpen ? (
          <div
            id="marketing-mobile-menu"
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <button
              type="button"
              className="marketing-menu-backdrop absolute inset-0 bg-ink/25"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            />
            <aside className="marketing-menu-panel relative flex h-[min(34rem,62dvh)] w-full flex-col overflow-y-auto rounded-b-[2rem] bg-background px-5 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] shadow-[0_20px_55px_rgba(17,17,17,0.18)]">
            <div className="mx-auto mb-4 h-1 w-10 shrink-0 rounded-full bg-ink/15" aria-hidden />
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 text-[16px] font-medium text-ink">
                <Logo size={22} className="rounded-[6px]" />
                ContextMesh
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-ink px-4 text-[14px] font-medium text-background"
              >
                Close <X className="size-4" />
              </button>
            </div>
            <nav className="mt-7 space-y-2" aria-label="Mobile navigation">
              {mobileMenuGroups.map((group) => {
                const expanded = openMobileGroup === group.label;

                return (
                  <div key={group.label}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileGroup((open) =>
                          open === group.label ? null : group.label,
                        )
                      }
                      className="flex w-full items-center justify-between rounded-xl px-1 py-2.5 text-left text-[18px] font-medium tracking-[-0.025em] text-ink transition-colors hover:bg-ink/[0.05]"
                      aria-expanded={expanded}
                      aria-controls={`mobile-menu-${group.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {group.label}
                      <ChevronRight
                        className={cn(
                          "size-4 transition-transform",
                          expanded && "rotate-90",
                        )}
                      />
                    </button>
                    {expanded ? (
                      <ul
                        id={`mobile-menu-${group.label.toLowerCase().replace(/\s+/g, "-")}`}
                        className="space-y-1 pb-2 pl-4 pt-1"
                      >
                        {group.links.map((link) => (
                          <li key={`${group.label}-${link.label}`}>
                            <Link
                              href={link.href}
                              className="block rounded-lg px-2 py-1.5 text-[14px] text-ink/60 transition-colors hover:bg-ink/[0.05] hover:text-ink"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
            </nav>
            <div className="mt-auto space-y-2 pt-6">
              {isPending ? (
                <Skeleton className="h-11 w-full rounded-xl" aria-hidden />
              ) : (
                <>
                  {loggedIn ? (
                    <CtaButton href="/home" className="w-full !min-h-11">
                      Open workspace
                    </CtaButton>
                  ) : null}
                  {!loggedIn ? (
                    <CtaButton href="/sign-in" variant="outline" className="w-full !min-h-11">
                      Sign in
                    </CtaButton>
                  ) : null}
                </>
              )}
            </div>
            </aside>
          </div>
        ) : null}
      </header>
    </div>
  );
}
