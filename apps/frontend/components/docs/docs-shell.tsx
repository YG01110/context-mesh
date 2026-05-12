"use client";

import Link from "next/link";
import { useState } from "react";

import { LandingFooter } from "@/components/landing/landing-footer";
import { CtaButton, CtaButtonRow } from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
 * Shell
 *
 * Docs is an editorial reading surface: the site header remains quiet while
 * a centered title block leads into one generous, narrow reading column.
 *
 * Everything inside is built from the landing page's vocabulary, and that
 * vocabulary has no boxes: facts sit in columns held by alignment and
 * whitespace, headings run medium at -0.02em, body copy at `ink/45`, code is a
 * rounded plate with a cast shadow, and buttons are the `btn-cta-*` pills.
 * ------------------------------------------------------------------------- */

export function DocsShell({
  title,
  subtitle,
  children,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="flex-1">
        <div className="mx-auto w-full max-w-[840px] px-4 pt-12 sm:px-6 sm:pt-24 lg:pt-32">
          <article className="min-w-0 pb-28 sm:pb-40">
            <header className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance font-gascogne text-[40px] font-normal leading-[1.02] tracking-[-0.04em] text-ink sm:text-[56px]">
                {title}
              </h1>
              {subtitle ? (
                <p className="mx-auto mt-5 max-w-2xl text-pretty text-[16px] leading-relaxed text-ink/55 sm:text-[18px]">
                  {subtitle}
                </p>
              ) : null}
            </header>

            <div className="mx-auto mt-16 max-w-[680px] space-y-20 sm:mt-28 sm:space-y-32">
              {children}
            </div>
          </article>
        </div>
      </main>

      <LandingFooter />
    </>
  );
}

/* ---------------------------------------------------------------------------
 * Content primitives — same scale and construction as the landing sections.
 * ------------------------------------------------------------------------- */

export function DocSection({
  title,
  muted,
  children,
}: {
  title: React.ReactNode;
  muted?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="w-full">
      <h2 className="text-balance text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[30px]">
        {title}
      </h2>

      {muted ? (
        <p className="mt-4 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink/50">
          {muted}
        </p>
      ) : null}

      {children ? <div className="mt-8 space-y-5">{children}</div> : null}
    </section>
  );
}

export function DocP({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-2xl text-pretty text-[17px] leading-[1.6] text-ink/75",
        className,
      )}
    >
      {children}
    </p>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        });
      }}
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-ink/35 transition-colors hover:bg-ink/[0.06] hover:text-ink/80"
    >
      {copied ? (
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
          <path
            d="M3 8.5 6.2 11.5 13 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
          <rect
            x="5.75"
            y="5.75"
            width="8.5"
            height="8.5"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M10.25 3.75a2 2 0 0 0-2-2h-4.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

/** A deliberately small JavaScript/TypeScript highlighter for the inline docs. */
function SyntaxCode({ source }: { source: string }) {
  const tokenPattern =
    /(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])*')|(`(?:\\.|[^`\\])*`)|\b(import|from|const|let|await|return|type|interface|async|new|true|false|null|undefined)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)(?=\s*:)/g;

  return (
    <>
      {source.split("\n").map((line, lineIndex) => {
        const tokens: React.ReactNode[] = [];
        let cursor = 0;
        let match: RegExpExecArray | null;

        tokenPattern.lastIndex = 0;
        while ((match = tokenPattern.exec(line))) {
          if (match.index > cursor) tokens.push(line.slice(cursor, match.index));

          const tone = match[1]
            ? "text-emerald-700/75"
            : match[2] || match[3] || match[4]
              ? "text-rose-700"
              : match[5]
                ? "text-violet-700"
                : match[6]
                  ? "text-sky-700"
                  : match[7]
                    ? "text-teal-700"
                    : "text-amber-700";
          tokens.push(
            <span key={`${lineIndex}-${match.index}`} className={tone}>
              {match[0]}
            </span>,
          );
          cursor = tokenPattern.lastIndex;
        }

        if (cursor < line.length) tokens.push(line.slice(cursor));
        return (
          <span key={lineIndex}>
            {tokens}
            {lineIndex < source.split("\n").length - 1 ? "\n" : null}
          </span>
        );
      })}
    </>
  );
}

/**
 * Plain code panels favour the code itself over terminal decoration.
 */
export function DocCode({
  children,
  caption,
}: {
  children: React.ReactNode;
  caption?: string;
}) {
  const source = typeof children === "string" ? children : "";

  return (
    <div className="overflow-hidden rounded-lg border border-ink/[0.1] bg-code-bg text-code-fg">
      <div className="flex items-center border-b border-ink/[0.08] px-4 py-2.5">
        <p className="font-mono min-w-0 truncate text-[12px] text-ink/45">
          {caption ?? "ContextMesh"}
        </p>
        {source ? (
          <div className="ml-auto">
            <CopyButton value={source} />
          </div>
        ) : null}
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.65] text-ink sm:px-5">
        <code>{source ? <SyntaxCode source={source} /> : children}</code>
      </pre>
    </div>
  );
}

