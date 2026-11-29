import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_TTL_MS = 5 * 60 * 1000;

function sign(slug: string, expires: number) {
  const secret = process.env.DOWNLOAD_TOKEN_SECRET;
  if (!secret) {
    throw new Error("DOWNLOAD_TOKEN_SECRET is not configured");
  }
  return createHmac("sha256", secret).update(`${slug}.${expires}`).digest("base64url");
}

export function createDownloadToken(slug: string) {
  const expires = Date.now() + TOKEN_TTL_MS;
  return {
    expires,
    signature: sign(slug, expires),
  };
}

export function verifyDownloadToken(
  slug: string,
  expiresRaw: string | null,
  signature: string | null,
) {
  if (!expiresRaw || !signature) return false;

  const expires = Number(expiresRaw);
  const now = Date.now();
  if (!Number.isInteger(expires) || expires <= now || expires > now + TOKEN_TTL_MS) {
    return false;
  }

  const expected = Buffer.from(sign(slug, expires), "utf8");
  const received = Buffer.from(signature, "utf8");
  if (expected.length !== received.length) return false;

  return timingSafeEqual(expected, received);
}
