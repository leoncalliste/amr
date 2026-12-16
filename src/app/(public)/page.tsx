import type { Metadata } from "next";
import Link from "next/link";
import { UsNetworkMap } from "@/components/marketing/us-network-map";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/config/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Building the intelligence behind tomorrow’s AI",
  "Americantriangle connects human expertise with data infrastructure, model evaluation, and enterprise engineering.",
  "/",
);

const divisions = [
  {
    href: "/services/data",
    index: "01",
    title: "AI Data Infrastructure",
    body: "Collection, annotation, human feedback, and a second reader.",
    receives: "A dataset someone else has checked.",
    tone: "data" as const,
  },
  {
    href: "/services/intelligence",
    index: "02",
    title: "Model Training & Evaluation",
    body: "Scores against criteria you approve. Training begins when the engagement includes it.",
    receives: "A written judgment you can read again.",
    tone: "intelligence" as const,
  },
  {
    href: "/services/engineering",
    index: "03",
    title: "Enterprise AI Engineering",
    body: "Agents, applications, and integrations, delivered as a project.",
    receives: "Milestones, a working system, and a handoff.",
    tone: "engineering" as const,
  },
];

const steps = [
  ["01", "Discover", "Understand the requirements."],
  ["02", "Define", "Agree the scope and the deliverables."],
  ["03", "Execute", "Carry out the agreed work, with oversight where it is needed."],
  ["04", "Deliver", "Provide the completed work and the agreed handover."],
] as const;

export default function HomePage() {
  return (
    <div className="bg-canvas text-ink">
      <section className="relative isolate flex min-h-[calc(100svh-3.75rem)] flex-col overflow-hidden bg-canvas text-ink">
        <div className="page relative z-10 flex flex-1 flex-col justify-center py-12 md:py-16">
          <div className="max-w-lg">
            <p className="eyebrow inline-flex rounded-full border border-accent/40 px-3 py-1 text-accent">Americantriangle</p>
            <h1 className="mt-5 max-w-[12em] text-[2.35rem] leading-[1.05] text-ink md:text-[3.15rem]">Building the intelligence behind tomorrow’s AI.</h1>
            <p className="mt-6 text-lg leading-8 text-ink/75">
              Americantriangle connects human expertise with data infrastructure, model evaluation, and enterprise engineering.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/consultation" variant="accent" className="rounded-full px-6">
                Request a consultation
              </ButtonLink>
              <ButtonLink href="#capabilities" variant="secondary" tone="night" className="rounded-full px-6">
                Explore our capabilities
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="pointer-events-none relative h-44 shrink-0 overflow-hidden md:absolute md:inset-0 md:h-auto md:overflow-visible" aria-hidden="true">
          <UsNetworkMap className="h-full w-full md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[70%] [&_svg]:origin-[58%_70%] [&_svg]:scale-[0.95] md:[&_svg]:translate-x-7 md:[&_svg]:[mask-image:linear-gradient(to_right,transparent_0%,rgb(0_0_0/0.62)_8%,rgb(0_0_0/0.88)_24%,black_46%)]" />
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-canvas to-transparent md:hidden" />
        </div>
      </section>

      <section id="capabilities" className="page scroll-mt-24 py-16 md:py-24">
        <h2 className="sr-only">Capabilities</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {divisions.map((division) => {
            const night = division.tone === "engineering";
            return (
              <Link
                key={division.href}
                href={division.href}
                className={cn(
                  "group flex h-full flex-col justify-between rounded-2xl p-7 transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 md:p-8",
                  night ? "bg-night text-band" : "border border-line bg-card text-ink",
                  division.tone === "data" && "shadow-[inset_0_3px_0_var(--accent)]",
                  division.tone === "intelligence" && "shadow-[inset_3px_0_0_var(--accent)]",
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <p className="eyebrow text-accent">{division.index}</p>
                    <span aria-hidden className="text-accent transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.65rem] leading-tight">{division.title}</h3>
                  <p className={cn("mt-4 text-base leading-7", night ? "text-band/80" : "text-muted")}>{division.body}</p>
                </div>
                <p className={cn("mt-8 border-t pt-5 text-sm leading-6", night ? "border-white/15 text-band" : "border-line text-ink")}>
                  {division.receives}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="page py-16 md:py-28">
        <h2 className="heading-title max-w-[14em]">How an engagement runs</h2>
        <p className="measure mt-5 text-lg leading-8 text-muted">
          Specialists carry out the work. Independent review is used where it is appropriate.
        </p>
        <ol className="relative mt-14 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute top-5 right-8 left-8 hidden h-px bg-line lg:block" />
          {steps.map(([index, title, body]) => (
            <li key={index} className="relative">
              <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-accent bg-canvas font-serif text-sm text-accent">
                {index}
              </span>
              <h3 className="mt-5 text-2xl">{title}</h3>
              <p className="mt-2 max-w-xs text-base leading-7 text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page pb-20 md:pb-28">
        <div className="rounded-3xl bg-night px-7 py-12 text-band md:px-12 md:py-14">
          <p className="eyebrow text-accent">Let’s work together</p>
          <h2 className="heading-title mt-4 max-w-[16em] text-band">Have an AI project in mind?</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-band/80">
            Tell us what you’re looking to achieve. Whether you need data services, model evaluation, or an enterprise AI solution, let’s discuss how we can help.
          </p>
          <div className="mt-8">
            <ButtonLink href="/consultation" variant="accent" className="gap-2 rounded-full px-6">
              Request a consultation
              <span aria-hidden="true">→</span>
            </ButtonLink>
          </div>
          <div className="mt-10 border-t border-white/15 pt-8">
            <h3 className="text-lg text-band">How we can help</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-band/80">
              <li>AI data preparation and quality assurance</li>
              <li>Model training and evaluation</li>
              <li>Enterprise AI applications and engineering</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
