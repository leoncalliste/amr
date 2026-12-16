import { CtaBand, PageHero, Section } from "@/components/marketing/sections";
import { ServiceJsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/config/seo";
import { cn } from "@/lib/utils";

const description =
  "Americantriangle designs, builds, and integrates intelligent applications, AI agents, and automated workflows around a client’s requirements.";

export const metadata = pageMetadata("Turning AI into practical business solutions", description, "/services/engineering");

const services = [
  {
    title: "Custom AI applications",
    body: "A scoped application, including a language-model feature where the design calls for one. The project names how the model is used.",
  },
  {
    title: "AI agents",
    body: "An agent inside an agreed workflow. Its tools and any approval points are defined before it runs.",
  },
  {
    title: "RAG systems",
    body: "Retrieval over documents you have authorized, with sources where the design requires them. The corpus and the access rule are part of the scope.",
  },
  {
    title: "Workflow automation",
    body: "An automated process that waits for a person where the design requires an approval. That approval is a step in the workflow.",
  },
  {
    title: "Enterprise integrations",
    body: "Connections to your systems under an agreed interface. The interface, the data, and the owner are part of the scope. Provider credentials stay on the server.",
  },
  {
    title: "Data engineering",
    body: "Pipelines and datasets the engagement needs. This does not train a foundation model.",
  },
  {
    title: "Deployment and support",
    body: "A released system, a record of what shipped, and a support path for that release. The handoff is not an uptime guarantee. Later optimization is a separate scoped change.",
    wide: true,
  },
];

const delivery = [
  ["01", "Discovery", "The outcome, the constraints, and an estimate."],
  ["02", "Architecture", "The system shape, the interfaces, and the rules for access and model use."],
  ["03", "Development", "The application, agent, or integration in the agreed scope."],
  ["04", "Testing", "The build is checked against that scope before it is offered for approval."],
  ["05", "Client approval", "You review the milestone. The decision is recorded."],
  ["06", "Deployment", "What was released is recorded."],
  ["07", "Handover", "The operating record and the support path for that release."],
] as const;

const workflows = [
  {
    title: "An authorized-document knowledge assistant",
    flow: ["Authorized documents", "Retrieval", "Answer, with sources where required"],
    steps: ["Documents you authorize", "An access rule named in the scope", "Answers drawn from that corpus", "A milestone for you to review citations"],
    result: "The record is the corpus, the access rule, and the reviewed system. Completeness of the answers is not claimed.",
  },
  {
    title: "A human-approved automated workflow",
    flow: ["Draft", "Human approval", "Send"],
    steps: ["A workflow prepares a draft", "A person approves it before anything is sent", "The tool list and the approval step are part of the scope", "The release records what shipped"],
    result: "The approval is a step in the workflow, not an assumption.",
  },
] as const;

export default function EngineeringPage() {
  return (
    <>
      <ServiceJsonLd name="Enterprise AI Engineering" description={description} path="/services/engineering" />
      <PageHero
        eyebrow="Enterprise AI engineering"
        title="Turning AI into practical business solutions."
        lede="We design, build, and integrate intelligent applications, AI agents, and automated workflows that solve real business challenges. From enterprise knowledge systems to custom AI applications and system integrations, we deliver solutions designed around your requirements. A data project or a model-training project is not required first."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Enterprise AI engineering" },
        ]}
        actions={
          <ButtonLink href="/consultation?type=enterprise_applications" variant="accent" className="rounded-full px-6">
            Request an engineering consultation
          </ButtonLink>
        }
      />

      <Section
        id="capabilities"
        eyebrow="Capabilities"
        title="Systems we can engineer."
        lede="Each of these is a project deliverable, scoped to the requirement. It is not a prebuilt product. If the project also needs data preparation or model evaluation, that work keeps its own record."
        className="scroll-mt-24"
      >
        <ul className="grid gap-4 lg:grid-cols-2">
          {services.map((service) => (
            <li key={service.title} className={cn("rounded-2xl border border-line bg-card p-7 md:p-8", service.wide && "lg:col-span-2")}>
              <h3 className="text-2xl">{service.title}</h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{service.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-y border-line bg-card">
        <div className="page py-20 md:py-28">
          <p className="eyebrow text-muted">Delivery</p>
          <h2 className="heading-title mt-4 max-w-[16em]">How an engineering engagement runs.</h2>
          <p className="measure mt-4 text-base leading-7 text-muted">
            Value is judged against the approved scope: what was delivered, who approved it, and what the support path is.
          </p>
          <ol className="relative mt-14 max-w-3xl">
            <span aria-hidden className="absolute top-5 bottom-5 left-5 w-px bg-line" />
            {delivery.map(([index, title, body]) => (
              <li key={index} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-8 last:pb-0">
                <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-accent bg-card font-serif text-sm text-accent">
                  {index}
                </span>
                <div className="pt-1">
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section
        eyebrow="Examples"
        title="How a system would be scoped."
        lede="These illustrations describe the work product. They are not completed client projects."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {workflows.map((workflow) => (
            <article key={workflow.title} className="rounded-2xl border border-line bg-card p-7 md:p-8">
              <h3 className="text-2xl">{workflow.title}</h3>
              <ol className="mt-6 flex flex-wrap items-center gap-2">
                {workflow.flow.map((stage, index) => (
                  <li key={stage} className="flex items-center gap-2">
                    <span className="rounded-full border border-line px-3 py-1 text-sm text-ink">{stage}</span>
                    {index < workflow.flow.length - 1 ? (
                      <span aria-hidden className="text-accent">
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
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
        title="Tell us the system you need."
        body="Describe the workflow, the systems it should reach, and the outcome you want. We reply by email."
        href="/consultation?type=enterprise_applications"
        label="Request an engineering consultation"
      />
    </>
  );
}
