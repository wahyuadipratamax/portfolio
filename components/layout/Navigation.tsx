"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "@/lib/locale/useLocale";
import LocaleToggle from "@/components/primitives/LocaleToggle";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Navigation() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    closeButtonRef.current?.focus();
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && openButtonRef.current) {
      const timer = setTimeout(() => openButtonRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out-expo ${
        scrolled || menuOpen
          ? "border-b border-subtle bg-canvas/85 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-editorial flex h-14 items-center justify-between md:h-20"
      >
        <Link
          href="/"
          className="group flex items-baseline gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
          onClick={handleLinkClick}
        >
          <span className="text-body-sm font-medium tracking-tight text-primary">
            {t.navigation.name}
          </span>
          <span
            aria-hidden
            className="hidden h-1 w-1 rounded-full bg-tertiary md:inline-block"
          />
          <span className="hidden font-mono text-meta uppercase tracking-mono-wide text-tertiary md:inline-block">
            {t.navigation.role}
          </span>
        </Link>

        {/* Desktop — links + locale */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {t.navigation.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-body-sm text-secondary transition-colors duration-200 hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden className="h-3 w-px bg-subtle" />

          <LocaleToggle variant="inline" />
        </div>

        {/* Mobile — locale + menu */}
        <div className="flex items-center gap-4 md:hidden">
          <LocaleToggle variant="inline" />

          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t.navigation.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-3 flex h-11 w-11 items-center justify-center"
          >
            <span className="sr-only">{t.navigation.menuOpen}</span>
            <svg
              width="18"
              height="12"
              viewBox="0 0 18 12"
              fill="none"
              aria-hidden
              className="text-primary"
            >
              <line x1="0" y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="1.25" />
              <line x1="0" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label={t.navigation.menuClose}
              tabIndex={-1}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease }}
              className="fixed inset-0 top-14 z-40 cursor-default bg-primary/10 md:hidden"
            />

            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease }}
              className="absolute inset-x-0 top-14 z-50 border-b border-subtle bg-canvas md:hidden"
            >
              <div className="container-editorial flex justify-end pt-4">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.navigation.menuClose}
                  className="-mr-3 flex h-11 w-11 items-center justify-center"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden
                    className="text-primary"
                  >
                    <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.25" />
                    <line x1="14" y1="2" x2="2" y2="14" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </button>
              </div>

              <div className="container-editorial pb-10 pt-2">
                <ul className="divide-y divide-subtle border-y border-subtle">
                  {t.navigation.links.map((link, index) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={handleLinkClick}
                        className="flex items-baseline justify-between gap-4 py-5 transition-colors duration-200 active:bg-canvas-subtle"
                      >
                        <span className="text-[1.5rem] font-medium leading-none tracking-tight text-primary">
                          {link.label}
                        </span>
                        <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-1">
                  <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                    {t.navigation.role}
                  </span>
                  <span className="text-body-sm text-secondary">
                    {t.navigation.company}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}