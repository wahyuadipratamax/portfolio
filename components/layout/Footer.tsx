"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale/useLocale";

export default function Footer() {
  const { t } = useLocale();
  const footer = t.footer;

  return (
    <footer
      aria-label="Site footer"
      className="border-t border-subtle bg-canvas py-12 md:py-16"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <div className="col-span-12 md:col-span-6">
            <div className="flex flex-col gap-1">
              <span className="text-body-sm font-medium text-primary">
                {footer.name}
              </span>
              <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                {footer.role}
              </span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 md:text-right">
            <dl className="flex flex-col gap-2 md:items-end">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <dt className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                  {footer.builtWith}
                </dt>
                <dd className="font-mono text-meta text-secondary">
                  {footer.stack}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <dt className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                  {footer.typesetIn}
                </dt>
                <dd className="font-mono text-meta text-secondary">
                  {footer.typeface}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <dt className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                  {footer.lastUpdatedLabel}
                </dt>
                <dd className="font-mono text-meta text-secondary">
                  {footer.lastUpdated}
                </dd>
              </div>
            </dl>
          </div>

          <div className="col-span-12 mt-4 border-t border-subtle pt-8 md:mt-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-baseline">
              <span className="font-mono text-meta uppercase tracking-mono-wide text-tertiary">
                © {new Date().getFullYear()} {footer.name}
              </span>
              <Link
                href="#"
                className="font-mono text-meta uppercase tracking-mono-wide text-tertiary transition-colors duration-200 hover:text-primary"
              >
                {footer.backToTop} ↑
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}