import Link from "next/link";
import { pageMetadata } from "@/config/seo";
import { site } from "@/config/site";
import { LeadForm } from "@/features/leads/lead-form";

export const metadata = pageMetadata(
  "Contact",
  "Send a project inquiry to Americantriangle by email. Name the service and the constraint. The form is not a contract.",
  "/contact",
);

export default function ContactPage() {
  return (
    <section className="bg-canvas text-ink">
      <div className="page grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-24">
        <div className="lg:sticky lg:top-28">
          <h1 className="heading-display max-w-[12em] text-ink">Tell us about the work.</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-ink/70">
            Describe the requirement and the area it belongs to. The inquiry is sent by email. It is not a contract, a quote, or a start date.
          </p>
          <div className="mt-10 flex gap-3 border-t border-white/10 pt-8">
            <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                d="M3.5 6.5h17v11h-17z"
              />
              <path fill="none" stroke="currentColor" strokeWidth="1.6" d="m4 7 8 6 8-6" />
            </svg>
            <div>
              <p className="text-sm text-ink/70">Drop us a line.</p>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-1 inline-flex min-h-11 items-center text-lg font-medium text-accent underline decoration-transparent underline-offset-4 hover:decoration-accent"
              >
                {site.contactEmail}
              </a>
            </div>
          </div>
          <p className="mt-8 max-w-md text-sm leading-6 text-ink/50">
            A collaboration uses the{" "}
            <Link href="/partners" className="text-ink/80 underline decoration-white/30 underline-offset-4 hover:decoration-ink">
              partnership form
            </Link>
            .
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-night p-6 md:p-8">
          <LeadForm defaultType="other" tone="night" />
        </div>
      </div>
    </section>
  );
}
