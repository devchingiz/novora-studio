import {
  PanelsTopLeft,
  Rocket,
  RefreshCw,
  Wrench,
  Check,
} from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    icon: PanelsTopLeft,
    title: "Business Websites",
    description:
      "Professional multi-page websites that present your business clearly and build trust with the people who matter.",
    deliverables: [
      "Multi-page structure",
      "Mobile-first layout",
      "Lead-focused sections",
    ],
    accent: "from-[#EEF0FF] to-white",
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description:
      "Conversion-focused pages designed to promote an offer, capture interest, and turn visitors into inquiries.",
    deliverables: [
      "Clear messaging flow",
      "Strong call-to-action",
      "Fast, focused layout",
    ],
    accent: "from-[#F5F3FF] to-white",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    description:
      "Transform an outdated website into a modern digital experience that feels credible, clear, and easy to use.",
    deliverables: [
      "Visual refresh",
      "Improved structure",
      "Better usability",
    ],
    accent: "from-[#F2F7FF] to-white",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Reliable updates and ongoing improvements to keep your website secure, polished, and working smoothly.",
    deliverables: [
      "Content updates",
      "Bug fixes",
      "Ongoing improvements",
    ],
    accent: "from-[#F6F7FB] to-white",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-24 lg:py-28 bg-white/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
              Services
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
              Everything you need to grow online.
            </h2>
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
              From a focused landing page to a complete business website, we
              build digital experiences that look professional and work hard for
              your business.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-foreground border-b border-foreground/25 pb-0.5 hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
            >
              Discuss your project
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.07} className="h-full">
                <div className="group relative flex h-full flex-col rounded-2xl border border-border/80 bg-white p-7 sm:p-8 transition-all duration-300 hover:shadow-[0_18px_40px_rgba(17,24,39,0.06)] hover:-translate-y-1">
                  <div className={`absolute inset-x-0 top-0 h-24 rounded-t-2xl bg-gradient-to-b ${service.accent} opacity-80`} aria-hidden="true" />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#635BFF] shadow-[0_1px_2px_rgba(17,24,39,0.06)] ring-1 ring-border/70">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-[13px] font-medium tracking-wide text-[#9AA3B2]">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground sm:text-[1.35rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[0.96rem] leading-7 text-muted max-w-md">
                      {service.description}
                    </p>
                    <div className="mt-6 pt-5 border-t border-border/70">
                      <p className="text-xs font-semibold tracking-[0.14em] text-foreground/70 uppercase mb-3">
                        Key deliverables
                      </p>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5 text-sm text-muted">
                            <span className="mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[#EEF0FF] text-[#635BFF]">
                              <Check className="h-2.5 w-2.5" aria-hidden="true" />
                            </span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
