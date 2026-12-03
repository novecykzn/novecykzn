import { createClient } from "@/lib/supabase/server";
import { requireProvider } from "@/lib/auth/session";

export default async function ProfilePage() {
  const { user } = await requireProvider();
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div>
      <p className="app-eyebrow">Novecy CP KZN</p>
      <h1 className="app-title">Profile</h1>
      <p className="app-lede">Practice details linked to your approved account.</p>
      <dl className="mt-6 grid gap-4 rounded-2xl border border-[color:var(--color-border)] bg-white p-4 text-sm shadow-sm sm:mt-8 sm:max-w-md sm:p-6">
        <div>
          <dt className="text-novecy-grey">Full name</dt>
          <dd className="font-medium text-novecy-navy">{profile?.full_name ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Organisation</dt>
          <dd className="font-medium text-novecy-navy">{profile?.company_name ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Email</dt>
          <dd className="font-medium text-novecy-navy">{profile?.email ?? user.email}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Phone</dt>
          <dd className="font-medium text-novecy-navy">{profile?.phone ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Practice role</dt>
          <dd className="font-medium capitalize text-novecy-navy">
            {profile?.practice_role ?? profile?.role ?? "—"}
          </dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Registration number</dt>
          <dd className="font-medium text-novecy-navy">{profile?.registration_number ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-novecy-grey">Address</dt>
          <dd className="font-medium text-novecy-navy">
            {[profile?.address, profile?.city, profile?.province].filter(Boolean).join(", ") || "—"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
