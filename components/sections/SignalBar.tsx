"use client";

import { useLocale } from "@/lib/locale/useLocale";

export default function SignalBar() {
  const { t } = useLocale();
  const signalBar = t.signalBar;

  return (
    <section
      aria-label="Current status"
      className="border-y border-subtle bg-canvas-subtle"
    >
      <div className="container-editorial">
        <dl className="grid grid-cols-1 divide-y divide-subtle md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {signalBar.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline gap-4 py-4 sm:py-5 md:flex-col md:items-start md:gap-2 md:px-6 md:py-8 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <dt className="w-24 shrink-0 font-mono text-meta uppercase tracking-mono-wide text-tertiary md:w-auto">
                {item.label}
              </dt>
              <dd className="text-body-sm font-medium text-primary">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}