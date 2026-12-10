import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn about your business, goals, audience, and what your website needs to achieve.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We shape the visual direction and structure, creating a clear and engaging experience for your visitors.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build, refine, and test your website with clean code and attention to every detail.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We deliver the finished website and handle the agreed handover so you can move forward with confidence.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-24 lg:py-28 bg-white/60 border-y border-border/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
            Our Process
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
            A simple process. Exceptional results.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            A clear, collaborative workflow that keeps your project moving
            smoothly from first conversation to final launch.
          </p>
        </Reveal>

        <div className="mt-14 relative">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-gradient-to-r from-[#D9DAFF] via-[#C9CCFF] to-[#D9DAFF]"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="relative flex gap-5 lg:flex-col lg:gap-0">
                  {/* Mobile vertical connector */}
                  {index < steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute left-[1.35rem] top-14 bottom-[-2.5rem] w-px bg-gradient-to-b from-[#C9CCFF] to-[#E5E7EB] lg:hidden"
                    />
                  )}

                  <div className="relative flex-none">
                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#D9DAFF] text-[#635BFF] shadow-[0_6px_16px_rgba(99,91,255,0.10)]">
                      <span className="text-[13px] font-semibold tracking-wide">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <div className="pb-2 lg:pt-7">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-7 text-muted max-w-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-border/80 bg-white px-5 py-4 text-sm text-muted shadow-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#635BFF]" aria-hidden="true" />
            <span>
              <span className="font-medium text-foreground">Clear communication at every step.</span>{" "}
              You&apos;ll always know what we&apos;re working on and what comes next.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
