"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { REGION_OPTIONS, ROLE_OPTIONS, containsOption } from "@/lib/form-options";
import {
  WEB3FORMS_ENDPOINT,
  getWeb3FormsErrorMessage,
  isSuspiciousSubmission,
  isWeb3FormsSuccess,
  isValidEmail,
  sanitizeEmail,
  sanitizeSingleLine,
  type FormErrors,
} from "@/lib/form-security";
import { siteConfig } from "@/lib/site";

type ResourceField = "name" | "email" | "role" | "region";
type ResourceValues = Record<ResourceField, string>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_VALUES: ResourceValues = {
  name: "",
  email: "",
  role: "",
  region: "",
};

const DOWNLOAD_STORAGE_PREFIX = "rbm-resource-download:";

type StoredDownload = {
  url: string;
  expiresAt: string;
};

function getDownloadStorageKey(slug: string) {
  return `${DOWNLOAD_STORAGE_PREFIX}${slug}`;
}

function isStoredDownload(value: unknown): value is StoredDownload {
  return (
    typeof value === "object" &&
    value !== null &&
    "url" in value &&
    typeof value.url === "string" &&
    value.url.startsWith("/api/resource-download?") &&
    "expiresAt" in value &&
    typeof value.expiresAt === "string" &&
    !Number.isNaN(Date.parse(value.expiresAt))
  );
}

