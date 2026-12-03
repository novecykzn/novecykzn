import { createClient } from "@/lib/supabase/server";
import { getPostLoginDestination } from "@/lib/auth/destination";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const SUPABASE_UNREACHABLE =
  "Cannot reach Supabase Auth. Check that NEXT_PUBLIC_SUPABASE_URL points to a live project in Vercel, then redeploy.";

function isUnreachableAuthError(message: string) {
  return /fetch failed|Failed to fetch|ENOTFOUND|getaddrinfo|ECONNREFUSED|ECONNRESET|UND_ERR|network/i.test(
    message,
  );
}

function mapAuthErrorMessage(message: string) {
  if (isUnreachableAuthError(message)) return SUPABASE_UNREACHABLE;
  return message;
}

export async function signInWithEmailCredentials(
  email: string,
  password: string,
  nextPath?: string,
): Promise<{ error: string } | { destination: string }> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase is not configured on this deployment." };
  }

  const supabase = await createClient();

  let authResult: Awaited<ReturnType<typeof supabase.auth.signInWithPassword>>;
  try {
    authResult = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Sign-in failed.";
    return { error: mapAuthErrorMessage(msg) };
  }

  const { data, error } = authResult;

  if (error) {
    return { error: mapAuthErrorMessage(error.message) };
  }

  const destination = await getPostLoginDestination(data.user.id, nextPath);
  return { destination };
}

export async function requestPasswordResetEmail(
  email: string,
): Promise<{ ok: true } | { error: string }> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase is not configured on this deployment." };
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || "https://www.novecykzn.com";

  const supabase = await createClient();

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${siteUrl}/auth/callback`,
    });
    if (error) return { error: mapAuthErrorMessage(error.message) };
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Could not send reset email.";
    return { error: mapAuthErrorMessage(msg) };
  }
}
