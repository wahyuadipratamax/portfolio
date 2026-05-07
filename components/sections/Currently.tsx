"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/locale/useLocale";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Currently() {
  const { t } = useLocale();
  const currently = t.currently;

  return (
    <section
      id="currently"
      aria-labelledby="currently-heading"
      className="border-t border-subtle py-20 md:py-32"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6 md:gap-y-8">
          <div className="col-span-12 md:col-span-4 lg:col-span-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                {currently.index}
              </span>
              <span aria-hidden className="h-px w-8 bg-subtle" />
              <span
                id="currently-heading"
                className="font-mono text-meta uppercase tracking-mono-wide text-primary"
              >
                {currently.eyebrow}
              </span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8 lg:col-span-8 lg:col-start-5">
            <motion.div
              key={currently.body}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease }}
            >
              <p className="max-w-[56ch] text-body-lg text-primary md:text-[1.375rem] md:leading-[1.55]">
                {currently.body}
              </p>
              <p className="mt-5 font-mono text-meta uppercase tracking-mono-wide text-tertiary md:mt-6">
                {currently.lastUpdated} — {currently.date}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}