function readStoredDownload(slug: string) {
  try {
    const key = getDownloadStorageKey(slug);
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isStoredDownload(parsed) || Date.parse(parsed.expiresAt) <= Date.now()) {
      window.localStorage.removeItem(key);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function storeDownload(slug: string, download: StoredDownload) {
  try {
    window.localStorage.setItem(getDownloadStorageKey(slug), JSON.stringify(download));
  } catch {
    return;
  }
}

export function ResourceForm({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [values, setValues] = React.useState<ResourceValues>(EMPTY_VALUES);
  const [errors, setErrors] = React.useState<FormErrors<ResourceField>>({});
  const [message, setMessage] = React.useState("");
  const [downloadLink, setDownloadLink] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<SubmitStatus>("idle");
  const botcheckRef = React.useRef<HTMLInputElement>(null);
  const websiteRef = React.useRef<HTMLInputElement>(null);
  const startedAtRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  React.useEffect(() => {
    const stored = readStoredDownload(slug);
    if (!stored) return;

    const timeout = window.setTimeout(() => {
      setDownloadLink(stored.url);
      setStatus("success");
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [slug]);

  const setField = (field: ResourceField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
    setMessage("");

    if (status === "error") {
      setStatus("idle");
    }
  };

  const validate = (candidate: ResourceValues): FormErrors<ResourceField> => {
    const nextErrors: FormErrors<ResourceField> = {};

    if (!sanitizeSingleLine(candidate.name, 120)) {
      nextErrors.name = "Enter your name.";
    }

    if (!isValidEmail(candidate.email)) {
      nextErrors.email = "Enter a valid work email address.";
    }

    if (!containsOption(ROLE_OPTIONS, candidate.role)) {
      nextErrors.role = "Choose your role.";
    }

    if (candidate.region && !containsOption(REGION_OPTIONS, candidate.region)) {
      nextErrors.region = "Choose a valid region.";
    }

    return nextErrors;
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    const sanitized: ResourceValues = {
      name: sanitizeSingleLine(values.name, 120),
      email: sanitizeEmail(values.email),
      role: sanitizeSingleLine(values.role, 60),
      region: sanitizeSingleLine(values.region, 60),
    };
    const nextErrors = validate(sanitized);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Please fix the highlighted fields and try again.");
      const firstInvalidField = Object.keys(nextErrors)[0] as ResourceField;
      document.getElementById(`${slug}-${firstInvalidField}`)?.focus();
      return;
    }

    if (!siteConfig.web3FormsAccessKey) {
      setStatus("error");
      setMessage("Form endpoint is not configured yet. Add your Web3Forms access key to continue.");
      return;
    }

    if (
      isSuspiciousSubmission({
        botcheck: botcheckRef.current?.checked ?? false,
        website: websiteRef.current?.value ?? "",
        startedAt: startedAtRef.current,
      })
    ) {
      setStatus("error");
      setMessage("Please review the form and try again.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    setDownloadLink(null);

    const payload = {
      access_key: siteConfig.web3FormsAccessKey,
      subject: `New resource request: ${sanitizeSingleLine(title, 160)}`,
      from_name: sanitized.name,
      replyto: sanitized.email,
      name: sanitized.name,
      email: sanitized.email,
      role: sanitized.role,
      region: sanitized.region,
      sourcePage: window.location.pathname,
      leadMagnet: slug,
      botcheck: "",
      website: "",
    };

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data: unknown = await response.json().catch(() => null);

      if (!response.ok || !isWeb3FormsSuccess(data)) {
        setStatus("error");
        setMessage(getWeb3FormsErrorMessage(response, data));
        return;
      }

      const tokenResponse = await fetch("/api/resource-token", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slug }),
      });
      const tokenData: unknown = await tokenResponse.json().catch(() => null);

      if (
        !tokenResponse.ok ||
        !tokenData ||
        typeof tokenData !== "object" ||
        !("url" in tokenData) ||
        typeof tokenData.url !== "string" ||
        !("expiresAt" in tokenData) ||
        typeof tokenData.expiresAt !== "string" ||
        Number.isNaN(Date.parse(tokenData.expiresAt))
      ) {
        setStatus("error");
        setMessage("We could not create the download link. Please try again.");
        return;
      }

      storeDownload(slug, {
        url: tokenData.url,
        expiresAt: tokenData.expiresAt,
      });
      setDownloadLink(tokenData.url);
      setValues(EMPTY_VALUES);
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("We could not complete the request. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-success/30 bg-success/5 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          <div>
            <h3 className="text-base font-semibold text-text-primary">Your resource is ready.</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              The request was delivered to {siteConfig.email}. You can download the checklist now.
            </p>
            <p className="mt-1 text-xs text-text-muted">This link works for 5 minutes.</p>
            {downloadLink ? (
              <a
                href={downloadLink}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-semibold text-text-primary hover:bg-surface-subtle sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download checklist
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {message ? (
        <div
          className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{message}</p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${slug}-name`}>Name</Label>
          <Input
            id={`${slug}-name`}
            name="name"
            placeholder="Your name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${slug}-name-error` : undefined}
            className={errors.name ? "border-destructive focus:border-destructive" : undefined}
            disabled={status === "submitting"}
            required
          />
          {errors.name ? (
            <p id={`${slug}-name-error`} className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor={`${slug}-email`}>Work email</Label>
          <Input
            id={`${slug}-email`}
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${slug}-email-error` : undefined}
            className={errors.email ? "border-destructive focus:border-destructive" : undefined}
            disabled={status === "submitting"}
            required
          />
          {errors.email ? (
            <p id={`${slug}-email-error`} className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor={`${slug}-role`}>Role</Label>
        <Select
          id={`${slug}-role`}
          name="role"
          value={values.role}
          onValueChange={(value) => setField("role", value)}
          options={ROLE_OPTIONS}
          placeholder="Select your role"
          invalid={Boolean(errors.role)}
          describedBy={errors.role ? `${slug}-role-error` : undefined}
          disabled={status === "submitting"}
        />
        {errors.role ? (
          <p id={`${slug}-role-error`} className="mt-1.5 text-xs text-destructive">
            {errors.role}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor={`${slug}-region`}>Where are you based? (optional)</Label>
        <Select
          id={`${slug}-region`}
          name="region"
          value={values.region}
          onValueChange={(value) => setField("region", value)}
          options={REGION_OPTIONS}
          placeholder="Select your region"
          invalid={Boolean(errors.region)}
          describedBy={errors.region ? `${slug}-region-error` : undefined}
          disabled={status === "submitting"}
        />
        {errors.region ? (
          <p id={`${slug}-region-error`} className="mt-1.5 text-xs text-destructive">
            {errors.region}
          </p>
        ) : null}
      </div>

      <input
        ref={botcheckRef}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <input
        ref={websiteRef}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Get the checklist"
        )}
      </Button>
      <p className="text-xs leading-relaxed text-text-muted">
        No account is created. The request is delivered directly to our inbox.
      </p>
    </form>
  );
}
