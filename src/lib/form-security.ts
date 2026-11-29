export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type FormErrors<T extends string> = Partial<Record<T | "form", string>>;

type Web3FormsPayload = {
  success?: boolean;
  message?: string;
  error?: string;
  body?: {
    message?: string;
  };
};

const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeSingleLine(value: string, maxLength = 200) {
  return value
    .normalize("NFKC")
    .replace(CONTROL_CHARACTERS, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value: string, maxLength = 2000) {
  return value
    .normalize("NFKC")
    .replace(CONTROL_CHARACTERS, "")
    .replace(/[<>]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeEmail(value: string) {
  return sanitizeSingleLine(value, 254).toLowerCase();
}

export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(sanitizeEmail(value));
}

export function normalizeOptionalUrl(value: string, maxLength = 500) {
  const cleaned = sanitizeSingleLine(value, maxLength);

  if (!cleaned) {
    return "";
  }

  try {
    const candidate = /^[a-z][a-z\d+.-]*:/i.test(cleaned) ? cleaned : `https://${cleaned}`;
    const parsed = new URL(candidate);

    if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname.includes(".")) {
      return "";
    }

    return parsed.toString().slice(0, maxLength);
  } catch {
    return "";
  }
}

export function isSuspiciousSubmission({
  botcheck,
  website,
  startedAt,
  minTimeMs = 400,
}: {
  botcheck: boolean;
  website: string;
  startedAt: number | null;
  minTimeMs?: number;
}) {
  if (botcheck || website.trim()) {
    return true;
  }

  return startedAt !== null && Date.now() - startedAt < minTimeMs;
}

export function isWeb3FormsSuccess(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  return (payload as Web3FormsPayload).success === true;
}

export function getWeb3FormsErrorMessage(response: Response, payload?: unknown) {
  const data = payload && typeof payload === "object" ? (payload as Web3FormsPayload) : null;
  const providerMessage = sanitizeSingleLine(
    data?.body?.message ?? data?.message ?? "",
    160,
  );

  if (response.status === 429) {
    return "Too many requests right now. Please wait a moment and try again.";
  }

  if (response.status >= 500) {
    return "The form service is temporarily unavailable. Please try again shortly.";
  }

  if (response.status === 400 && providerMessage) {
    return `We could not send that. ${providerMessage}`;
  }

  return "Something went wrong while sending. Please check your details and try again.";
}
