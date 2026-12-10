"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nav-logo-g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C75FF" />
          <stop offset="100%" stopColor="#635BFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#nav-logo-g)" />
      <path
        d="M18 42 L32 18 L46 42"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="34" r="3.5" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const handleNavClick = (href: string) => {
    setOpen(false);
    // allow menu to close before scroll on mobile
    const el = document.querySelector(href);
    if (el) {
      // native smooth scroll handled by CSS; but ensure it works when JS triggers
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#F8F9FB]/92 backdrop-blur-md border-b border-border/80 shadow-[0_1px_2px_rgba(17,24,39,0.04)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-offset-4"
          aria-label="NOVORA Studio home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
        >
          <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-[1.03]" />
          <span className="flex items-baseline gap-1.5 text-[1.2rem] tracking-tight text-foreground">
            <span className="font-semibold">NOVORA</span>
            <span className="font-medium text-muted">Studio</span>
          </span>
        </a>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-[0.94rem] font-medium text-muted transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#2a3447] hover:shadow-[0_8px_24px_rgba(17,24,39,0.12)] active:translate-y-px"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-black/[0.04] transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`md:hidden overflow-hidden border-t border-border/70 bg-[#F8F9FB]/98 backdrop-blur-md transition-all duration-300 ease-out ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-6"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="rounded-lg px-2 py-3 text-[0.98rem] font-medium text-foreground/85 hover:bg-black/[0.03] hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-border/70">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2a3447]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
