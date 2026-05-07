import { en } from "./en";
import { id } from "./id";

export type Locale = "en" | "id";

export const dictionaries = { en, id } as const;

export const defaultLocale: Locale = "en";
export const supportedLocales: readonly Locale[] = ["en", "id"] as const;

export type Dictionary = typeof en;