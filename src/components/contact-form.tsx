"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CURRENCY_OPTIONS,
  ENGAGEMENT_OPTIONS,
  PROJECT_STAGE_OPTIONS,
  REGION_OPTIONS,
  TIMELINE_OPTIONS,
  containsOption,
  getBudgetOptions,
  getServiceOptions,
  getSuggestedCurrency,
} from "@/lib/form-options";
import {
  WEB3FORMS_ENDPOINT,
  getWeb3FormsErrorMessage,
  isSuspiciousSubmission,
  isWeb3FormsSuccess,
  isValidEmail,
  normalizeOptionalUrl,
  sanitizeEmail,
  sanitizeMultiline,
  sanitizeSingleLine,
  type FormErrors,
} from "@/lib/form-security";
import { siteConfig } from "@/lib/site";

type ContactField =
  | "name"
  | "email"
  | "servicePillar"
  | "region"
  | "currency"
  | "budgetRange"
  | "timeline"
  | "projectStage"
  | "engagementType"
  | "currentSiteUrl"
  | "message";

type ContactValues = Record<ContactField, string>;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_VALUES: ContactValues = {
  name: "",
  email: "",
  servicePillar: "",
  region: "",
  currency: "",
  budgetRange: "",
  timeline: "",
  projectStage: "",
  engagementType: "",
  currentSiteUrl: "",
  message: "",
};

