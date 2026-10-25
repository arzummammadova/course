import type { Metadata } from "next";
import { Manrope, Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContainerAI from "@/components/ContainerAI";
import LiquidCursor from "@/components/LiquidCursor";
import { SITE_URL, SITE_NAME, localeAlternates } from "@/lib/seo";
import "../globals.css";
import "@/components/SectionTitle.css";
import "@/components/Base.css";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

// Cyrillic fallback (Poppins has no Cyrillic glyphs)
const manrope = Manrope({
  subsets: ["cyrillic"],
  variable: "--font-manrope",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s | ${SITE_NAME}` },
    description: t("description"),
    keywords: t("keywords").split(",").map((k) => k.trim()),
    applicationName: SITE_NAME,
    alternates: localeAlternates(locale),
    openGraph: { type: "website", siteName: SITE_NAME, title: t("title"), description: t("description"), url: `/${locale}` },
    twitter: { card: "summary_large_image", title: t("title"), description: t("description") },
    robots: { index: true, follow: true },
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
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${poppins.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <NextIntlClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ContainerAI />
          <LiquidCursor />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
