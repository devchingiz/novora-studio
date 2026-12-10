"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Mail, Clock, Globe, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Reveal } from "./Reveal";

type FormData = {
  fullName: string;
  email: string;
  businessName: string;
  websiteType: string;
  budget: string;
  preferredPackage: string;
  projectDescription: string;
  companyWebsite: string; // honeypot
};

type FormErrors = Partial<Record<keyof FormData, string>> & { general?: string };

const initialData: FormData = {
  fullName: "",
  email: "",
  businessName: "",
  websiteType: "",
  budget: "",
  preferredPackage: "",
  projectDescription: "",
  companyWebsite: "",
};

const WEBSITE_TYPES = [
  "Business website",
  "Landing page",
  "Website redesign",
  "Portfolio",
  "Other",
];

const BUDGETS = ["Under $100", "$100–$200", "$200–$500", "$500+"];
const PACKAGES = ["Starter", "Business", "Premium", "Not sure"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  const name = data.fullName.trim();
  const email = data.email.trim();
  const description = data.projectDescription.trim();

  if (!name) errors.fullName = "Please enter your full name.";
  else if (name.length < 2) errors.fullName = "Please enter a name that’s at least 2 characters.";
  else if (name.length > 80) errors.fullName = "Name is too long (max 80 characters).";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";

  if (data.businessName.trim().length > 100)
    errors.businessName = "Business name is too long (max 100 characters).";

  if (!data.websiteType) errors.websiteType = "Please select a website type.";
  if (!data.budget) errors.budget = "Please select an estimated budget.";

  if (!description) errors.projectDescription = "Please tell us a bit about your project.";
  else if (description.length < 20)
    errors.projectDescription = "Please add a little more detail (at least 20 characters).";
  else if (description.length > 3000)
    errors.projectDescription = "Please keep the description under 3000 characters.";

  return errors;
}