/**
 * One plate, several ways in. Each tab is a complete command, so the reader
 * picks their entry point instead of reading three blocks to find theirs.
 */
export function DocTabbedCode({
  tabs,
}: {
  tabs: { label: string; code: string }[];
}) {
  const [active, setActive] = useState(0);
  const current = tabs[active] ?? tabs[0];

  return (
    <div className="overflow-hidden rounded-lg border border-ink/[0.1] bg-code-bg text-code-fg">
      <div className="flex items-center border-b border-ink/[0.08] px-2">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={cn(
              "relative px-3.5 py-3 text-[13px] transition-colors",
              i === active ? "text-ink" : "text-ink/40 hover:text-ink/70",
            )}
          >
            {tab.label}
            {i === active ? (
              <span
                aria-hidden
                className="absolute inset-x-2.5 -bottom-px h-px bg-ink"
              />
            ) : null}
          </button>
        ))}
        <div className="ml-auto pr-1.5">
          <CopyButton value={current.code} />
        </div>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.65] text-ink sm:px-5">
        <code>
          <SyntaxCode source={current.code} />
        </code>
      </pre>
    </div>
  );
}

/**
 * Numbered hairline grid. One border, one gap colour, no shadows — the same
 * construction as every card grid on the landing page.
 */
export function DocFeatureGrid({
  items,
}: {
  items: { title: string; body: string; chips?: string[] }[];
}) {
  return (
    <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.title} className="flex max-w-[42ch] flex-col">
          <p className="mono text-[13px] text-ink/30">
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="mt-3 text-[17px] font-medium text-ink">{item.title}</p>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink/45">
            {item.body}
          </p>
          {item.chips?.length ? (
            <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
              {item.chips.map((chip) => (
                <span
                  key={chip}
                  className="mono rounded border border-ink/[0.1] px-1.5 py-1 text-[12px] text-ink/40"
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function DocLinkList({
  items,
}: {
  items: { href: string; title: string; body: string; step?: string }[];
}) {
  return (
    <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="group block h-full">
            {item.step ? (
              <p className="mono text-[13px] text-ink/30">{item.step}</p>
            ) : null}
            <p
              className={cn(
                "text-[17px] font-medium text-ink",
                item.step && "mt-3",
              )}
            >
              {item.title}
              <span
                aria-hidden
                className="ml-1.5 inline-block text-ink/30 transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink/45">
              {item.body}
            </p>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Definition rows — the landing FAQ's divider construction, in two columns. */
export function DocTable({
  rows,
}: {
  rows: { label: string; value: React.ReactNode }[];
}) {
  return (
    <ul className="max-w-2xl divide-y divide-ink/[0.07]">
      {rows.map((r) => (
        <li
          key={r.label}
          className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-8"
        >
          <span className="mono w-28 shrink-0 text-[12px] text-ink/85 sm:w-40 sm:text-[13px]">
            {r.label}
          </span>
          <span className="min-w-0 text-[15px] leading-relaxed text-ink/45">
            {r.value}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function DocCtas({
  primary,
  secondary,
}: {
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <CtaButtonRow>
      <CtaButton href={primary.href} variant="primary">
        {primary.label}
      </CtaButton>
      {secondary ? (
        <CtaButton href={secondary.href} variant="secondary">
          {secondary.label}
        </CtaButton>
      ) : null}
    </CtaButtonRow>
  );
}

export function DocFlow({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <ol className="space-y-0">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative flex gap-4 border-l border-ink/[0.07] pb-8 pl-6 last:pb-0"
        >
          <span className="absolute -left-[3px] top-2 size-[5px] rounded-full bg-ink/40" />
          <div className="min-w-0 max-w-2xl space-y-1.5">
            <p className="mono text-[13px] text-ink/30">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="text-[17px] font-medium text-ink">{step.title}</p>
            <p className="text-[15px] leading-relaxed text-ink/45">
              {step.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DocDoDont({
  doItems,
  dontItems,
}: {
  doItems: string[];
  dontItems: string[];
}) {
  return (
    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {(
        [
          ["Do", doItems, "text-accent", "bg-ink/30"],
          ["Don't", dontItems, "text-ink/40", "bg-ink/15"],
        ] as const
      ).map(([label, items, tone, dot]) => (
        <div key={label} className="max-w-[42ch]">
          <p className={cn("text-[13px] font-medium", tone)}>{label}</p>
          <ul className="mt-4 space-y-2">
            {items.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[15px] leading-relaxed text-ink/45"
              >
                <span
                  className={cn("mt-[9px] size-1 shrink-0 rounded-full", dot)}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function DocCards({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  return (
    <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="max-w-[42ch]">
          <p className="text-[17px] font-medium text-ink">{item.title}</p>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink/45">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function DocList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="max-w-2xl space-y-2">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-3 text-[15px] leading-relaxed text-ink/45"
        >
          <span className="mt-[9px] size-1 shrink-0 rounded-full bg-ink/30" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** @deprecated use DocSection */
export function DocH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[30px]">
      {children}
    </h2>
  );
}
