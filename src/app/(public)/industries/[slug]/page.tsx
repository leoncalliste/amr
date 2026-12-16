import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeatureCard } from "@/components/marketing/cards";
import { UseCaseList } from "@/components/marketing/use-case";
import { CtaBand, PageHero, Section } from "@/components/marketing/sections";
import { industries, industryBySlug, industryDivisions, type IndustryPillar } from "@/config/industries";
import { pageMetadata } from "@/config/seo";
import { appUrl } from "@/config/site";

function divisionFor(pillar: IndustryPillar) {
  return industryDivisions.find((entry) => entry.key === pillar);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) return {};
  return pageMetadata(industry.title, industry.summary, `/industries/${industry.slug}`);
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) notFound();
  const used = new Set(industry.capabilities.map((item) => item.pillar));
  const related = industryDivisions.filter((division) => used.has(division.key));
  const pageUrl = new URL(`/industries/${industry.slug}`, appUrl()).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: industry.title,
    description: industry.summary,
    url: pageUrl,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Industry"
        title={industry.title}
        lede={industry.introduction}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
          { label: industry.title },
        ]}
      />
      <Section eyebrow="Challenges" title="What has to be named before the work starts.">
        <ul className="grid gap-4 md:grid-cols-2">
          {industry.challenges.map((item) => (
            <li key={item.title}>
              <FeatureCard title={item.title} body={item.body} />
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="Capabilities" title="What can be commissioned." lede="Current work can be discussed now. Image and video annotation, automated benchmarks, and a training run are marked when they are scoped separately." className="pt-0">
        <ul className="grid gap-4 md:grid-cols-2">
          {industry.capabilities.map((item) => {
            const division = divisionFor(item.pillar);
            return (
              <li key={item.title}>
                <article className="surface h-full p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="eyebrow text-muted">{division?.short}</p>
                    {item.availability === "Later" ? <p className="eyebrow text-muted">Scoped separately</p> : null}
                  </div>
                  <h3 className="mt-3 text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section
        id="use-cases"
        eyebrow="Use cases"
        title="How an engagement could be scoped."
        lede="Each example starts from an operating problem. These are potential engagements, not completed client projects."
        className="pt-0"
      >
        <UseCaseList items={industry.useCases} />
      </Section>
      <Section eyebrow="How the divisions apply" title="Use the division that matches the work." lede="Start with one division. Combine them when the requirement crosses the work. Each part keeps its own record." className="pt-0">
        <ul className="grid gap-4 lg:grid-cols-3">
          {related.map((division) => (
            <li key={division.href}>
              <Link href={division.href} className="surface block h-full p-6 transition-colors hover:border-ink">
                <h3 className="text-2xl">{division.title}</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6">
                  {industry.capabilities
                    .filter((item) => item.pillar === division.key)
                    .map((item) => (
                      <li key={item.title}>
                        {item.title}
                        {item.availability === "Later" ? <span className="mt-1 block text-muted">Scoped separately</span> : null}
                      </li>
                    ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-7 text-muted">{industry.limit}</p>
      </Section>
      <CtaBand
        eyebrow="Inquiry"
        title="Discuss this industry."
        body="Describe the material, the instruction, and the record you need. The inquiry is sent by email. It is not a contract."
        href="/consultation?type=general"
        label="Discuss Your Project"
      />
    </>
  );
}
