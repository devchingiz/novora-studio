import { Compass, MonitorSmartphone, Gauge } from "lucide-react";
import { Reveal } from "./Reveal";

const values = [
  {
    icon: Compass,
    title: "Built for Your Business",
    description:
      "Every website is designed around your goals, your audience, and the way your business actually works.",
  },
  {
    icon: MonitorSmartphone,
    title: "Designed for Every Screen",
    description:
      "Responsive experiences that feel natural and look polished on mobile, tablet, and desktop.",
  },
  {
    icon: Gauge,
    title: "Made to Perform",
    description:
      "Clean code, optimized assets, and thoughtful user experiences that keep your site fast and dependable.",
  },
];

export function Trust() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
            Why NOVORA
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
            Your business deserves a better website.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            A good website should do more than look nice. It should earn trust,
            communicate clearly, and make it easy for customers to take the next
            step.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08} className="h-full">
                <div className="group relative h-full rounded-2xl border border-border/80 bg-white p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,24,39,0.06)] hover:border-[#D7D9FF]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF] ring-1 ring-[#635BFF]/10 transition-colors duration-300 group-hover:bg-[#635BFF] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-7 text-muted">
                    {item.description}
                  </p>
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#635BFF]/0 to-transparent transition-all duration-300 group-hover:via-[#635BFF]/40"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
