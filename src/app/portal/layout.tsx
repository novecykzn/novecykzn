import { PortalNav } from "@/components/portal/portal-nav";
import { requireProvider } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireProvider();
  const profileLabel = profile.company_name ?? profile.full_name ?? "Professional account";

  return (
    <div className="app-shell">
      <PortalNav profileLabel={profileLabel} />
      <div className="app-shell__main">{children}</div>
    </div>
  );
}
