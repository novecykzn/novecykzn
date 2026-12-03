import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { ApplicationActions } from "./actions-panel";

export default async function AdminApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: app } = await supabase.from("applications").select("*").eq("id", id).single();

  if (!app) notFound();

  const admin = createAdminClient();
  let onAccountApproved = false;
  if (app.applicant_user_id) {
    const { data: providerProfile } = await admin
      .from("profiles")
      .select("on_account_approved")
      .eq("id", app.applicant_user_id)
      .maybeSingle();
    onAccountApproved = Boolean(providerProfile?.on_account_approved);
  }
  const { data: docs } = await admin
    .from("application_documents")
    .select("*")
    .eq("application_id", id);

  const docLinks = await Promise.all(
    (docs ?? []).map(async (d) => {
      const path = d.file_url as string;
      const { data: signed } = await admin.storage
        .from("application-documents")
        .createSignedUrl(path, 3600);
      return { ...d, signedUrl: signed?.signedUrl ?? null };
    }),
  );

  return (
    <div>
      <Link href="/admin" className="app-link text-sm">
        ← Back to list
      </Link>
      <h1 className="app-title mt-4 sm:mt-6">{app.full_name}</h1>
      <p className="text-sm text-[color:var(--color-text-muted)]">{app.company_name}</p>

      <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
        <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm">
          <dt className="text-novecy-grey">Email</dt>
          <dd className="mt-1 font-medium text-novecy-navy">{app.email}</dd>
        </div>
        <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm">
          <dt className="text-novecy-grey">Phone</dt>
          <dd className="mt-1 font-medium text-novecy-navy">{app.phone}</dd>
        </div>
        <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm">
          <dt className="text-novecy-grey">Role</dt>
          <dd className="mt-1 font-medium text-novecy-navy">{app.role}</dd>
        </div>
        <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm">
          <dt className="text-novecy-grey">Registration #</dt>
          <dd className="mt-1 font-medium text-novecy-navy">{app.registration_number}</dd>
        </div>
        <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm sm:col-span-2">
          <dt className="text-novecy-grey">Address</dt>
          <dd className="mt-1 font-medium text-novecy-navy">
            {app.address}, {app.city}, {app.province}
          </dd>
        </div>
        {app.notes ? (
          <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm sm:col-span-2">
            <dt className="text-novecy-grey">Applicant notes</dt>
            <dd className="mt-1 whitespace-pre-wrap text-[color:var(--color-text-muted)]">{app.notes}</dd>
          </div>
        ) : null}
        {app.internal_notes ? (
          <div className="rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm sm:col-span-2">
            <dt className="text-novecy-grey">Internal notes</dt>
            <dd className="mt-1 whitespace-pre-wrap text-[color:var(--color-text-muted)]">{app.internal_notes}</dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-8 rounded-xl border border-[color:var(--color-border)] bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-novecy-blue">Documents</h2>
        <ul className="mt-2 space-y-2">
          {docLinks.map((d) => (
            <li key={d.id}>
              {d.signedUrl ? (
                <a
                  href={d.signedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="app-link text-sm"
                >
                  {d.file_name}
                </a>
              ) : (
                <span className="text-sm text-[color:var(--color-text-muted)]">{d.file_name} (unavailable)</span>
              )}
            </li>
          ))}
        </ul>
        {docLinks.length === 0 ? (
          <p className="text-sm text-novecy-grey">No files uploaded.</p>
        ) : null}
      </div>

      <ApplicationActions
        applicationId={app.id}
        currentStatus={app.status}
        applicantUserId={app.applicant_user_id as string | null}
        onAccountApproved={onAccountApproved}
      />
    </div>
  );
}
