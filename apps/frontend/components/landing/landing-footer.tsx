import Link from "next/link";

import { GitHub } from "@/components/landing/icons";
import { Logo } from "@/components/logo";
import { REPO_URL } from "@/lib/site";

type FooterLink = {
  href: string;
  label: string;
  external?: boolean;
  soon?: boolean;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { href: "/home", label: "Dashboard" },
      { href: "/playground", label: "Playground" },
      { href: "/sources", label: "Sources" },
      { href: "/connectors", label: "Connectors" },
      { href: "/keys", label: "API keys" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { href: "/docs/sdk", label: "Agent memory" },
      { href: "/docs/sdk", label: "Context engineering" },
      { href: "/docs/playground", label: "Agent handoffs", soon: true },
      { href: "/docs/connectors", label: "Workspace knowledge" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Docs" },
      { href: "/docs/sdk", label: "SDK" },
      { href: "/docs/api", label: "API reference" },
      { href: "/docs/connectors", label: "Integrations", soon: true },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "About ContextMesh" },
      { href: REPO_URL, label: "GitHub", external: true },
    ],
  },
];

export function LandingFooter() {
  return (
    <footer className="px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-24">
      <div className="mx-auto w-full max-w-[1180px] rounded-[22px] bg-surface px-6 py-8 shadow-[0_20px_55px_rgba(17,17,17,0.1)] sm:rounded-[28px] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.55fr_repeat(4,minmax(0,1fr))] lg:gap-8">
          <Link href="/" className="flex items-start gap-3 text-ink">
            <Logo size={40} className="rounded-[10px]" />
            <span className="pt-1 text-[21px] font-medium tracking-[-0.045em]">
              ContextMesh
            </span>
          </Link>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-[12px] text-ink/45">{column.title}</p>
              <ul className="mt-4 space-y-2.5 text-[15px] text-ink/80 sm:text-[16px]">
                {column.links.map((link) => (
                  <li key={link.label} className="flex items-center gap-2">
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    )}
                    {link.soon ? (
                      <span className="rounded-full border border-ink/[0.1] px-1.5 py-0.5 text-[10px] font-medium tracking-[0.04em] text-ink/40">
                        Soon
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 pt-5 text-[13px] text-ink/45 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ContextMesh</p>
          <div className="flex items-center gap-5">
            <Link href="/docs" className="transition-colors hover:text-ink">
              Docs
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="ContextMesh on GitHub"
              className="transition-colors hover:text-ink"
            >
              <GitHub className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
