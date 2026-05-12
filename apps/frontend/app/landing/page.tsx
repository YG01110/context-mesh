import Link from "next/link";
import { FaDatabase, FaGithub, FaSlack } from "react-icons/fa6";
import { SiClaudecode, SiGmail, SiJira, SiLinear, SiNotion } from "react-icons/si";
import { ArrowDownTray, GitHub } from "@/components/landing/icons";
import { BackendWarmup } from "@/components/landing/backend-warmup";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import { HomeDemo } from "@/components/landing/home-demo";
import { LandingFooter } from "@/components/landing/landing-footer";
import {
  HandoffPlate,
  ProjectsPlate,
  ResumePlate,
} from "@/components/landing/mockups";
import { REPO_URL } from "@/lib/site";

/* ---------------------------------------------------------------------------
 * Page vocabulary
 *
 * One rule runs through the whole page: nothing is in a box. Sections are
 * separated by air, groups of facts by type alone. The only objects with an
 * edge are the product plates — because a screenshot has an edge — and even
 * those are just a rounded corner and a cast shadow, no bezel and no hairline.
 * ------------------------------------------------------------------------- */

function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full min-w-0 max-w-[1180px] px-4 sm:px-6 ${className}`}
    >
      {children}
    </div>
  );
}

/** The vertical rhythm of the page: one long breath between arguments. */
function Section({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${id ? "scroll-mt-20 sm:scroll-mt-24 " : ""}pt-16 sm:pt-32 lg:pt-48 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-balance text-[23px] font-medium leading-[1.16] tracking-[-0.02em] text-ink sm:text-[25px] md:text-[38px] md:leading-[1.12] ${className}`}
    >
      {children}
    </h2>
  );
}

function Lede({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 max-w-[52ch] text-pretty text-[14px] leading-relaxed text-ink/65 sm:text-[15px] md:text-[17px]">
      {children}
    </p>
  );
}

const compatibleStacks = [
  { name: "Slack", detail: "Search conversations and decisions.", icon: FaSlack },
  { name: "Notion", detail: "Bring workspace knowledge into context.", icon: SiNotion },
  { name: "GitHub", detail: "Ground agents in code and pull requests.", icon: FaGithub },
  { name: "Gmail", detail: "Connect the decisions living in email.", icon: SiGmail },
  { name: "Linear", detail: "Keep issues and delivery context in view.", icon: SiLinear },
  { name: "Memory", detail: "Carry forward the context agents need.", icon: FaDatabase },
  { name: "Jira", detail: "Bring delivery decisions into context.", icon: SiJira },
  { name: "Claude Code", detail: "Give Claude verified project context.", icon: SiClaudecode },
  { name: "Codex", detail: "Resume coding tasks with the right context.", icon: OpenAiMark },
] as const;

function OpenAiMark({
  className = "",
}: {
  className?: string;
  "aria-hidden"?: boolean;
}) {
  return (
    <img
      src="https://openai.com/favicon.ico"
      alt=""
      aria-hidden
      className={className}
    />
  );
}

function IntegrationItems({ decorative = false }: { decorative?: boolean }) {
  return compatibleStacks.map(({ name, detail, icon: Icon }) => (
    <li key={name} className="group relative shrink-0">
      <span
        tabIndex={decorative ? -1 : 0}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : `${name}: ${detail}`}
        className="inline-flex cursor-default items-center gap-2.5 px-2.5 py-2 text-[20px] font-medium tracking-[-0.04em] text-ink/55 outline-none transition-colors duration-200 group-hover:text-ink group-focus:text-ink sm:gap-3 sm:px-3 sm:text-[28px]"
      >
        <Icon aria-hidden className="size-[0.95em] shrink-0" />
        {name}
      </span>
    </li>
  ));
}

