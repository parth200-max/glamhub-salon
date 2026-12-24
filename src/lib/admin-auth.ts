import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "glamhub_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

export interface AdminAuthConfig {
  isProductionAuthConfigured: boolean;
  mode: "production" | "demo";
}

export interface AdminSessionPayload {
  role: "salon_admin";
  mode: "production" | "demo";
  exp: number;
}

export function getAdminAuthConfig(): AdminAuthConfig {
  const hasPassword = Boolean(process.env.ADMIN_DASHBOARD_PASSWORD?.trim());
  const hasSecret = Boolean(process.env.ADMIN_SESSION_SECRET?.trim());
  const isProductionAuthConfigured = hasPassword && hasSecret;

  return {
    isProductionAuthConfigured,
    mode: isProductionAuthConfigured ? "production" : "demo",
  };
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    "glamhub-local-demo-signing-key-not-for-production"
  );
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = process.env.ADMIN_DASHBOARD_PASSWORD?.trim();
  if (!configured) return false;

  const a = Buffer.from(candidate);
  const b = Buffer.from(configured);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function signAdminSession(mode: "production" | "demo"): string {
  const payload: AdminSessionPayload = {
    role: "salon_admin",
    mode,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifyAdminSessionToken(
  token: string | undefined
): AdminSessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, providedSig] = token.split(".");
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const sigA = Buffer.from(providedSig);
  const sigB = Buffer.from(expectedSig);
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;
    if (parsed.role !== "salon_admin" || Date.now() > parsed.exp) {
      return null;
    }
    const config = getAdminAuthConfig();
    if (config.isProductionAuthConfigured && parsed.mode !== "production") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getServerAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}
