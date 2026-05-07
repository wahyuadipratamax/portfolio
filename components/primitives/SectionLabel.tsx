"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type SectionLabelProps = {
  index: string;
  eyebrow: string;
  heading: string;
  description?: string;
};

export default function SectionLabel({
  index,
  eyebrow,
  heading,
  description,
}: SectionLabelProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
          {index}
        </span>
        <span aria-hidden className="h-px w-8 bg-subtle" />
        <span className="font-mono text-meta uppercase tracking-mono-wide text-primary">
          {eyebrow}
        </span>
      </div>
      <motion.h2
        key={heading}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="text-display-sm font-medium text-primary md:text-display"
      >
        {heading}
      </motion.h2>
      {description && (
        <motion.p
          key={description}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.06 }}
          className="max-w-prose text-body-lg text-secondary"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}