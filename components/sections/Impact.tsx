"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/primitives/SectionLabel";
import { useLocale } from "@/lib/locale/useLocale";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Impact() {
  const { t } = useLocale();
  const impact = t.impact;

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="border-t border-subtle bg-canvas-subtle py-24 md:py-40 lg:py-48"
    >
      <div className="container-editorial">
        <div id="impact-heading" className="max-w-3xl">
          <SectionLabel
            index={impact.index}
            eyebrow={impact.eyebrow}
            heading={impact.heading}
          />
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-y-12 md:mt-24 md:gap-y-20 lg:mt-28 lg:grid-cols-4 lg:gap-y-0">
          {impact.items.map((item, index) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                ease,
                delay: Math.min(index * 0.06, 0.18),
              }}
              className="flex flex-col gap-4 border-t border-subtle pt-6 sm:gap-5 md:pt-10"
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="flex flex-col gap-4 sm:gap-5">
                <span className="tabular text-[2rem] font-medium leading-[1.05] tracking-[-0.025em] text-primary sm:text-[2.5rem] md:text-[2.8rem] lg:text-[2.8rem]">
                  {item.value}
                </span>
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <span className="text-body-sm text-secondary sm:text-body">
                    {item.label}
                  </span>
                  <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                    {item.context}
                  </span>
                </div>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}