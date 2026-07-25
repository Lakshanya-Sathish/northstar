"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Compass, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? "border-b border-[var(--border)] bg-[rgba(252,250,247,0.75)] backdrop-blur-2xl shadow-sm"
          : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6">

          {/* Logo */}

          <Link href="/" className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white shadow-lg">
              <Compass size={23} strokeWidth={2.2} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[var(--heading)]">
                Northstar
              </h1>

              <p className="mt-0.5 text-[11px] uppercase tracking-[0.28em] text-[var(--muted-foreground)]">
                AI Career Intelligence
              </p>
            </div>

          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-10 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-300 hover:text-[var(--primary)]"
              >
                {item.label}

                <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[var(--primary)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA */}

          <div className="hidden md:flex items-center gap-4">

            <Link
              href="/assessment"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Start Free

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl p-2 transition hover:bg-[var(--surface-alt)] md:hidden"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>
      </header>

      {/* Mobile Menu */}

      <div
        className={`fixed inset-0 z-40 bg-[var(--background)] transition-all duration-300 md:hidden ${mobileOpen
          ? "translate-x-0 opacity-100"
          : "pointer-events-none translate-x-full opacity-0"
          }`}
      >
        <div className="flex h-full flex-col justify-center px-10">

          <nav className="flex flex-col gap-8">

            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-3xl font-semibold text-[var(--heading)] transition hover:text-[var(--primary)]"
              >
                {item.label}
              </a>
            ))}

          </nav>

          <Link
            href="/assessment"
            onClick={() => setMobileOpen(false)}
            className="mt-14 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--primary)] px-8 py-4 text-lg font-semibold text-white shadow-lg"
          >
            Start Free

            <ArrowRight size={18} />
          </Link>

        </div>
      </div>
    </>
  );
}