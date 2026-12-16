import Link from "next/link";
import { BackToTop } from "@/components/marketing/back-to-top";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/config/site";

const work = [
  { href: "/services/data", label: "Data infrastructure" },
  { href: "/services/intelligence", label: "Model evaluation" },
  { href: "/services/engineering", label: "Enterprise engineering" },
  { href: "/solutions", label: "Enterprise solutions" },
] as const;

const company = [
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  { href: "/technology", label: "Technology" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact us" },
  { href: "/contributors/join", label: "Apply as an expert" },
] as const;

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-night text-band">
      <div className="page grid gap-12 py-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="font-serif text-2xl text-band">Talent. Technology. Opportunity.</p>
          <p className="mt-4 max-w-xs text-base leading-7 text-band/70">Reviewed data, model evaluation, and enterprise systems. One engagement is enough.</p>
          <a href={`mailto:${site.contactEmail}`} className="mt-6 inline-flex min-h-11 items-center text-base text-accent underline decoration-transparent underline-offset-4 hover:decoration-accent">
            {site.contactEmail}
          </a>
          <div className="mt-4">
            <ButtonLink href="/consultation" variant="accent" className="rounded-full px-5">
              Request a consultation
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Work" className="md:col-span-4">
          <p className="eyebrow text-band/50">Work</p>
          <ul className="mt-4 space-y-1">
            {work.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-band/80 transition-colors hover:text-band">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className="md:col-span-4">
          <p className="eyebrow text-band/50">Company</p>
          <ul className="mt-4 space-y-1">
            {company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-sm text-band/80 transition-colors hover:text-band">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="page flex flex-col gap-4 border-t border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-band/60">© {new Date().getFullYear()} Americantriangle. All rights reserved.</p>
        <nav aria-label="Legal">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {legal.map((item, index) => (
              <li key={item.href} className="flex items-center gap-4">
                {index > 0 ? <span aria-hidden="true" className="h-3.5 w-px bg-white/30" /> : null}
                <Link href={item.href} className="inline-flex min-h-11 items-center text-band/70 transition-colors hover:text-band">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <BackToTop />
    </footer>
  );
}
