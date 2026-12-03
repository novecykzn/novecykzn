import Link from "next/link";

export default function CheckoutReturnPage() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-[color:var(--color-border)] bg-white p-5 shadow-sm sm:p-6">
      <h1 className="app-title">Payment redirect</h1>
      <p className="mt-4 text-sm leading-relaxed text-[color:var(--color-text-muted)]">
        If you completed payment at your bank or card gateway, confirmation is sent when we
        receive their server notification — not from this page alone. Please check your email
        or order history in a few minutes.
      </p>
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
