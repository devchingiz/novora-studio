import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for NOVORA Studio.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@novorastudio.com";
  return (
    <main className="min-h-screen bg-[#F8F9FB] text-[#111827] px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF] hover:text-[#4F46E5]">
          <span aria-hidden="true">←</span> Back to home
        </Link>
        <p className="mt-10 text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">Legal</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#111827]">Privacy Policy</h1>
        <p className="mt-4 text-base leading-8 text-[#64748B]">Last updated: 2026</p>

        <div className="mt-10 space-y-8 text-[0.96rem] leading-7 text-[#475569]">
          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Overview</h2>
            <p>
              NOVORA Studio respects your privacy. This page explains what information we collect when you use this
              website and how we use it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Information you provide</h2>
            <p>
              When you submit the project inquiry form, we collect the information you choose to share, such as your
              name, email address, business name, website type, budget range, and project details. We use this
              information to respond to your inquiry and discuss your project.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">How we use your information</h2>
            <p>
              We use your information only to communicate with you about your inquiry, provide requested information,
              and improve our services. We do not sell your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Third-party services</h2>
            <p>
              This website may use trusted third-party services for hosting, analytics, or email delivery. These
              services may process data as needed to operate the website and deliver messages.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Cookies</h2>
            <p>
              This website may use essential cookies required for basic functionality. If analytics or other optional
              cookies are added in the future, this policy should be updated accordingly.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Contact</h2>
            <p>
              If you have questions about this Privacy Policy, you can contact us at{" "}
              <a href={`mailto:${email}`} className="text-[#635BFF] hover:text-[#4F46E5] underline underline-offset-4">
                {email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
