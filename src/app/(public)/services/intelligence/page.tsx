import { CtaBand, PageHero, Section } from "@/components/marketing/sections";
import { ServiceJsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/config/seo";
import { cn } from "@/lib/utils";

const description =
  "Americantriangle assesses AI model outputs through structured human evaluation, technical assessment, and documented scoring against agreed criteria. Training and research are scoped separately.";

export const metadata = pageMetadata("Measure the quality of AI systems with human expertise", description, "/services/intelligence");

const services = [
  {
    title: "Model testing and evaluation",
    status: "Available" as const,
    body: "Specialists score model outputs, and can assess technical or domain work, against criteria you approve. The score and the comment stay with the submission.",
  },
  {
    title: "Model benchmarking",
    status: "Planned" as const,
    body: "Automated benchmark suites are not available. A future report would be scores against a frozen set, not a ranking against other companies.",
  },
  {
    title: "Model training and fine-tuning",
    status: "Planned" as const,
    body: "A future engagement would name the model, the dataset, and the result to record. It is not a foundation-model training platform. Writing the examples is a separate data service.",
  },
  {
    title: "Research and experimentation",
    status: "Planned" as const,
    body: "A study would need a written question, a method, and a recorded result. That result is not a published paper and not a performance claim.",
  },
  {
    title: "Safety, alignment, and red-teaming",
    status: "Planned" as const,
    body: "A review would follow a written protocol and record the findings. This is not a certification, and it is not a claim that a model is safe.",
  },
];

const method = [
  ["01", "Criteria", "The rubric is agreed before anyone scores."],
  ["02", "Score", "A specialist records a score and a comment."],
  ["03", "Review", "A different person accepts, returns, or rejects the sample."],
  ["04", "Record", "The criterion, the score, and the decision stay together."],
] as const;

const workflows = [
  {
    title: "Model-output scoring",
    steps: ["Outputs and criteria you approved", "Evaluators record a score and a comment", "A reviewer who did not write the score accepts or returns the sample", "The score and the decision stay with the submission"],
    result: "The record is the score against those criteria. It is not a published accuracy rate.",
  },
  {
    title: "A training engagement, once scoped",
    steps: ["A named model and a named dataset", "Examples that still need writing are prepared as data, separately", "The training itself is its own engagement", "The result to record is agreed before the work starts"],
    result: "Nothing starts until the model, the dataset, and the result are named.",
  },
] as const;

export default function IntelligencePage() {
  return (
    <>
      <ServiceJsonLd name="Model Training & Evaluation" description={description} path="/services/intelligence" />
      <PageHero
        eyebrow="Model training & evaluation"
        title="Measure the quality of AI systems with human expertise."
        lede="Americantriangle helps organizations assess AI model outputs through structured human evaluation, technical assessment, and documented scoring against agreed criteria. Evaluation is available now. Training, research, and specialist safety engagements can be discussed separately, subject to scope."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Model training & evaluation" },
        ]}
        actions={
          <ButtonLink href="#capabilities" variant="accent" className="gap-2 rounded-full px-6">
            Explore evaluation capabilities
            <span aria-hidden="true">→</span>
          </ButtonLink>
        }
      />

      <Section
        id="capabilities"
        eyebrow="Capabilities"
        title="What can be scored now."
        lede="Evaluation is a current service. Training, automated benchmarking, research, and safety review can be discussed, and they start only when the scope is agreed."
        className="scroll-mt-24"
      >
        <ul className="grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.title}
              className={cn("rounded-2xl border border-line bg-card p-7 md:p-8", service.status === "Available" && "lg:col-span-2")}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-2xl">{service.title}</h3>
                <p className={cn("eyebrow", service.status === "Available" ? "text-accent" : "text-muted")}>{service.status}</p>
              </div>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{service.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-y border-line bg-card">
        <div className="page py-20 md:py-28">
          <p className="eyebrow text-muted">Methodology</p>
          <h2 className="heading-title mt-4 max-w-[16em]">How an evaluation is recorded.</h2>
          <p className="measure mt-4 text-base leading-7 text-muted">
            The current service stores a person, a criterion, a score, and a review decision.
          </p>
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden className="absolute top-5 right-8 left-8 hidden h-px bg-line lg:block" />
            {method.map(([index, title, body]) => (
              <li key={index} className="relative">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-accent bg-card font-serif text-sm text-accent">
                  {index}
                </span>
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-2 text-base leading-7 text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section
        eyebrow="Examples"
        title="How a record would look."
        lede="These illustrations describe the work product. They are not completed client projects."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {workflows.map((workflow) => (
            <article key={workflow.title} className="rounded-2xl border border-line bg-card p-7 md:p-8">
              <h3 className="text-2xl">{workflow.title}</h3>
              <ol className="mt-6 space-y-4">
                {workflow.steps.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2rem_1fr] gap-3 text-base leading-7">
                    <span className="font-serif text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-ink">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-line pt-5 text-base leading-7 text-muted">{workflow.result}</p>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Consultation"
        title="Tell us what should be judged."
        body="Describe the model outputs and the criteria. Mention training, research, or a safety review if that is the work you want to scope. We reply by email."
        href="/consultation?type=model_intelligence"
        label="Request a consultation"
      />
    </>
  );
}
