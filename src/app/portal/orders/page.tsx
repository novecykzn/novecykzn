import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requireProvider } from "@/lib/auth/session";
import { formatPaymentMethod, formatPaymentStatus } from "@/lib/payments/methods";

function formatZar(cents: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  }).format(cents / 100);
}

export default async function OrdersHistoryPage() {
  const { user } = await requireProvider();
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("provider_id", user.id)
    .neq("status", "draft")
    .order("created_at", { ascending: false });

  return (
    <div>
      <p className="app-eyebrow">Novecy CP KZN</p>
      <h1 className="app-title">Order history</h1>
      <p className="app-lede">Statuses update when payment and fulfilment events occur.</p>

      <div className="mt-6 space-y-3 md:hidden">
        {(orders ?? []).map((o) => (
          <article
            key={o.id}
            className="rounded-2xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-xs text-novecy-grey">{String(o.id).slice(0, 8)}…</p>
                <p className="mt-1 text-lg font-semibold text-novecy-navy">{formatZar(o.total_cents ?? 0)}</p>
              </div>
              <span className="shrink-0 app-chip capitalize">
                {o.status}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-[color-mix(in_srgb,var(--novecy-grey)_16%,white)] px-2.5 py-1 text-xs font-medium text-[color:var(--color-text-muted)]">
                {formatPaymentStatus(o.payment_status as string)}
              </span>
              <span className="app-chip">
                {formatPaymentMethod(o.payment_method as string)}
              </span>
            </div>
            <p className="mt-3 text-xs text-novecy-grey">
              {o.created_at ? new Date(o.created_at).toLocaleString() : "—"}
            </p>
          </article>
        ))}
        {(!orders || orders.length === 0) && (
          <p className="rounded-2xl border border-[color:var(--color-border)] bg-white px-4 py-8 text-center text-sm text-novecy-grey">
            No submitted orders.{" "}
            <Link href="/portal/products" className="app-link">
              Start an order
            </Link>
          </p>
        )}
      </div>

      <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-[color:var(--color-border)] bg-white shadow-sm md:block md:mt-8">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[color:var(--color-border)] bg-novecy-white text-xs font-semibold uppercase tracking-wide text-[color:var(--color-text-muted)]">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Order status</th>
              <th className="px-4 py-3">Payment method</th>
              <th className="px-4 py-3">Payment status</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {(orders ?? []).map((o) => (
              <tr key={o.id} className="border-b border-[color:var(--color-border)] last:border-0">
                <td className="px-4 py-3 font-mono text-xs text-novecy-navy">{String(o.id).slice(0, 8)}…</td>
                <td className="px-4 py-3 capitalize">
                  <span className="app-chip">
                    {o.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-[color:var(--color-text-muted)]">
                  {formatPaymentMethod(o.payment_method as string)}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-[color-mix(in_srgb,var(--novecy-grey)_16%,white)] px-2.5 py-1 text-xs font-medium text-[color:var(--color-text-muted)]">
                    {formatPaymentStatus(o.payment_status as string)}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-novecy-navy">{formatZar(o.total_cents ?? 0)}</td>
                <td className="px-4 py-3 text-novecy-grey">
                  {o.created_at ? new Date(o.created_at).toLocaleString() : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!orders || orders.length === 0) && (
          <p className="px-4 py-8 text-center text-sm text-novecy-grey">
            No submitted orders.{" "}
            <Link href="/portal/products" className="app-link">
              Start an order
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