function CompatibleStacks() {
  return (
    <section className="pt-16 sm:pt-24 lg:pt-32">
      <Container>
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-[13px] font-medium text-ink/65 sm:text-[15px]">
            Connect the tools and agents where your team already works.
          </p>
          <p className="mx-auto mt-2 max-w-lg text-center text-[12px] leading-relaxed text-ink/40 sm:text-[13px]">
            More integrations are being added continuously.
          </p>

          <div className="compatible-stacks-marquee mt-9 sm:mt-12">
            <div className="compatible-stacks-track">
              <ul className="compatible-stacks-list">
                <IntegrationItems />
              </ul>
              <ul className="compatible-stacks-list" aria-hidden="true">
                <IntegrationItems decorative />
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * A product plate on one side, the claim it proves on the other, alternating
 * down the page. The copy is vertically centred against the plate so the two
 * read as one statement rather than a caption under a picture.
 */
function Showcase({
  media,
  title,
  body,
  flip = false,
  id,
}: {
  media: React.ReactNode;
  title: React.ReactNode;
  body: React.ReactNode;
  /** `true` puts the plate on the right at `lg`. */
  flip?: boolean;
  id?: string;
}) {
  return (
    <Section id={id}>
      <Container>
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-20">
          <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>{media}</div>
          <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>
            <SectionHeading>{title}</SectionHeading>
            <Lede>{body}</Lede>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default function LandingPage() {
  return (
    <>
      <BackendWarmup />
      <main className="min-w-0 flex-1 overflow-x-clip">
        {/* ---------------------------------------------------------------- */}
        {/* Hero                                                             */}
        {/* ---------------------------------------------------------------- */}
        <section className="pt-10 sm:pt-14 lg:pt-16">
          <Container className="flex flex-col items-center text-center">
            <h1 className="max-w-[18ch] text-balance font-gascogne text-[48px] font-normal leading-[0.96] tracking-[-0.04em] text-ink min-[420px]:max-w-3xl sm:text-[60px] md:text-[72px] lg:text-[78px]">
              The context layer for agents that ship.
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-[12px] leading-[1.45] text-ink/55 sm:text-[15px]">
              Give every agent the verified context it needs from the tools your
              team already uses. Grounded, inspectable, and ready for your
              stack.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-8">
              <Link
                href="/sign-in"
                data-backend-warmup
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-background transition-colors hover:bg-ink/85"
              >
                Get started
                <ArrowDownTray className="size-3.5 -rotate-90" />
              </Link>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/[0.12] bg-ink/[0.03] px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-ink/[0.07]"
              >
                <GitHub className="size-3.5" />
                Star on GitHub
              </a>
            </div>
          </Container>

          <Container className="pt-12 sm:pt-16">
            <HomeDemo />
          </Container>
        </section>

        <CompatibleStacks />

        {/* ---------------------------------------------------------------- */}
        {/* The premise: git vs ContextMesh                                        */}
        {/* ---------------------------------------------------------------- */}
        <Section>
          <Container>
            <SectionHeading className="max-w-[26ch]">
              Your data is connected. Your agent still needs context.
            </SectionHeading>
            <Lede>
              Search gives you raw results. Chat history gives you everything.
              ContextMesh selects the useful evidence across your connected sources,
              fits it to the budget, and gives your agent one grounded package.
            </Lede>

            <div className="mt-10 grid gap-10 sm:mt-16 sm:grid-cols-2 sm:gap-20">
              <div className="max-w-[40ch]">
                <p className="mono text-[12px] text-ink/50 sm:text-[13px]">
                  connected sources
                </p>
                <p className="mt-3 text-[19px] font-medium leading-snug text-ink/70 sm:text-[21px]">
                  Where is the answer?
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/60 sm:text-[15px]">
                  Documents, memory, Slack, Notion, GitHub, and APIs all hold a
                  partial view of the answer.
                </p>
              </div>
              <div className="max-w-[40ch]">
                <p className="mono text-[12px] text-ink/50 sm:text-[13px]">
                  ContextMesh getContext()
                </p>
                <p className="mt-3 text-[19px] font-medium leading-snug text-ink sm:text-[21px]">
                  What should the model actually see?
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/60 sm:text-[15px]">
                  One ranked context package with citations, source status,
                  token use, and the diagnostics behind every selection.
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* ---------------------------------------------------------------- */}
        {/* Receipts + resume                                                */}
        {/* ---------------------------------------------------------------- */}
        <Showcase
          id="resume"
          flip
          media={<ResumePlate />}
          title="A context package, not another black box."
          body="Your app gets the final prompt together with the selected evidence, citations, source health, token usage, and diagnostics to inspect or display however it needs."
        />

        {/* ---------------------------------------------------------------- */}
        {/* Scoping, portability, processes                                  */}
        {/* ---------------------------------------------------------------- */}
        <Showcase
          media={<ProjectsPlate />}
          title="Connect the sources your product already uses."
          body="Start with documents and memory, then add Slack, Notion, GitHub, and the systems that hold the knowledge your agent needs."
        />

        <Showcase
          flip
          media={<HandoffPlate />}
          title="Keep your model and framework."
          body="Use the Context API or SDK with the agent stack you already have. ContextMesh assembles the context; your application stays in control of generation."
        />

        {/* ---------------------------------------------------------------- */}
        {/* FAQ                                                              */}
        {/* ---------------------------------------------------------------- */}
        <Section id="faq">
          <Container>
            <div className="grid gap-8 sm:gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
              <div className="max-w-sm lg:pt-2">
                <SectionHeading className="text-[22px] sm:text-[25px] md:text-[38px]">
                  The practical bits, answered.
                </SectionHeading>
                <Lede>
                  What ContextMesh owns, what stays in your stack, and what arrives
                  with every context package.
                </Lede>
              </div>

              <FaqAccordion />
            </div>
          </Container>
        </Section>

      </main>

      <LandingFooter />
    </>
  );
}
