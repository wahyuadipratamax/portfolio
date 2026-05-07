"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionLabel from "@/components/primitives/SectionLabel";
import { useLocale } from "@/lib/locale/useLocale";

const ease = [0.16, 1, 0.3, 1] as const;

export default function SelectedWork() {
  const { t } = useLocale();
  const selectedWork = t.selectedWork;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-subtle bg-canvas py-24 md:py-40 lg:py-48"
    >
      <div className="container-editorial">
        <div id="work-heading" className="max-w-3xl">
          <SectionLabel
            index={selectedWork.index}
            eyebrow={selectedWork.eyebrow}
            heading={selectedWork.heading}
          />
        </div>

        <ol className="mt-14 divide-y divide-subtle border-y border-subtle md:mt-24 lg:mt-28">
          {selectedWork.items.map((item, index) => (
            <motion.li
              key={item.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                ease,
                delay: Math.min(index * 0.04, 0.12),
              }}
            >
              {/* <Link
                href={`/work/${item.slug}`}
                className="group block transition-colors duration-300 ease-out-expo hover:bg-canvas-subtle focus-visible:bg-canvas-subtle focus-visible:outline-none active:bg-canvas-subtle"
              > */}

<Link
                href={`/#work`}
                className="group block transition-colors duration-300 ease-out-expo hover:bg-canvas-subtle focus-visible:bg-canvas-subtle focus-visible:outline-none active:bg-canvas-subtle"
              >
                
                <div className="grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-7 md:gap-y-4 md:py-12 lg:py-14">
                  {/* Mobile: meta + metric inline, top row */}
                  <div className="col-span-12 flex items-baseline justify-between gap-4 md:col-span-3 md:block lg:col-span-2">
                    <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary transition-colors duration-300 group-hover:text-secondary">
                      {item.meta}
                    </span>
                    <span className="tabular font-mono text-meta font-medium text-primary md:hidden">
                      {item.metric}
                    </span>
                  </div>

                  {/* Headline + summary */}
                  <div className="col-span-12 md:col-span-6 lg:col-span-7">
                    <h3 className="text-[1.25rem] font-medium leading-[1.3] tracking-[-0.01em] text-primary md:text-[1.5rem] md:leading-snug lg:text-[1.75rem] lg:leading-[1.2]">
                      {item.headline}
                    </h3>
                    <p className="mt-3 max-w-prose text-body-sm text-secondary md:mt-4 md:text-body">
                      {item.summary}
                    </p>
                  </div>

                  {/* Desktop metric + arrow */}
                  <div className="col-span-12 hidden items-baseline justify-end gap-4 md:col-span-3 md:flex">
                    <span className="tabular text-body-lg font-medium text-primary md:text-body-xl">
                      {item.metric}
                    </span>
                    <span
                      aria-hidden
                      className="hidden items-center text-body-sm text-tertiary transition-all duration-300 ease-out-expo group-hover:translate-x-1 group-hover:text-primary lg:hidden hidden aezn"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12 md:mt-20">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 border-b border-subtle pb-1 text-body-sm font-medium text-primary transition-colors duration-200 hover:border-primary hidden aezn"
          >
            <span>{selectedWork.viewAll}</span>
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}