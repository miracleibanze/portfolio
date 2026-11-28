import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const adminCookieName = "portfolio_admin";
const sessionDurationSeconds = 60 * 60 * 8;

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set to at least 32 characters.");
  }
  return secret;
}

function sign(expiresAt: string) {
  return createHmac("sha256", sessionSecret()).update(expiresAt).digest("hex");
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD) &&
    Boolean(process.env.ADMIN_SESSION_SECRET) &&
    (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32;
}

export function verifyAdminPassword(candidate: string) {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword) return false;
  const candidateBuffer = Buffer.from(candidate);
  const passwordBuffer = Buffer.from(configuredPassword);
  return (
    candidateBuffer.length === passwordBuffer.length &&
    timingSafeEqual(candidateBuffer, passwordBuffer)
  );
}

export function createAdminSession() {
  const expiresAt = String(Math.floor(Date.now() / 1000) + sessionDurationSeconds);
  return {
    value: `${expiresAt}.${sign(expiresAt)}`,
    maxAge: sessionDurationSeconds,
  };
}

export async function hasAdminSession() {
  if (!isAdminConfigured()) return false;
  const token = (await cookies()).get(adminCookieName)?.value;
  if (!token) return false;

  const [expiresAt, signature, extra] = token.split(".");
  if (!expiresAt || !signature || extra || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(sign(expiresAt), "hex");
  const actual = Buffer.from(signature, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
