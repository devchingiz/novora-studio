import Link from "next/link";
import { CurrentYear } from "./CurrentYear";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const serviceLinks = [
  { label: "Business Websites", href: "/#services" },
  { label: "Landing Pages", href: "/#services" },
  { label: "Website Redesign", href: "/#services" },
  { label: "Website Maintenance", href: "/#services" },
];

function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="footer-logo-g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C75FF" />
          <stop offset="100%" stopColor="#635BFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#footer-logo-g)" />
      <path d="M18 42 L32 18 L46 42" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="34" r="3.5" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
}

export function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "chingizbeksobirjonov9@gmail.com";

  return (
    <footer className="bg-[#111827] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/#home" className="inline-flex items-center gap-3">
              <LogoMark className="h-9 w-9" />
              <span className="flex items-baseline gap-1.5 text-[1.2rem] tracking-tight">
                <span className="font-semibold text-white">NOVORA</span>
                <span className="font-medium text-white/65">Studio</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-7 text-white/65">
              An independent web development studio crafting modern,
              high-performing websites for ambitious small businesses around the
              world.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">Email</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block text-[0.95rem] text-white/85 hover:text-white transition-colors"
                >
                  {email}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">Phone</p>
                <a
                  href="tel:+998937964110"
                  className="mt-2 inline-block text-[0.95rem] text-white/85 hover:text-white transition-colors"
                >
                  +998 93 796 41 10
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">Telegram</p>
                <a
                  href="https://t.me/chingizsobirjonov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-[0.95rem] text-white/85 hover:text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-[#6CC1F0]" aria-hidden="true">
                    <path d="M21.8 4.6c.3-1.2-.9-2.2-2-1.8L2.7 9.5c-1.3.5-1.2 2.4.1 2.8l4.5 1.4 1.7 5.4c.4 1.2 2 1.5 2.8.5l2.5-3.1 4.6 3.4c1 .7 2.4.2 2.7-1l2.2-13.3zM9.3 13.3l8.2-5.1c.2-.1.4.1.2.3l-6.8 6.3c-.2.2-.4.5-.4.8l-.2 2.3c0 .2-.3.2-.4 0l-1.2-3.9c-.1-.3 0-.6.3-.7z" />
                  </svg>
                  <span>@chingizsobirjonov</span>
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">GitHub</p>
                <a
                  href="https://github.com/devchingiz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-[0.95rem] text-white/85 hover:text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-white/70" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                  </svg>
                  <span>github.com/devchingiz</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <p className="text-sm font-semibold text-white">Navigation</p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[0.94rem] text-white/65 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-white">Services</p>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[0.94rem] text-white/65 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-white">Get started</p>
            <p className="mt-4 text-[0.94rem] leading-7 text-white/65">
              Have a project in mind? Let&apos;s talk about what you want to build.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#F0F1F3] transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/45">
            &copy; <CurrentYear /> NOVORA Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-sm text-white/55 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-sm text-white/55 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
