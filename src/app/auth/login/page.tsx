import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";
import { LoginPageClient } from "./login-page-client";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; signedOut?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="min-h-dvh bg-[color:var(--novecy-white)]">
      <div className="ci-container flex max-w-[28rem] flex-col justify-center py-[var(--space-8)]">
        <div className="mb-[var(--space-6)] flex justify-center">
          <BrandWordmark showTagline={false} />
        </div>
        <div className="border border-[color:var(--color-border)] bg-white p-6 sm:p-8">
          <p className="ci-eyebrow">Professional access</p>
          <h1 className="ci-h2">Professional login</h1>
          <p className="ci-lede mt-2">
            Approved healthcare professionals only. Public visitors cannot place orders.
          </p>
          <LoginPageClient nextPath={sp.next} error={sp.error} signedOut={sp.signedOut} />
        </div>
        <p className="mt-[var(--space-6)] text-center text-sm text-[color:var(--color-text-muted)]">
          Need access?{" "}
          <Link href="/apply" className="text-[color:var(--novecy-navy)] underline-offset-[0.18em] hover:underline">
            Apply here
          </Link>
        </p>
      </div>
    </div>
  );
}
