import {
  MessageCircle,
  ScanEye,
  Code2,
  Handshake,
  ArrowRight,
  ExternalLink,
  Award,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";

const principles = [
  {
    icon: MessageCircle,
    title: "Direct communication",
    text: "You work directly with the person building your website.",
  },
  {
    icon: ScanEye,
    title: "Attention to detail",
    text: "From typography to spacing, the small details get the care they deserve.",
  },
  {
    icon: Code2,
    title: "Modern technologies",
    text: "Built with reliable, modern tools for a fast and maintainable website.",
  },
  {
    icon: Handshake,
    title: "Transparent delivery",
    text: "Clear scope, honest pricing, and a process you can follow with confidence.",
  },
];

const credentials = [
  {
    title: "IELTS (Academic) — Official Test Report",
    issuer: "IELTS",
    href: "/certificates/ielts-etrf.pdf",
    icon: GraduationCap,
    note: "English proficiency",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    href: "/certificates/introduction-to-cybersecurity.pdf",
    icon: ShieldCheck,
    note: "Certificate",
  },
  {
    title: "Cybersecurity Certificate",
    issuer: "Simplilearn",
    href: "/certificates/simplelearn-cybersecurity.pdf",
    icon: ShieldCheck,
    note: "Certificate",
  },
  {
    title: "AI for Beginners",
    issuer: "HP LIFE",
    href: "/certificates/ai-for-beginners.pdf",
    icon: Award,
    note: "Certificate of Completion",
  },
  {
    title: "Coursera Certificate",
    issuer: "Coursera",
    href: "/certificates/coursera-certificate.pdf",
    icon: Award,
    note: "Certificate",
  },
];

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.8 4.6c.3-1.2-.9-2.2-2-1.8L2.7 9.5c-1.3.5-1.2 2.4.1 2.8l4.5 1.4 1.7 5.4c.4 1.2 2 1.5 2.8.5l2.5-3.1 4.6 3.4c1 .7 2.4.2 2.7-1l2.2-13.3zM9.3 13.3l8.2-5.1c.2-.1.4.1.2.3l-6.8 6.3c-.2.2-.4.5-.4.8l-.2 2.3c0 .2-.3.2-.4 0l-1.2-3.9c-.1-.3 0-.6.3-.7z" />
    </svg>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28 bg-white/60 border-y border-border/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#635BFF] uppercase">
              About the studio
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] text-balance">
              Small studio. Serious attention to detail.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
              NOVORA Studio is an independent web development studio focused on
              creating quality digital experiences for small businesses. We
              believe a great website should feel considered, communicate
              clearly, and make a strong first impression.
            </p>
            <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
              Every project gets personal attention&mdash;from the first message
              to the final handover. The goal is simple: build a website you&apos;re
              proud to share and that genuinely supports your business.
            </p>

            {/* Personal card */}
            <div className="mt-8 rounded-2xl border border-border/80 bg-white p-5 sm:p-6 shadow-[0_10px_30px_rgba(17,24,39,0.04)]">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#635BFF] uppercase">
                  The person behind NOVORA
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                  Chingiz Sobirjonov
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted max-w-xl">
                  Founder &amp; Web Developer &mdash; building modern websites with care, clarity, and direct communication.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
                <a
                  href="https://t.me/chingizsobirjonov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#EEF6FF] px-4 py-2.5 text-sm font-medium text-[#1F6FB2] ring-1 ring-[#1F6FB2]/10 hover:bg-[#E7F2FF] transition-colors"
                >
                  <TelegramIcon className="h-4 w-4" />
                  <span>Telegram</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/devchingiz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F6F7F9] px-4 py-2.5 text-sm font-medium text-[#24292F] ring-1 ring-border/80 hover:bg-[#F0F1F3] transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
                <a
                  href="mailto:chingizbeksobirjonov9@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F8F7FF] px-4 py-2.5 text-sm font-medium text-[#635BFF] ring-1 ring-[#635BFF]/10 hover:bg-[#F1EFFF] transition-colors"
                >
                  <span className="font-semibold">@</span>
                  <span>Email</span>
                </a>
                <a
                  href="tel:+998937964110"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3FAF6] px-4 py-2.5 text-sm font-medium text-[#2F855A] ring-1 ring-[#2F855A]/10 hover:bg-[#ECF7F1] transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+998 93 796 41 10</span>
                </a>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-foreground hover:text-[#635BFF] transition-colors"
              >
                <span className="border-b border-foreground/25 pb-0.5 group-hover:border-[#635BFF] transition-colors">
                  Start a conversation
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div aria-hidden="true" className="absolute -top-6 -right-6 h-40 w-40 rounded-full bg-[#635BFF]/8 blur-2xl" />
              <div aria-hidden="true" className="absolute -bottom-6 -left-4 h-32 w-32 rounded-full bg-[#635BFF]/6 blur-2xl" />

              <div className="relative rounded-2xl border border-border/80 bg-white p-6 sm:p-8 shadow-[0_16px_40px_rgba(17,24,39,0.05)]">
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-border/70">
                  <div>
                    <p className="text-sm font-semibold text-foreground">What you can expect</p>
                    <p className="mt-1 text-sm text-muted">The principles behind every project.</p>
                  </div>
                  <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF0FF] text-[#635BFF]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path d="M12 3l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.77 6.2 20.87l1.1-6.47L2.6 9.82l6.5-.94L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {principles.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex-none">
                          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7FB] text-[#635BFF] ring-1 ring-border/60">
                            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                          </div>
                        </div>
                        <div>
                          <p className="text-[0.94rem] font-semibold text-foreground">{item.title}</p>
                          <p className="mt-1.5 text-sm leading-6 text-muted">{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 rounded-xl bg-[#F8F9FB] border border-border/60 px-5 py-4">
                  <p className="text-sm leading-7 text-muted">
                    <span className="font-medium text-foreground">Built for long-term relationships.</span>{" "}
                    We aim to be the studio you can come back to as your business grows.
                  </p>
                </div>
              </div>

              {/* Certificates */}
              <div className="relative mt-6 rounded-2xl border border-border/80 bg-white p-6 sm:p-7 shadow-[0_16px_40px_rgba(17,24,39,0.05)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Certificates &amp; credentials</p>
                    <p className="mt-1 text-sm text-muted">Verified learning and qualifications.</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-[#EEF0FF] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#635BFF] uppercase">
                    Credentials
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {credentials.map((cred) => {
                    const Icon = cred.icon;
                    return (
                      <a
                        key={cred.title}
                        href={`${cred.href}#toolbar=0`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 rounded-xl border border-border/70 bg-[#FBFBFC] px-4 py-3.5 transition-all duration-200 hover:border-[#D7D9FF] hover:bg-white hover:shadow-sm"
                      >
                        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white text-[#635BFF] ring-1 ring-border/70">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.92rem] font-medium text-foreground leading-snug">
                            {cred.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">
                            {cred.issuer} <span className="text-[#C5CAD3]">•</span> {cred.note}
                          </p>
                        </div>
                        <span className="flex-none text-muted group-hover:text-[#635BFF] transition-colors">
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span className="sr-only">Open certificate (PDF)</span>
                        </span>
                      </a>
                    );
                  })}
                </div>

                <p className="mt-4 text-xs leading-6 text-[#7C8698]">
                  The PDF viewer hides its toolbar where supported. These public files can still be saved or downloaded.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
