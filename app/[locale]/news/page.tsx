import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import News from "@/components/News";
import { localeAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.news" });
  return { title: t("title"), description: t("subtitle"), alternates: localeAlternates(locale, "/news") };
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <News fullPage />;
}