function FieldLabel({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-foreground mb-2">
      {children}{" "}
      {optional ? (
        <span className="font-normal text-muted">(optional)</span>
      ) : (
        <span className="text-[#635BFF]" aria-hidden="true">*</span>
      )}
    </label>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-[#DC2626] flex items-start gap-1.5" role="alert">
      <AlertCircle className="h-4 w-4 mt-0.5 flex-none" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export function Contact() {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [devMode, setDevMode] = useState(false);
  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ package?: string }>;
      const pkg = custom.detail?.package;
      if (pkg && PACKAGES.includes(pkg)) {
        setData((prev) => ({ ...prev, preferredPackage: pkg }));
      }
    };
    window.addEventListener("select-package", handler as EventListener);
    return () => window.removeEventListener("select-package", handler as EventListener);
  }, []);

  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "chingizbeksobirjonov9@gmail.com";

  const mailtoHref = useMemo(() => {
    return `mailto:${contactEmail}`;
  }, [contactEmail]);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof FormErrors]) return prev;
      const next = { ...prev };
      delete next[name as keyof FormErrors];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");
    setDevMode(false);

    const nextErrors = validate(data);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please fix the highlighted fields and try again.");
      // focus first invalid field
      const firstKey = Object.keys(nextErrors)[0] as keyof FormData;
      const el = document.getElementById(firstKey);
      if (el) el.focus();
      return;
    }

    setStatus("loading");
    setErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName.trim(),
          email: data.email.trim(),
          businessName: data.businessName.trim(),
          websiteType: data.websiteType,
          budget: data.budget,
          preferredPackage: data.preferredPackage,
          projectDescription: data.projectDescription.trim(),
          companyWebsite: data.companyWebsite,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const result = (await res.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: Record<string, string>; devMode?: boolean }
        | null;

      if (!res.ok || !result?.ok) {
        const fieldErrors: FormErrors = {};
        if (result?.errors) {
          for (const [k, v] of Object.entries(result.errors)) {
            fieldErrors[k as keyof FormErrors] = v;
          }
        }
        setErrors(fieldErrors);
        setStatus("error");
        setServerMessage(
          result?.message || "Something went wrong. Please try again."
        );
        return;
      }

      setStatus("success");
      setDevMode(Boolean(result.devMode));
      setServerMessage(
        result.message ||
          "Thank you — your inquiry has been sent. We’ll get back to you soon."
      );
      setData(initialData);
      formStartedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setServerMessage(
        "We couldn’t send your message right now. Please check your connection and try again."
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-foreground placeholder:text-[#9AA3B2] outline-none transition-all duration-200 focus:border-[#A9A6FF] focus:ring-4 focus:ring-[#635BFF]/10";
  const inputNormal = "border-[#D7DBE3] hover:border-[#BFC5D1]";
  const inputError = "border-[#F2B8B8] bg-[#FFF9F9] focus:border-[#E57373] focus:ring-[#EF4444]/10";

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28 bg-white/60 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
              Let&apos;s build something great.
            </h2>
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg max-w-lg">
              Tell us about your business and what you want to achieve. We&apos;ll
              discuss the best solution for your project and get back to you
              personally.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF] ring-1 ring-[#635BFF]/10">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <a
                    href={mailtoHref}
                    className="mt-1 inline-block text-[0.95rem] text-muted hover:text-[#635BFF] transition-colors"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F0FAF4] text-[#2F855A] ring-1 ring-[#2F855A]/10">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Phone</p>
                  <a
                    href="tel:+998937964110"
                    className="mt-1 inline-block text-[0.95rem] text-muted hover:text-[#2F855A] transition-colors"
                  >
                    +998 93 796 41 10
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#EEF6FF] text-[#229ED9] ring-1 ring-[#229ED9]/10">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M21.8 4.6c.3-1.2-.9-2.2-2-1.8L2.7 9.5c-1.3.5-1.2 2.4.1 2.8l4.5 1.4 1.7 5.4c.4 1.2 2 1.5 2.8.5l2.5-3.1 4.6 3.4c1 .7 2.4.2 2.7-1l2.2-13.3zM9.3 13.3l8.2-5.1c.2-.1.4.1.2.3l-6.8 6.3c-.2.2-.4.5-.4.8l-.2 2.3c0 .2-.3.2-.4 0l-1.2-3.9c-.1-.3 0-.6.3-.7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Telegram</p>
                  <a
                    href="https://t.me/chingizsobirjonov"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[0.95rem] text-muted hover:text-[#229ED9] transition-colors"
                  >
                    @chingizsobirjonov
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F6F7F9] text-[#24292F] ring-1 ring-border/70">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">GitHub</p>
                  <a
                    href="https://github.com/devchingiz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[0.95rem] text-muted hover:text-foreground transition-colors"
                  >
                    github.com/devchingiz
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF] ring-1 ring-[#635BFF]/10">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Working with clients worldwide</p>
                  <p className="mt-1 text-[0.95rem] text-muted">
                    Based online, serving the USA, UK, Canada, Australia &amp; beyond.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF] ring-1 ring-[#635BFF]/10">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Response time</p>
                  <p className="mt-1 text-[0.95rem] text-muted">
                    We typically reply within 1–2 business days.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-border/70 bg-white p-5">
              <p className="text-sm font-medium text-foreground">What happens next?</p>
              <ol className="mt-3 space-y-2.5 text-sm leading-6 text-muted">
                <li className="flex gap-3">
                  <span className="flex-none font-medium text-[#635BFF]">1.</span>
                  <span>We review your inquiry and learn about your goals.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-none font-medium text-[#635BFF]">2.</span>
                  <span>We get back to you with a recommended approach and next steps.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-none font-medium text-[#635BFF]">3.</span>
                  <span>If it’s a good fit, we start shaping your project together.</span>
                </li>
              </ol>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-2xl border border-border/80 bg-white p-6 sm:p-8 shadow-[0_16px_40px_rgba(17,24,39,0.05)]">
              {status === "success" ? (
                <div className="py-10 sm:py-14 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
                    {devMode ? "Inquiry received (development mode)" : "Message sent"}
                  </h3>
                  <p className="mt-3 mx-auto max-w-md text-[0.96rem] leading-7 text-muted">
                    {serverMessage}
                  </p>
                  {devMode && (
                    <p className="mt-4 mx-auto max-w-md text-sm leading-6 text-[#8A6A43] bg-[#FBF8F3] border border-[#F0E6D8] rounded-xl px-4 py-3">
                      This environment hasn&apos;t been configured with email delivery
                      credentials. The message was <span className="font-medium">not</span> emailed.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setServerMessage("");
                      setDevMode(false);
                    }}
                    className="mt-8 inline-flex items-center justify-center rounded-full border border-[#D2D6DE] bg-white px-6 py-3 text-sm font-medium text-foreground hover:bg-[#F8F9FB] transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        Project inquiry
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Fields marked with <span className="text-[#635BFF]">*</span> are required.
                      </p>
                    </div>
                  </div>

                  {/* Honeypot field - hidden from humans */}
                  <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={data.companyWebsite}
                      onChange={onChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={80}
                        value={data.fullName}
                        onChange={onChange}
                        className={`${inputBase} ${errors.fullName ? inputError : inputNormal}`}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                      />
                      <ErrorText id="fullName-error" message={errors.fullName} />
                    </div>

                    <div>
                      <FieldLabel htmlFor="email">Email address</FieldLabel>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={data.email}
                        onChange={onChange}
                        className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      <ErrorText id="email-error" message={errors.email} />
                    </div>

                    <div>
                      <FieldLabel htmlFor="businessName" optional>
                        Business name
                      </FieldLabel>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        maxLength={100}
                        value={data.businessName}
                        onChange={onChange}
                        className={`${inputBase} ${errors.businessName ? inputError : inputNormal}`}
                        placeholder="Your business (if applicable)"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? "businessName-error" : undefined}
                      />
                      <ErrorText id="businessName-error" message={errors.businessName} />
                    </div>

                    <div>
                      <FieldLabel htmlFor="websiteType">Website type</FieldLabel>
                      <select
                        id="websiteType"
                        name="websiteType"
                        required
                        value={data.websiteType}
                        onChange={onChange}
                        className={`${inputBase} ${errors.websiteType ? inputError : inputNormal} ${!data.websiteType ? "text-[#7C8698]" : ""}`}
                        aria-invalid={Boolean(errors.websiteType)}
                        aria-describedby={errors.websiteType ? "websiteType-error" : undefined}
                      >
                        <option value="">Select a website type</option>
                        {WEBSITE_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ErrorText id="websiteType-error" message={errors.websiteType} />
                    </div>

                    <div>
                      <FieldLabel htmlFor="budget">Estimated budget</FieldLabel>
                      <select
                        id="budget"
                        name="budget"
                        required
                        value={data.budget}
                        onChange={onChange}
                        className={`${inputBase} ${errors.budget ? inputError : inputNormal} ${!data.budget ? "text-[#7C8698]" : ""}`}
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={errors.budget ? "budget-error" : undefined}
                      >
                        <option value="">Select a budget range</option>
                        {BUDGETS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                      <ErrorText id="budget-error" message={errors.budget} />
                    </div>

                    <div>
                      <FieldLabel htmlFor="preferredPackage" optional>
                        Preferred package
                      </FieldLabel>
                      <select
                        id="preferredPackage"
                        name="preferredPackage"
                        value={data.preferredPackage}
                        onChange={onChange}
                        className={`${inputBase} ${inputNormal} ${!data.preferredPackage ? "text-[#7C8698]" : ""}`}
                      >
                        <option value="">Select a package (optional)</option>
                        {PACKAGES.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <FieldLabel htmlFor="projectDescription">Project description</FieldLabel>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      required
                      rows={6}
                      maxLength={3000}
                      value={data.projectDescription}
                      onChange={onChange}
                      className={`${inputBase} ${errors.projectDescription ? inputError : inputNormal} resize-y min-h-[140px]`}
                      placeholder="Tell us about your business, what you need, and any goals or ideas you have in mind."
                      aria-invalid={Boolean(errors.projectDescription)}
                      aria-describedby={errors.projectDescription ? "projectDescription-error" : "projectDescription-hint"}
                    />
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <div>
                        <ErrorText id="projectDescription-error" message={errors.projectDescription} />
                        {!errors.projectDescription && (
                          <p id="projectDescription-hint" className="text-sm text-[#7C8698]">
                            The more detail you share, the better we can help.
                          </p>
                        )}
                      </div>
                      <span className="text-xs text-[#94A3B8] tabular-nums flex-none">
                        {data.projectDescription.length}/3000
                      </span>
                    </div>
                  </div>

                  {status === "error" && serverMessage && (
                    <div className="mt-5 rounded-xl border border-[#F5D2D2] bg-[#FFF8F8] px-4 py-3 text-sm text-[#B91C1C] flex items-start gap-2.5" role="alert">
                      <AlertCircle className="h-4 w-4 mt-0.5 flex-none" aria-hidden="true" />
                      <span>{serverMessage}</span>
                    </div>
                  )}

                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-6 text-[#7C8698] max-w-sm">
                      By submitting this form, you agree to be contacted about your inquiry.
                      No spam, no mailing lists.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#635BFF] px-7 py-3.5 text-[0.95rem] font-medium text-white shadow-[0_10px_24px_rgba(99,91,255,0.24)] transition-all duration-200 hover:bg-[#564EE8] hover:shadow-[0_14px_30px_rgba(99,91,255,0.30)] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-[#635BFF] sm:min-w-[180px]"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