export function ContactForm({ services, defaultService }: { services: string[]; defaultService?: string }) {
  const serviceOptions = getServiceOptions(services);
  const initialValues: ContactValues = { ...EMPTY_VALUES, servicePillar: defaultService ?? "" };
  const [values, setValues] = React.useState<ContactValues>(initialValues);
  const budgetOptions = getBudgetOptions(values.currency);
  const [errors, setErrors] = React.useState<FormErrors<ContactField>>({});
  const [formError, setFormError] = React.useState("");
  const [status, setStatus] = React.useState<SubmitStatus>("idle");
  const botcheckRef = React.useRef<HTMLInputElement>(null);
  const websiteRef = React.useRef<HTMLInputElement>(null);
  const startedAtRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const setField = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
    setFormError("");

    if (status === "error") {
      setStatus("idle");
    }
  };

  const setRegion = (value: string) => {
    const suggestedCurrency = getSuggestedCurrency(value) ?? "";

    setValues((current) => ({
      ...current,
      region: value,
      currency: suggestedCurrency,
      budgetRange: current.currency === suggestedCurrency ? current.budgetRange : "",
    }));
    setErrors((current) => ({
      ...current,
      region: undefined,
      currency: undefined,
      budgetRange: undefined,
      form: undefined,
    }));
    setFormError("");

    if (status === "error") {
      setStatus("idle");
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setFormError("");
    setStatus("idle");
    startedAtRef.current = Date.now();
  };

  const validate = (candidate: ContactValues): FormErrors<ContactField> => {
    const nextErrors: FormErrors<ContactField> = {};

    if (!sanitizeSingleLine(candidate.name, 120)) {
      nextErrors.name = "Enter your name.";
    }

    if (!isValidEmail(candidate.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!containsOption(serviceOptions, candidate.servicePillar)) {
      nextErrors.servicePillar = "Choose the closest service area.";
    }

    if (!containsOption(REGION_OPTIONS, candidate.region)) {
      nextErrors.region = "Choose your region.";
    }

    if (candidate.region && !containsOption(CURRENCY_OPTIONS, candidate.currency)) {
      nextErrors.currency = "Choose your region to set a currency.";
    }

    if (
      candidate.region &&
      !containsOption(getBudgetOptions(candidate.currency), candidate.budgetRange)
    ) {
      nextErrors.budgetRange = "Choose a budget range.";
    }

    if (!containsOption(TIMELINE_OPTIONS, candidate.timeline)) {
      nextErrors.timeline = "Choose a timeline.";
    }

    if (!containsOption(PROJECT_STAGE_OPTIONS, candidate.projectStage)) {
      nextErrors.projectStage = "Choose the current project stage.";
    }

    if (!containsOption(ENGAGEMENT_OPTIONS, candidate.engagementType)) {
      nextErrors.engagementType = "Choose how you want to work together.";
    }

    if (candidate.currentSiteUrl && !normalizeOptionalUrl(candidate.currentSiteUrl)) {
      nextErrors.currentSiteUrl = "Use a valid http:// or https:// URL.";
    }

    if (sanitizeMultiline(candidate.message, 2000).length < 10) {
      nextErrors.message = "Add a little more detail so we can give you a useful answer.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    const sanitized: ContactValues = {
      name: sanitizeSingleLine(values.name, 120),
      email: sanitizeEmail(values.email),
      servicePillar: sanitizeSingleLine(values.servicePillar, 120),
      region: sanitizeSingleLine(values.region, 60),
      currency: sanitizeSingleLine(values.currency, 20),
      budgetRange: sanitizeSingleLine(values.budgetRange, 80),
      timeline: sanitizeSingleLine(values.timeline, 60),
      projectStage: sanitizeSingleLine(values.projectStage, 80),
      engagementType: sanitizeSingleLine(values.engagementType, 80),
      currentSiteUrl: normalizeOptionalUrl(values.currentSiteUrl),
      message: sanitizeMultiline(values.message, 2000),
    };
    const nextErrors = validate(sanitized);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFormError("Please fix the highlighted fields and try again.");
      const firstInvalidField = Object.keys(nextErrors)[0] as ContactField;
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    if (!siteConfig.web3FormsAccessKey) {
      setStatus("error");
      setFormError("Form endpoint is not configured yet. Add your Web3Forms access key to continue.");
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
      setFormError("Please review the form and try again.");
      return;
    }

    setStatus("submitting");
    setFormError("");

    const payload = {
      access_key: siteConfig.web3FormsAccessKey,
      subject: "New RBM Digital Solution project inquiry",
      from_name: siteConfig.name,
      replyto: sanitized.email,
      sourcePage: window.location.pathname,
      leadMagnet: "contact-form",
      botcheck: "",
      name: sanitized.name,
      email: sanitized.email,
      servicePillar: sanitized.servicePillar,
      region: sanitized.region,
      currency: sanitized.currency,
      budgetRange: sanitized.budgetRange,
      timeline: sanitized.timeline,
      projectStage: sanitized.projectStage,
      engagementType: sanitized.engagementType,
      currentSiteUrl: sanitized.currentSiteUrl,
      message: sanitized.message,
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
        setFormError(getWeb3FormsErrorMessage(response, data));
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setFormError("We could not reach the form service. Check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-success/30 bg-success/5 p-5 sm:p-6">
        <p className="font-mono text-xs tracking-wide text-success uppercase">Message sent</p>
        <h3 className="mt-2 text-lg font-bold text-text-primary sm:text-xl">Thanks — we have your brief.</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          We reply by email within one business day. If it is urgent, mention that in the message or use the call link.
        </p>
        <Button type="button" variant="outline" className="mt-5 min-h-11" onClick={resetForm}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
      {formError ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {formError}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={errors.name ? "border-destructive focus:border-destructive" : undefined}
            disabled={status === "submitting"}
            required
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="contact-email">Work email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={errors.email ? "border-destructive focus:border-destructive" : undefined}
            disabled={status === "submitting"}
            required
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-servicePillar">Service needed</Label>
        <Select
          id="contact-servicePillar"
          name="servicePillar"
          value={values.servicePillar}
          onValueChange={(value) => setField("servicePillar", value)}
          options={serviceOptions}
          placeholder="Select a service"
          invalid={Boolean(errors.servicePillar)}
          describedBy={errors.servicePillar ? "contact-servicePillar-error" : undefined}
          disabled={status === "submitting"}
        />
        {errors.servicePillar ? (
          <p id="contact-servicePillar-error" className="mt-1.5 text-xs text-destructive">
            {errors.servicePillar}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-region">Where are you based?</Label>
          <Select
            id="contact-region"
            name="region"
            value={values.region}
            onValueChange={setRegion}
            options={REGION_OPTIONS}
            placeholder="Select your region"
            invalid={Boolean(errors.region)}
            describedBy={errors.region ? "contact-region-error" : undefined}
            disabled={status === "submitting"}
          />
          {errors.region ? (
            <p id="contact-region-error" className="mt-1.5 text-xs text-destructive">
              {errors.region}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="contact-currency">Preferred currency</Label>
          <Select
            id="contact-currency"
            name="currency"
            value={values.currency}
            onValueChange={() => undefined}
            options={CURRENCY_OPTIONS}
            placeholder="Select a region first"
            invalid={Boolean(errors.currency)}
            describedBy={
              errors.currency
                ? "contact-currency-error contact-currency-help"
                : "contact-currency-help"
            }
            disabled
          />
          <p id="contact-currency-help" className="mt-1.5 text-xs leading-relaxed text-text-muted">
            Locked to your region and updates automatically.
          </p>
          {errors.currency ? (
            <p id="contact-currency-error" className="mt-1.5 text-xs text-destructive">
              {errors.currency}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-budgetRange">Approximate budget</Label>
        <Select
          id="contact-budgetRange"
          name="budgetRange"
          value={values.budgetRange}
          onValueChange={(value) => setField("budgetRange", value)}
          options={budgetOptions}
          placeholder={values.currency ? "Choose a range" : "Select a region first"}
          invalid={Boolean(errors.budgetRange)}
          describedBy={
            errors.budgetRange ? "contact-budgetRange-error contact-budget-help" : "contact-budget-help"
          }
          disabled={status === "submitting" || !values.currency}
        />
        <p id="contact-budget-help" className="mt-1.5 text-xs leading-relaxed text-text-muted">
          Final quote is scope-based. Ranges are indicative and may exclude GST, domain, hosting, and paid tools unless agreed.
        </p>
        {errors.budgetRange ? (
          <p id="contact-budgetRange-error" className="mt-1.5 text-xs text-destructive">
            {errors.budgetRange}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-timeline">Timeline</Label>
          <Select
            id="contact-timeline"
            name="timeline"
            value={values.timeline}
            onValueChange={(value) => setField("timeline", value)}
            options={TIMELINE_OPTIONS}
            placeholder="When do you want to start?"
            invalid={Boolean(errors.timeline)}
            describedBy={errors.timeline ? "contact-timeline-error" : undefined}
            disabled={status === "submitting"}
          />
          {errors.timeline ? (
            <p id="contact-timeline-error" className="mt-1.5 text-xs text-destructive">
              {errors.timeline}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="contact-projectStage">Project stage</Label>
          <Select
            id="contact-projectStage"
            name="projectStage"
            value={values.projectStage}
            onValueChange={(value) => setField("projectStage", value)}
            options={PROJECT_STAGE_OPTIONS}
            placeholder="Where are you now?"
            invalid={Boolean(errors.projectStage)}
            describedBy={errors.projectStage ? "contact-projectStage-error" : undefined}
            disabled={status === "submitting"}
          />
          {errors.projectStage ? (
            <p id="contact-projectStage-error" className="mt-1.5 text-xs text-destructive">
              {errors.projectStage}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-engagementType">Engagement type</Label>
        <Select
          id="contact-engagementType"
          name="engagementType"
          value={values.engagementType}
          onValueChange={(value) => setField("engagementType", value)}
          options={ENGAGEMENT_OPTIONS}
          placeholder="How should we work together?"
          invalid={Boolean(errors.engagementType)}
          describedBy={errors.engagementType ? "contact-engagementType-error" : undefined}
          disabled={status === "submitting"}
        />
        {errors.engagementType ? (
          <p id="contact-engagementType-error" className="mt-1.5 text-xs text-destructive">
            {errors.engagementType}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="contact-currentSiteUrl">Current site or repo URL (optional)</Label>
        <Input
          id="contact-currentSiteUrl"
          name="currentSiteUrl"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="https://example.com"
          value={values.currentSiteUrl}
          onChange={(event) => setField("currentSiteUrl", event.target.value)}
          aria-invalid={Boolean(errors.currentSiteUrl)}
          aria-describedby={errors.currentSiteUrl ? "contact-currentSiteUrl-error" : undefined}
          className={errors.currentSiteUrl ? "border-destructive focus:border-destructive" : undefined}
          disabled={status === "submitting"}
        />
        {errors.currentSiteUrl ? (
          <p id="contact-currentSiteUrl-error" className="mt-1.5 text-xs text-destructive">
            {errors.currentSiteUrl}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="contact-message">What do you need built or fixed?</Label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="Goal, users, current stack, deadline, and any constraints."
          value={values.message}
          onChange={(event) => setField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={errors.message ? "border-destructive focus:border-destructive" : undefined}
          disabled={status === "submitting"}
          required
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs text-destructive">
            {errors.message}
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

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Send project brief"
          )}
        </Button>
        <p className="text-xs leading-relaxed text-text-muted sm:max-w-56">
          No file uploads needed. We reply by email within one business day.
        </p>
      </div>
    </form>
  );
}
