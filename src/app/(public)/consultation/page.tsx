import Link from "next/link";
import { redirect } from "next/navigation";
import { InquiryLayout, PageHero } from "@/components/marketing/sections";
import { pageMetadata } from "@/config/seo";
import { LeadForm } from "@/features/leads/lead-form";
import { interestFromQuery } from "@/services/leads";

export const metadata = pageMetadata(
  "Request a consultation",
  "Describe a data, evaluation, or application engagement. The inquiry is sent by email.",
  "/consultation",
);

const questions = [
  {
    question: "Does a consultation start the project?",
    answer: "No. Discovery, a recommendation, and an estimate are later records. This form sends the request by email.",
  },
  {
    question: "Which area should I pick?",
    answer: "Choose the closest division, an integrated engagement, or Other. A partnership proposal uses the partnership form. The choice labels the email. It does not start the work.",
  },
  {
    question: "What is sent?",
    answer: "Name, business email, company, optional title, industry, area of interest, project description, and any timeline, scope, or notes, plus consent to be contacted. The message is emailed. This site does not keep an account or an inquiry database. The privacy page describes handling. Counsel has not issued a privacy policy.",
  },
  {
    question: "Will a contributor be assigned from this form?",
    answer: "No. Contributor assignment follows qualification and a project. Registration does not guarantee work.",
  },
] as const;

export default async function ConsultationPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const params = await searchParams;
  const inquiryType = interestFromQuery(params.type);
  if (inquiryType === "partnerships") redirect("/partners");
  if (inquiryType === "expert") redirect("/contributors/join");
  return (
    <>
      <PageHero
        eyebrow="Consultation"
        title="Request a consultation."
        lede="Describe the outcome you want and the division it belongs to. We reply by email."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Consultation" },
        ]}
      />
      <InquiryLayout
        title="What this request is"
        intro={
          <>
            The area you choose routes the inquiry. A collaboration uses the{" "}
            <Link href="/partners" className="text-ink underline decoration-line underline-offset-4">
              partnership form
            </Link>
            .
          </>
        }
        notes={questions}
      >
        <LeadForm key={inquiryType} defaultType={inquiryType} />
      </InquiryLayout>
    </>
  );
}
