import { FaDatabase, FaGithub, FaSlack } from "react-icons/fa6";
import { SiGmail, SiLinear, SiNotion } from "react-icons/si";

const connectors = [
  { label: "Slack", icon: FaSlack },
  { label: "Notion", icon: SiNotion },
  { label: "GitHub", icon: FaGithub },
  { label: "Gmail", icon: SiGmail },
  { label: "Linear", icon: SiLinear },
  { label: "Memory", icon: FaDatabase },
] as const;

/** A product-level map of how connected sources become agent context. */
export function ContextPackagePreview() {
  return (
    <div className="flex min-h-[31rem] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#cfe0d1] bg-[#edf5ed] px-5 py-10 shadow-[var(--bezel-shadow)] sm:rounded-[24px] sm:px-10 lg:min-h-[25rem] lg:px-14">
      <div className="grid w-full items-center gap-6 md:grid-cols-[1fr_auto_0.9fr_auto_1fr] md:gap-4">
        <section>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
            Connected sources
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2">
            {connectors.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-lg border border-[#d9e5da] bg-white/85 px-3 py-2.5 text-[12px] font-semibold text-ink"
              >
                <Icon aria-hidden className="size-4 text-ink/60" />
                {label}
              </div>
            ))}
          </div>
        </section>

        <div aria-hidden className="hidden text-center text-[28px] text-ink/25 md:block">
          →
        </div>

        <section className="rounded-2xl border border-ink/[0.12] bg-ink px-5 py-6 text-background shadow-[0_12px_32px_rgba(17,17,17,0.18)]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-background/50">
            ContextMesh
          </p>
          <p className="mt-2 text-[19px] font-medium tracking-[-0.03em]">
            Verified context
          </p>
          <div className="mt-4 h-px bg-background/15" />
          <p className="mt-4 text-[12px] leading-relaxed text-background/65">
            Selects evidence, ranks relevance, and keeps every receipt.
          </p>
          <p className="mt-5 font-mono text-[11px] text-background/50">
            1,842 / 6,000 tokens
          </p>
        </section>

        <div aria-hidden className="hidden text-center text-[28px] text-ink/25 md:block">
          →
        </div>

        <section>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
            Your agent
          </p>
          <div className="mt-4 rounded-xl border border-[#d9e5da] bg-white/85 p-4">
            <p className="text-[13px] font-semibold text-ink">Grounded reply</p>
            <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
              The rollout is phased, with the latest decision confirmed across
              the product spec and team discussion.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-ink/[0.06] px-2 py-1 text-[10px] font-semibold text-ink/60">
                3 citations
              </span>
              <span className="rounded-full bg-ink/[0.06] px-2 py-1 text-[10px] font-semibold text-ink/60">
                fresh
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
