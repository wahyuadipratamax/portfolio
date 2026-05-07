"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLocale } from "@/lib/locale/useLocale";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const { t } = useLocale();
  const contact = t.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-subtle py-24 md:py-40 lg:py-48"
    >
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="grid grid-cols-12 gap-x-6"
        >
          <div className="col-span-12 ">
            <div className="flex items-center gap-3">
              <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                {contact.index}
              </span>
              <span aria-hidden className="h-px w-6 bg-subtle sm:w-8" />
              <span className="font-mono text-meta uppercase tracking-mono-wide text-primary">
                {contact.eyebrow}
              </span>
            </div>

            <motion.h2
              key={contact.heading}
              id="contact-heading"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.05 }}
              className="mt-8 max-w-[22ch] text-[2rem] font-medium leading-[1.1] tracking-[-0.025em] text-primary sm:mt-12 sm:text-display-sm md:mt-16 md:text-display lg:text-display-lg"
            >
              {contact.heading}
            </motion.h2>

            <ul className="mt-12 grid grid-cols-1 border-t border-subtle md:mt-20 md:grid-cols-4 md:border-b">
              {contact.links.map((link, index) => (
                <li
                  key={link.label}
                  className={`border-b border-subtle md:border-b-0 ${
                    index > 0 ? "md:border-l md:border-subtle" : ""
                  }`}
                >
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex min-h-[64px] items-center justify-between gap-4 py-5 transition-colors duration-200 hover:bg-canvas-subtle focus-visible:bg-canvas-subtle focus-visible:outline-none active:bg-canvas-subtle md:min-h-0 md:flex-col md:items-start md:gap-3 md:py-8 md:pl-6 md:pr-6 md:first:pl-0 md:last:pr-0 lg:pl-8 lg:pr-8 break-all"
                  >
                    <div className="flex flex-col gap-1.5 md:gap-3">
                      <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                        {link.label}
                      </span>
                      <span className="text-body font-medium text-primary md:text-body-lg">
                        {link.value}
                      </span>
                    </div>
                    <span
                      aria-hidden
                      className="inline-flex items-center text-body-sm text-tertiary transition-all duration-300 ease-out-expo group-hover:translate-x-1 group-hover:text-primary"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}