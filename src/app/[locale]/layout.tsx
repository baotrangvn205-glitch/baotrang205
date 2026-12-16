import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, localeLabels, locales, siteUrl, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#f6f7fb",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const url = `${siteUrl}/${locale}`;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s | ${t.footer.rights}` },
    description: t.meta.description,
    keywords: t.meta.keywords,
    authors: [{ name: "Nguyễn Thị Bảo Trang", url }],
    creator: "Nguyễn Thị Bảo Trang",
    alternates: {
      canonical: url,
      languages: {
        vi: `${siteUrl}/vi`,
        en: `${siteUrl}/en`,
        "x-default": `${siteUrl}/vi`,
      },
    },
    openGraph: {
      type: "profile",
      url,
      siteName: t.footer.rights,
      title: t.meta.title,
      description: t.meta.description,
      locale: localeLabels[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeLabels[l].og),
      firstName: "Bảo Trang",
      lastName: "Nguyễn Thị",
      gender: "female",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    formatDetection: { telephone: false },
    category: "portfolio",
  };
}

function personJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      name: locale === "vi" ? "Nguyễn Thị Bảo Trang" : "Nguyen Thi Bao Trang",
      alternateName: ["Bảo Trang", "Bao Trang"],
      jobTitle: "Marketing Executive",
      description: t.meta.description,
      image: `${siteUrl}/images/bao-trang.webp`,
      email: `mailto:${t.contact.email}`,
      telephone: t.contact.phone.replace(/\s/g, ""),
      address: { "@type": "PostalAddress", addressLocality: "Ho Chi Minh City", addressCountry: "VN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: t.about.education.school },
      knowsAbout: ["Social media marketing", "Content marketing", "Copywriting", "Short-form video", "SEO", "Canva", "CapCut"],
      knowsLanguage: ["vi", "en"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
        {children}
      </body>
    </html>
  );
}
