import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

type Project = {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  accent: string;
  accentSoft: string;
  tag: string;
  mockupType: "restaurant" | "education" | "consulting";
};

const projects: Project[] = [
  {
    name: "Maison",
    category: "Restaurant Website",
    description:
      "A warm, elegant website concept designed to showcase a restaurant's atmosphere, menu, and reservation experience.",
    technologies: ["Next.js", "Tailwind CSS", "Responsive UI"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&h=800&q=80",
    imageAlt:
      "Warm restaurant interior with ambient lighting, used as the hero visual for the Maison concept website",
    accent: "#B4532A",
    accentSoft: "#FBF3EF",
    tag: "Hospitality",
    mockupType: "restaurant",
  },
  {
    name: "Elevate Academy",
    category: "Education Website",
    description:
      "A friendly, trust-building concept for an education brand, focused on clear programs, credibility, and easy inquiries.",
    technologies: ["Next.js", "TypeScript", "SEO"],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&h=800&q=80",
    imageAlt:
      "Students collaborating around a laptop, used as the hero visual for the Elevate Academy concept website",
    accent: "#2F6B5E",
    accentSoft: "#F0F7F5",
    tag: "Education",
    mockupType: "education",
  },
  {
    name: "Northstar",
    category: "Consulting Website",
    description:
      "A confident, professional concept for a consulting firm, built to communicate expertise and encourage consultation requests.",
    technologies: ["Next.js", "Tailwind CSS", "Performance"],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=800&q=80",
    imageAlt:
      "Bright modern office space with natural light, used as the hero visual for the Northstar concept website",
    accent: "#2E5C8A",
    accentSoft: "#F2F6FA",
    tag: "Consulting",
    mockupType: "consulting",
  },
];

function ProjectMockup({ project }: { project: Project }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/80 bg-[#FAFAFB] shadow-[0_8px_24px_rgba(17,24,39,0.06)]">
      {/* browser bar */}
      <div className="flex items-center gap-2 border-b border-border/70 bg-white/90 px-3 py-2.5">
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#FCA5A5]" />
          <span className="h-2 w-2 rounded-full bg-[#FCD34D]" />
          <span className="h-2 w-2 rounded-full bg-[#86EFAC]" />
        </div>
        <div className="mx-auto h-5 w-[45%] rounded-md bg-[#F1F3F6]" />
      </div>

      {/* site preview */}
      <div className="bg-white">
        {/* mini site nav */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/40">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-3.5 w-3.5 rounded-[4px]"
              style={{ backgroundColor: project.accent }}
            />
            <span className="text-[9px] font-semibold tracking-wide text-foreground/85">
              {project.name}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="h-1.5 w-7 rounded-full bg-[#DDE1E7]" />
            <span className="h-1.5 w-7 rounded-full bg-[#DDE1E7]" />
            <span className="h-1.5 w-7 rounded-full bg-[#DDE1E7]" />
            <span
              className="h-4 w-12 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
          </div>
        </div>

        {/* hero area inside mockup */}
        <div className="grid grid-cols-12">
          <div className="col-span-5 flex flex-col justify-center px-4 py-5 sm:px-5 sm:py-7">
            <p
              className="text-[7px] font-semibold tracking-[0.18em] uppercase mb-2"
              style={{ color: project.accent }}
            >
              {project.tag}
            </p>
            <p className="text-[13px] sm:text-[15px] font-semibold leading-[1.25] tracking-tight text-foreground">
              {project.mockupType === "restaurant" && "A table worth remembering."}
              {project.mockupType === "education" && "Learning that opens doors."}
              {project.mockupType === "consulting" && "Clarity for your next move."}
            </p>
            <p className="mt-2 text-[8px] sm:text-[9px] leading-relaxed text-muted line-clamp-2">
              {project.mockupType === "restaurant" &&
                "Seasonal flavors, warm hospitality, and moments made to share."}
              {project.mockupType === "education" &&
                "Programs designed to help students grow with confidence."}
              {project.mockupType === "consulting" &&
                "Practical guidance for businesses ready to grow."}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span
                className="inline-flex h-5 items-center rounded-full px-2.5 text-[7px] font-medium text-white"
                style={{ backgroundColor: project.accent }}
              >
                {project.mockupType === "restaurant" ? "Reserve a table" : project.mockupType === "education" ? "Explore programs" : "Book a consult"}
              </span>
            </div>
          </div>
          <div className="col-span-7 relative min-h-[160px] sm:min-h-[210px]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 60vw, (max-width: 1200px) 40vw, 500px"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, rgba(255,255,255,0.18), transparent 30%)`,
              }}
            />
          </div>
        </div>

        {/* bottom strip */}
        <div className="grid grid-cols-3 gap-px bg-border/50 border-t border-border/50">
          {[
            project.mockupType === "restaurant" ? ["Seasonal menu", "Fresh & local"] : project.mockupType === "education" ? ["Expert mentors", "Guided learning"] : ["Strategy", "Clear direction"],
            project.mockupType === "restaurant" ? ["Private events", "Made personal"] : project.mockupType === "education" ? ["Flexible paths", "Built for you"] : ["Partnership", "Trusted support"],
            project.mockupType === "restaurant" ? ["Easy booking", "In a few clicks"] : project.mockupType === "education" ? ["Real outcomes", "Skills that last"] : ["Results", "Measured growth"],
          ].map(([title, sub]) => (
            <div key={title} className="bg-white px-3 py-2.5">
              <p className="text-[8px] font-semibold text-foreground/85">{title}</p>
              <p className="text-[7px] text-muted mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <section id="work" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
            Our Work
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
            Selected work &amp; concepts.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            A look at the kind of thoughtful, business-focused websites we love
            to build. These projects are demonstration concepts created to show
            our design approach.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.06}>
              <article className="group grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-center rounded-2xl border border-border/70 bg-white/70 p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:shadow-[0_18px_45px_rgba(17,24,39,0.06)]">
                <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                    <ProjectMockup project={project} />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""} px-1 sm:px-2 lg:px-4 py-2`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase"
                      style={{ backgroundColor: project.accentSoft, color: project.accent }}
                    >
                      {project.category}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#E7DCCB] bg-[#FBF8F3] px-3 py-1 text-[11px] font-medium text-[#8A6A43]">
                      Concept
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-7 text-muted max-w-md">
                    {project.description}
                  </p>
                  <div className="mt-6">
                    <p className="text-xs font-semibold tracking-[0.14em] text-foreground/60 uppercase mb-3">
                      Scope &amp; technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-full border border-border/80 bg-[#F8F9FB] px-3 py-1.5 text-xs font-medium text-foreground/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex items-center gap-2 text-sm font-medium text-muted">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-foreground/70">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>Demonstration concept</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
