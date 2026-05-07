"use client";

import { useLocale } from "@/lib/locale/useLocale";
import { supportedLocales, type Locale } from "@/lib/content/index";

type LocaleToggleProps = {
  variant?: "inline" | "menu";
};

const LABELS: Record<Locale, string> = {
  en: "EN",
  id: "ID",
};

export default function LocaleToggle({ variant = "inline" }: LocaleToggleProps) {
  const { locale, setLocale, t } = useLocale();

  const isMenu = variant === "menu";

  return (
    <div
      role="group"
      aria-label={t.locale.switchTo}
      className={`flex items-center ${isMenu ? "gap-2" : "gap-1.5"}`}
    >
      {supportedLocales.map((code, index) => {
        const active = code === locale;
        return (
          <span key={code} className="flex items-center">
            {index > 0 && (
              <span
                aria-hidden
                className={`mr-1.5 font-mono text-meta text-tertiary ${
                  isMenu ? "mr-2" : ""
                }`}
              >
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => setLocale(code)}
              aria-pressed={active}
              aria-label={
                code === "en" ? t.locale.english : t.locale.indonesian
              }
              className={`font-mono text-meta uppercase tracking-mono-wide transition-colors duration-200 focus-visible:outline-none focus-visible:text-primary ${
                active
                  ? "text-primary"
                  : "text-tertiary hover:text-secondary"
              }`}
            >
              {LABELS[code]}
            </button>
          </span>
        );
      })}
    </div>
  );
}