import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireProvider } from "@/lib/auth/session";
import { Card } from "@/components/ui/card";

export default async function PortalDashboardPage() {
  await requireProvider();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { count } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("provider_id", user!.id)
    .neq("status", "draft");

  return (
    <div>
      <p className="app-eyebrow">Novecy CP KZN</p>
      <h1 className="app-title">Dashboard</h1>
      <p className="app-lede">
        Approved professional ordering only. Build an order from the catalogue and submit
        for secure payment in ZAR.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Card className="rounded-2xl border-[color:var(--color-border)] bg-white p-5 sm:p-6">
          <p className="text-sm font-medium text-novecy-grey">Submitted orders</p>
          <p className="mt-2 text-3xl font-semibold text-novecy-navy">{count ?? 0}</p>
          <Link href="/portal/orders" className="app-link mt-4 inline-block text-sm">
            View history →
          </Link>
        </Card>
        <Card className="rounded-2xl border-[color:var(--color-border)] bg-novecy-white p-5 sm:p-6">
          <p className="text-sm font-medium text-novecy-grey">Quick action</p>
          <Link
            href="/portal/products"
            className="mt-4 inline-flex w-full items-center justify-center app-btn sm:w-auto"
          >
            Browse catalogue
          </Link>
        </Card>
      </div>
    </div>
  );
}
