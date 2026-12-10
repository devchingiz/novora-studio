"use client";

import { Check, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

type PackageTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

const tiers: PackageTier[] = [
  {
    name: "Starter",
    price: "$49",
    description: "A clean, professional one-page presence to get your business online.",
    features: [
      "One-page website",
      "Responsive design",
      "Contact section",
      "Basic SEO setup",
      "One revision round",
    ],
    cta: "Choose Starter",
  },
  {
    name: "Business",
    price: "$99",
    description: "A complete multi-page website built to build trust and generate inquiries.",
    features: [
      "Up to five pages",
      "Responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "Two revision rounds",
    ],
    highlighted: true,
    cta: "Choose Business",
  },
  {
    name: "Premium",
    price: "$199",
    description: "A more custom website experience for businesses ready to stand out.",
    features: [
      "Up to eight pages",
      "Custom design",
      "Advanced sections",
      "Contact form integration",
      "Basic performance optimization",
      "Three revision rounds",
    ],
    cta: "Choose Premium",
  },
];

export function Pricing() {
  const handleSelect = (packageName: string) => {
    window.dispatchEvent(
      new CustomEvent("select-package", { detail: { package: packageName } })
    );
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="pricing" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
            Pricing
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
            Transparent pricing. No surprises.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            Straightforward packages to help you get started. Every project
            includes personal communication and a website built with care.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 items-stretch">
          {tiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.08} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-7 sm:p-8 transition-all duration-300 ${
                  tier.highlighted
                    ? "bg-[#111827] text-white border-[#111827] shadow-[0_24px_60px_rgba(17,24,39,0.18)] lg:scale-[1.02]"
                    : "bg-white border-border/80 hover:shadow-[0_18px_40px_rgba(17,24,39,0.06)] hover:-translate-y-1"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3.5 left-7 sm:left-8">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#635BFF] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white shadow-[0_8px_18px_rgba(99,91,255,0.35)]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`text-sm font-semibold tracking-[0.12em] uppercase ${
                        tier.highlighted ? "text-[#C7C9FF]" : "text-[#635BFF]"
                      }`}
                    >
                      {tier.name}
                    </p>
                    <div className="mt-4 flex items-end gap-2">
                      <span className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        {tier.price}
                      </span>
                      <span
                        className={`mb-1.5 text-sm ${
                          tier.highlighted ? "text-white/60" : "text-muted"
                        }`}
                      >
                        USD
                      </span>
                    </div>
                  </div>
                </div>

                <p
                  className={`mt-5 text-[0.95rem] leading-7 ${
                    tier.highlighted ? "text-white/72" : "text-muted"
                  }`}
                >
                  {tier.description}
                </p>

                <div
                  className={`mt-7 h-px w-full ${
                    tier.highlighted ? "bg-white/12" : "bg-border/80"
                  }`}
                />

                <ul className="mt-7 space-y-3.5 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full ${
                          tier.highlighted
                            ? "bg-[#635BFF]/25 text-[#B9B7FF]"
                            : "bg-[#EEF0FF] text-[#635BFF]"
                        }`}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span
                        className={`text-[0.94rem] leading-6 ${
                          tier.highlighted ? "text-white/88" : "text-foreground/85"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelect(tier.name)}
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-200 ${
                    tier.highlighted
                      ? "bg-[#635BFF] text-white hover:bg-[#746DFF] shadow-[0_10px_24px_rgba(99,91,255,0.28)]"
                      : "bg-white text-foreground border border-[#D2D6DE] hover:border-[#BFC5D1] hover:bg-[#F8F9FB]"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border/70 bg-[#FBFBFC] px-6 py-5 text-center">
            <p className="text-sm leading-7 text-muted">
              <span className="font-medium text-foreground">Introductory example prices.</span>{" "}
              Final pricing depends on project scope, content, and specific
              requirements. Domain registration, third-party subscriptions, paid
              hosting, and other external costs are not included unless agreed
              separately.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
