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
    <div className="ci-auth">
      <div className="ci-auth__shell">
        <div className="ci-auth__mark">
          <BrandWordmark priority />
        </div>
        <div className="ci-auth__card">
          <p className="ci-eyebrow ci-eyebrow--accent">Professional access</p>
          <h1 className="ci-h2">Professional login</h1>
          <p className="ci-auth__lede">
            Approved healthcare professionals only. Public visitors cannot place orders.
          </p>
          <LoginPageClient nextPath={sp.next} error={sp.error} signedOut={sp.signedOut} />
        </div>
        <p className="ci-auth__footer">
          Need access?{" "}
          <Link href="/apply">Apply here</Link>
        </p>
      </div>
    </div>
  );
}
