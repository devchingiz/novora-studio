import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for NOVORA Studio.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@novorastudio.com";
  return (
    <main className="min-h-screen bg-[#F8F9FB] text-[#111827] px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF] hover:text-[#4F46E5]">
          <span aria-hidden="true">←</span> Back to home
        </Link>
        <p className="mt-10 text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">Legal</p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#111827]">Terms of Service</h1>
        <p className="mt-4 text-base leading-8 text-[#64748B]">Last updated: 2026</p>

        <div className="mt-10 space-y-8 text-[0.96rem] leading-7 text-[#475569]">
          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">General</h2>
            <p>
              This website is operated by NOVORA Studio. By accessing this website, you agree to use it lawfully and in
              a way that does not infringe on the rights of others.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Services and pricing</h2>
            <p>
              Information on this website, including pricing, is provided for general guidance. Prices shown are
              introductory examples and final pricing depends on project scope, content, and requirements. A formal
              proposal or agreement will define the specific scope, timeline, and cost for any project.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">External costs</h2>
            <p>
              Domain registration, third-party subscriptions, paid hosting, and other external costs are not included
              unless explicitly agreed in writing.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Intellectual property</h2>
            <p>
              Unless otherwise stated, the content and design of this website belong to NOVORA Studio. Project ownership
              and usage rights for client work are defined in the relevant project agreement.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Limitation of liability</h2>
            <p>
              We aim to keep the information on this website accurate and up to date, but we do not guarantee that all
              content is always complete or error-free. NOVORA Studio is not liable for indirect or consequential losses
              arising from the use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#111827] mb-3">Contact</h2>
            <p>
              For questions about these terms, contact{" "}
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
