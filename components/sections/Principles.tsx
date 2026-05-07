"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/primitives/SectionLabel";
import { useLocale } from "@/lib/locale/useLocale";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Principles() {
  const { t } = useLocale();
  const principles = t.principles;

  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="py-24 md:py-40 lg:py-48"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-y-0">
          {/* Left rail */}
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div id="principles-heading">
                <SectionLabel
                  index={principles.index}
                  eyebrow={principles.eyebrow}
                  heading={principles.heading}
                  description={principles.description}
                />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <ol className="divide-y divide-subtle border-t border-subtle">
              {principles.items.map((item, index) => (
                <motion.li
                  key={`${index}-${item.title}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    ease,
                    delay: Math.min(index * 0.04, 0.16),
                  }}
                  className="grid grid-cols-12 gap-x-4 py-6 md:py-10"
                >
                  <span
                    aria-hidden
                    className="col-span-2 font-mono text-meta uppercase tracking-mono-wide text-tertiary"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="col-span-10">
                    <h3 className="text-body-lg font-medium text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-body text-secondary md:mt-3">
                      {item.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}