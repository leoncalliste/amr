"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckField, TextArea, TextField } from "@/components/ui/fields";
import { Alert } from "@/components/ui/feedback";
import { submitLead, type LeadFormState } from "@/features/leads/actions";
import { useFormFocus } from "@/components/ui/use-form-focus";

const initial: LeadFormState = { status: "idle" };

export function ExpertApplicationForm() {
  const [state, action, pending] = useActionState(submitLead, initial);
  const ref = useFormFocus(state);
  const [draft, setDraft] = useState({
    name: "",
    email: "",
    organization: "",
    capabilities: "",
    message: "",
    details: "",
    consent: false,
  });

  return (
    <form ref={ref} action={action} className="grid max-w-2xl gap-6" noValidate>
      <input type="hidden" name="inquiryType" value="expert" />
      {state.status === "received" ? <Alert tone="success">{state.message}</Alert> : null}
      {state.status === "error" || state.status === "invalid" ? <Alert tone="danger">{state.message}</Alert> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          required
          value={draft.name}
          onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          error={state.fieldErrors?.name}
        />
        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={draft.email}
          onChange={(event) => setDraft({ ...draft, email: event.target.value })}
          error={state.fieldErrors?.email}
        />
        <div className="sm:col-span-2">
          <TextField
            label="Organization (optional)"
            name="organization"
            autoComplete="organization"
            value={draft.organization}
            onChange={(event) => setDraft({ ...draft, organization: event.target.value })}
            error={state.fieldErrors?.organization}
          />
        </div>
      </div>

      <TextArea
        label="Areas of expertise"
        name="capabilities"
        required
        placeholder="For example, software engineering, AI model evaluation, mathematics, research, or finance"
        value={draft.capabilities}
        onChange={(event) => setDraft({ ...draft, capabilities: event.target.value })}
        error={state.fieldErrors?.capabilities}
      />
      <TextArea
        label="Types of work or projects of interest"
        name="message"
        required
        placeholder="For example, data annotation, coding assessments, technical writing, or model evaluation"
        value={draft.message}
        onChange={(event) => setDraft({ ...draft, message: event.target.value })}
        error={state.fieldErrors?.message}
      />
      <TextArea
        label="Relevant experience, tools, or skills (optional)"
        name="details"
        placeholder="For example, Python, academic research, or quality review of written work"
        value={draft.details}
        onChange={(event) => setDraft({ ...draft, details: event.target.value })}
        error={state.fieldErrors?.details}
      />

      <CheckField
        label="I agree to be contacted about this application."
        name="consent"
        checked={draft.consent}
        onChange={(event) => setDraft({ ...draft, consent: event.target.checked })}
        error={state.fieldErrors?.consent}
      />
      <p className="text-sm leading-6 text-muted">
        The application is sent by email. No account is created. Read the{" "}
        <Link href="/privacy" className="text-ink underline decoration-line underline-offset-4">
          privacy page
        </Link>{" "}
        for how it is handled.
      </p>
      <div className="trap" aria-hidden="true">
        <label htmlFor="companyWebsite">Website</label>
        <input id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </div>
      <Button type="submit" variant="accent" className="w-full rounded-full px-8 sm:w-fit" disabled={pending} aria-busy={pending}>
        {pending ? "Sending" : "Submit application"}
      </Button>
    </form>
  );
}
