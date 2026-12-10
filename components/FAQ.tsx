"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "It depends on the size and complexity of the project. A simple one-page website can often be completed within a few days, while a multi-page business website usually takes one to three weeks. After we learn about your needs, we’ll give you a clear timeline before work begins.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. NOVORA Studio works with clients worldwide, including the USA, UK, Canada, and Australia. Communication happens through email and scheduled calls or messages, so the process stays smooth no matter where you’re based.",
  },
  {
    question: "Can I request changes after delivery?",
    answer:
      "Yes. Each package includes a set number of revision rounds, and we’ll make sure you’re happy with the final result. If you need additional changes after the included revisions, we can discuss them at a fair, transparent rate.",
  },
  {
    question: "Do I need to purchase a domain?",
    answer:
      "You’ll need a domain name for your website, but you don’t have to handle it alone. If you already have one, we can connect it. If not, we can guide you through choosing and purchasing a domain. Domain registration costs are paid separately to the provider.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Absolutely. Every website we build is fully responsive, meaning it’s designed to look and work beautifully on mobile phones, tablets, and desktops.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. If your current website feels outdated, slow, or unclear, we can redesign it into a modern experience that better represents your business and helps you reach your goals.",
  },
  {
    question: "How does the payment process work?",
    answer:
      "For most projects, we work with a simple split payment: an upfront deposit to begin the project and the remaining balance before final delivery. The exact terms are shared clearly in your project proposal so there are no surprises.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
              FAQ
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:leading-[1.15] text-balance">
              Questions, answered.
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              A few common things clients ask before getting started. If you
              have something else in mind, we&apos;re happy to talk.
            </p>
            <div className="mt-8 rounded-2xl border border-border/80 bg-white p-5">
              <p className="text-sm font-medium text-foreground">Still have a question?</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Send us a message and we&apos;ll get back to you with a clear answer.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="mt-4 inline-flex text-sm font-medium text-[#635BFF] hover:text-[#4F46E5] transition-colors"
              >
                Contact us →
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.05}>
            <div className="divide-y divide-border/80 rounded-2xl border border-border/80 bg-white overflow-hidden">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const contentId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;
                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        onClick={() => toggle(index)}
                        className="flex w-full items-start justify-between gap-6 px-6 py-5 sm:px-7 sm:py-6 text-left hover:bg-[#FAFAFB] transition-colors"
                      >
                        <span className="text-[1rem] sm:text-[1.05rem] font-medium leading-7 text-foreground pr-2">
                          {faq.question}
                        </span>
                        <span
                          className={`mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full border transition-all duration-200 ${
                            isOpen
                              ? "border-[#635BFF]/30 bg-[#EEF0FF] text-[#635BFF]"
                              : "border-border bg-white text-muted"
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 sm:px-7 sm:pb-7 pr-16 sm:pr-20">
                          <p className="text-[0.95rem] leading-7 text-muted">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
