import { CtaBand, PageHero, Section } from "@/components/marketing/sections";
import { ServiceJsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/config/seo";
import { cn } from "@/lib/utils";

const description =
  "Americantriangle prepares, annotates, and validates the data that powers AI systems, from structured datasets and human feedback to reviewed training examples.";

export const metadata = pageMetadata("Building the data foundation for better AI", description, "/services/data");

const services = [
  {
    title: "Annotation",
    status: "Available" as const,
    body: "Specialists apply labels, spans, or structure to text and structured items against a schema you approve.",
    note: "Image, audio, and video annotation are planned.",
  },
  {
    title: "Classification",
    status: "Available" as const,
    body: "Each item is assigned to an allowed set of labels. The classes are named before the work starts.",
  },
  {
    title: "Preference feedback",
    status: "Available" as const,
    body: "People rank or compare model outputs. A separate reviewer can score a sample. The result is the preference record, not an RLHF run or a trained model.",
  },
  {
    title: "Training data preparation",
    status: "Available" as const,
    body: "People write or correct input and output examples, and can write prompts to a specification. The approved set is versioned for export. Preparing examples does not train a model.",
  },
  {
    title: "Quality assurance",
    status: "Available" as const,
    body: "Someone other than the author accepts, returns, or rejects the submission. The decision stays with the work.",
  },
];

const trace = [
  ["01", "Schema", "The instruction and the allowed labels are agreed before anyone starts."],
  ["02", "Contributor", "A specialist prepares the item."],
  ["03", "Review", "A different person accepts, returns, or rejects it."],
  ["04", "Record", "The schema, the contributor, and the review stay with the submission."],
] as const;

const workflows = [
  {
    title: "Support-ticket labeling",
    steps: ["A set of tickets", "An approved list of labels", "Specialists apply the labels", "A reviewer who did not label the sample accepts or returns it"],
    result: "The export is the labeled set, not a trained classifier.",
  },
  {
    title: "Model-output preference ranking",
    steps: ["Two answers to the same prompt", "A contributor records the preference", "A different person scores a sample against written criteria", "The preference and the review are stored together"],
    result: "The record is the preference and the review. It is not a trained model.",
  },
] as const;

export default function DataServicesPage() {
  return (
    <>
      <ServiceJsonLd name="AI Data Infrastructure" description={description} path="/services/data" />
      <PageHero
        eyebrow="AI data infrastructure"
        title="Building the data foundation for better AI."
        lede="We prepare, annotate, and validate the data that powers AI systems. From structured datasets and human feedback to reviewed training examples, we help organizations turn raw information into reliable, usable data."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Data infrastructure" },
        ]}
        actions={
          <ButtonLink href="#capabilities" variant="accent" className="gap-2 rounded-full px-6">
            Explore our data capabilities
            <span aria-hidden="true">→</span>
          </ButtonLink>
        }
      />

      <Section
        id="capabilities"
        eyebrow="Capabilities"
        title="Data you can commission."
        lede="Each service produces a record a person prepared and, where the work requires it, a different person reviewed. Preparing that record does not train a model."
        className="scroll-mt-24"
      >
        <ul className="grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.title}
              className={cn("rounded-2xl border border-line bg-card p-7 md:p-8", service.title === "Annotation" && "lg:col-span-2")}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-2xl">{service.title}</h3>
                <p className="eyebrow text-accent">{service.status}</p>
              </div>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{service.body}</p>
              {"note" in service && service.note ? <p className="mt-4 text-sm leading-6 text-ink">{service.note}</p> : null}
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-y border-line bg-card">
        <div className="page py-20 md:py-28">
          <p className="eyebrow text-muted">Quality</p>
          <h2 className="heading-title mt-4 max-w-[16em]">A record you can trace.</h2>
          <p className="measure mt-4 text-base leading-7 text-muted">
            The schema, the specialist, the independent review, and the stored decision stay together. Prepared examples are versioned for export.
          </p>
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden className="absolute top-5 right-8 left-8 hidden h-px bg-line lg:block" />
            {trace.map(([index, title, body]) => (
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
        title="Tell us about the data."
        body="Describe the material and the record you need. We reply by email."
        href="/consultation?type=data_infrastructure"
        label="Request a consultation"
      />
    </>
  );
}
