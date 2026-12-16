import Link from "next/link";
import { IndustryCard } from "@/components/marketing/cards";
import { IndustryIcon } from "@/components/marketing/industry-icon";
import { CtaBand, PageHero, Section } from "@/components/marketing/sections";
import { ButtonLink } from "@/components/ui/button";
import { casesForPillar, industries, industryDivisions } from "@/config/industries";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata(
  "Industries",
  "Americantriangle brings together data expertise, AI model improvement, and enterprise engineering for healthcare, financial services, software, education, manufacturing, and retail.",
  "/industries",
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Practical AI work for the industries you operate in."
        lede="Americantriangle brings together data expertise, AI model improvement, and enterprise engineering. Healthcare, financial services, software, education, manufacturing, and retail can each start with one division, or combine them when the work calls for it."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Industries" },
        ]}
        actions={
          <>
            <ButtonLink href="#industry-overview" variant="accent" className="rounded-full px-6">
              Explore industries
            </ButtonLink>
            <ButtonLink href="/consultation?type=general" variant="secondary" tone="night" className="rounded-full px-6">
              Request a consultation
            </ButtonLink>
          </>
        }
      />
      <Section id="industry-overview" eyebrow="Industries" title="Six places the work applies." lede="These are ways to begin. Each example is a potential engagement, not a completed client project.">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <IndustryCard
                id={industry.slug}
                href={`/industries/${industry.slug}`}
                title={industry.title}
                summary={industry.summary}
                applications={industry.applications}
                icon={<IndustryIcon slug={industry.slug} />}
              />
            </li>
          ))}
        </ul>
      </Section>
      <Section id="use-cases" eyebrow="Examples" title="Work grouped by the division that would do it." lede="Data preparation, model training, and engineering stay distinct. Training-data preparation does not train a model. Image and video annotation, and a training run, are marked when they are scoped separately." className="pt-0">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
          {industryDivisions.map((division) => (
            <div key={division.key}>
              <h3 className="text-2xl">{division.title}</h3>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {casesForPillar(division.key).map(({ industry, useCase }) => (
                  <li key={`${industry.slug}-${useCase.id}`}>
                    <Link href={`/industries/${industry.slug}#${useCase.id}`} className="group block py-3">
                      <span className="block text-base group-hover:text-accent">{useCase.title}</span>
                      <span className="mt-1 block text-sm text-muted">
                        {industry.title}
                        {useCase.availability === "Later" ? " · Scoped separately" : ""}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Engagement" title="One division, or more than one." lede="A requirement does not have to move through every division. Choose the work that matches the problem. When it crosses divisions, each part keeps its own record." className="pt-0">
        <ul className="grid gap-4 lg:grid-cols-3">
          {industryDivisions.map((division) => (
            <li key={division.href}>
              <Link href={division.href} className="surface block h-full p-6 transition-colors hover:border-ink">
                <h3 className="text-2xl">{division.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{division.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <div className="page border-t border-line py-10">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          <span className="text-ink">Legal and business operations. </span>
          Tasks in those areas can be scoped when the instructions are written down. The work is operational support, not legal representation.{" "}
          <Link href="/consultation?type=general" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            Start an inquiry.
          </Link>
        </p>
      </div>
      <CtaBand
        eyebrow="Consultation"
        title="Tell us the industry and the work."
        body="Describe the operation and which division should lead. We reply by email."
        href="/consultation?type=general"
        label="Request a consultation"
      />
    </>
  );
}
