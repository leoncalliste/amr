import { ExpertApplicationForm } from "@/features/leads/expert-form";
import { PageHero, Section } from "@/components/marketing/sections";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata(
  "Apply to join our expert network",
  "Tell Americantriangle about your expertise and the projects you could contribute to. Applications are reviewed, and project opportunities depend on requirements, suitability, and any assessment a project needs.",
  "/contributors/join",
);

const steps = [
  ["01", "Apply", "Tell us about your background, expertise, and areas of interest."],
  ["02", "Review", "Our team reviews your application and relevant experience."],
  ["03", "Assessment", "Some projects may require a skills assessment or additional verification."],
  ["04", "Project matching", "Suitable applicants may be contacted when relevant opportunities become available."],
] as const;

export default function JoinPage() {
  return (
    <>
      <PageHero
        eyebrow="Contributors"
        title="Apply to join our expert network."
        lede="Americantriangle works with specialists across software engineering, AI, mathematics, science, research, writing, finance, business, and other professional fields. Tell us about your expertise and the types of projects you could contribute to. Applications are reviewed. Project opportunities depend on requirements, suitability, and any assessment a project needs."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Contributors" },
        ]}
      />
      <Section eyebrow="Process" title="How an application moves forward.">
        <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(([step, title, body]) => (
            <li key={step} className="surface flex h-full min-w-0 flex-col overflow-visible p-6">
              <p className="font-serif text-sm text-accent">{step}</p>
              <h3 className="mt-4 text-2xl [text-wrap:wrap]">{title}</h3>
              <p className="mt-3 text-base leading-7 text-pretty text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="application" eyebrow="Application" title="Tell us about your expertise." className="scroll-mt-24 pt-0">
        <ExpertApplicationForm />
      </Section>
    </>
  );
}
