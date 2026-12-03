import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ShippingAddressNotice } from "@/components/shipping-address-notice";
import { requireProvider } from "@/lib/auth/session";
import { getProviderOrderDetails } from "@/lib/orders/provider-details";
import { getOrderContactEmail } from "@/lib/payments/methods";

function formatZar(cents: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  }).format(cents / 100);
}

export default async function CheckoutOnAccountPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;
  if (!orderId) redirect("/portal/cart");

  const { user } = await requireProvider();
  const supabase = await createClient();
  const { data: order } = await supabase
    .from("orders")
    .select("id, total_cents, payment_method, payment_status, status, provider_id")
    .eq("id", orderId)
    .eq("provider_id", user.id)
    .single();

  if (!order || order.payment_method !== "on_account") notFound();

  const contactEmail = getOrderContactEmail();
  const provider = await getProviderOrderDetails(supabase, user.id, user.email);
  const addressLine = provider
    ? [provider.address, provider.city, provider.province].filter((p) => p && p !== "—").join(", ")
    : null;

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-[color:var(--color-border)] bg-novecy-white p-5 shadow-sm sm:p-6">
      <p className="app-eyebrow">On account</p>
      <h1 className="app-title">Order submitted</h1>
      <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-text-muted)]">
        Your order for{" "}
        <strong className="text-novecy-navy">{formatZar(order.total_cents ?? 0)}</strong> has been
        placed on your approved account. Our team will process it according to your agreement
        with Novecy CP KZN.
      </p>
      <p className="mt-3 font-mono text-xs text-novecy-grey">Reference: {String(order.id)}</p>

      <div className="mt-6 rounded-xl border border-[color:var(--color-border)] bg-white/80 px-4 py-4">
        <ShippingAddressNotice contactEmail={contactEmail} addressLine={addressLine} />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
        <Link
          href="/portal/orders"
          className="inline-flex w-full items-center justify-center app-btn sm:w-auto"
        >
          View orders
        </Link>
        <Link href="/portal" className="app-link text-sm">
          Dashboard
        </Link>
      </div>
    </div>
  );
}
