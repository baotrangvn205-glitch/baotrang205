export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export const localeLabels: Record<Locale, { short: string; long: string; og: string }> = {
  vi: { short: "VI", long: "Tiếng Việt", og: "vi_VN" },
  en: { short: "EN", long: "English", og: "en_US" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://baotrang205.vercel.app").replace(/\/$/, "");
