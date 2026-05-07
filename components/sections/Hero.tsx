"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLocale } from "@/lib/locale/useLocale";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { t } = useLocale();
  const hero = t.hero;

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative pt-28 sm:pt-36 md:pt-48 lg:pt-56"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-10 xl:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3"
            >
              <span aria-hidden className="h-px w-6 bg-primary sm:w-8" />
              <span className="font-mono text-meta uppercase tracking-mono-wide text-primary">
                {hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              id="hero-headline"
              key={hero.headline.join("|")}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="mt-7 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.025em] text-primary sm:mt-10 sm:text-display-sm md:mt-12 md:text-display md:tracking-[-0.025em] lg:text-display-lg xl:text-display-xl"
            >
              {hero.headline.map((line, index) => (
                <span key={index} className="block">
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              key={hero.subheadline}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.16 }}
              className="mt-7 max-w-prose text-body text-secondary sm:mt-10 sm:text-body-lg md:mt-12"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.24 }}
              className="mt-10 sm:mt-12 md:mt-16"
            >
              <Link
                href={hero.cta.href}
                className="group inline-flex items-center gap-2 border-b border-primary pb-1 text-body-sm font-medium text-primary transition-colors duration-200 hover:border-secondary hover:text-secondary focus-visible:border-secondary focus-visible:text-secondary focus-visible:outline-none"
              >
                <span>{hero.cta.label}</span>
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="h-20 sm:h-28 md:h-40 lg:h-48" aria-hidden />
    </section>
  );
}