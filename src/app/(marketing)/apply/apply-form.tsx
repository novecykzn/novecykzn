"use client";

import { useActionState } from "react";
import { submitApplication, type SubmitApplicationState } from "./actions";

const roles = [
  { value: "doctor", label: "Doctor" },
  { value: "pharmacist", label: "Pharmacist" },
  { value: "clinic", label: "Clinic" },
  { value: "pharmacy", label: "Pharmacy" },
  { value: "other", label: "Other" },
];

const provinces = [
  "Eastern Cape",
  "Free State",
  "Gauteng",
  "KwaZulu-Natal",
  "Limpopo",
  "Mpumalanga",
  "Northern Cape",
  "North West",
  "Western Cape",
];

const initial: SubmitApplicationState = {};

const fieldClass =
  "mt-1 w-full rounded-[var(--radius-sm)] border border-[color:var(--color-border)] bg-white px-3 py-2 text-sm outline-none transition focus:border-[color:var(--novecy-blue)] focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--novecy-blue)_25%,transparent)]";

export function ApplyForm() {
  const [state, formAction, pending] = useActionState(submitApplication, initial);

  if (state.ok) {
    return (
      <div className="border border-[color:var(--color-border)] bg-[color:var(--novecy-white)] px-6 py-8">
        <h2 className="ci-h3">Application received</h2>
        <p className="ci-lede mt-2">
          Thank you. Our compliance team will review your details. A confirmation has been sent to
          your email address if mail delivery is configured.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      encType="multipart/form-data"
      className="space-y-6 border border-[color:var(--color-border)] bg-white p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" name="full_name" required error={state.fieldErrors?.full_name} />
        <Field
          label="Practice / pharmacy / company name"
          name="company_name"
          required
          error={state.fieldErrors?.company_name}
        />
      </div>

      <div>
        <label className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
          Your role
        </label>
        <select name="role" required className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
        {state.fieldErrors?.role ? (
          <p className="mt-1 text-xs text-red-700">{state.fieldErrors.role}</p>
        ) : null}
      </div>

      <Field
        label="HPCSA / SAPC / practice registration number"
        name="registration_number"
        required
        error={state.fieldErrors?.registration_number}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Work email" name="email" type="email" required error={state.fieldErrors?.email} />
        <Field label="Phone" name="phone" type="tel" required error={state.fieldErrors?.phone} />
      </div>

      <Field label="Street address" name="address" required error={state.fieldErrors?.address} />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="City" name="city" required error={state.fieldErrors?.city} />
        <div>
          <label className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
            Province
          </label>
          <select name="province" required className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {provinces.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {state.fieldErrors?.province ? (
            <p className="mt-1 text-xs text-red-700">{state.fieldErrors.province}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
          Supporting documents (PDF, images)
        </label>
        <input
          type="file"
          name="documents"
          multiple
          accept=".pdf,image/*"
          className="mt-1 w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[color:var(--novecy-navy)] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
        />
        <p className="mt-1 text-[length:var(--small)] text-[color:var(--color-text-muted)]">
          Registration certificates, practice letter, etc.
        </p>
      </div>

      <div>
        <label className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
          Notes / message
        </label>
        <textarea
          name="notes"
          rows={4}
          className={fieldClass}
          placeholder="Optional context for reviewers…"
        />
      </div>

      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span className="text-[color:var(--color-text-muted)]">
          I confirm that I am authorised to apply for professional ordering access on behalf of the
          practice or pharmacy named above.
        </span>
      </label>
      {state.fieldErrors?.consent ? (
        <p className="text-xs text-red-700">{state.fieldErrors.consent}</p>
      ) : null}

      {state.error ? (
        <p className="rounded-[var(--radius-sm)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {state.error}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="ci-btn ci-btn--primary disabled:opacity-60">
        {pending ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-[length:var(--eyebrow)] font-medium uppercase tracking-[0.12em] text-[color:var(--novecy-blue)]">
        {label}
      </label>
      <input name={name} type={type} required={required} className={fieldClass} />
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
