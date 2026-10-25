import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getEventCopy } from "@/lib/events";
import { localeAlternates, SITE_NAME, SITE_URL } from "@/lib/seo";
import EventsCalendar from "@/components/EventsCalendar";
import "./events.css";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getEventCopy(locale);
  return { title: t.calendar, description: t.description, alternates: localeAlternates(locale, "/events"), openGraph: { title: `${t.calendar} | ${SITE_NAME}`, description: t.description, url: `/${locale}/events`, type: "website" }, twitter: { card: "summary", title: t.calendar, description: t.description } };
}

export default async function EventsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = getEventCopy(locale);
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: t.calendar, description: t.description, url: `${SITE_URL}/${locale}/events`, inLanguage: locale };
  return <div className="events-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <header className="events-heading"><span>Container Academy · {t.nav}</span><h1>{t.title}</h1><p>{t.description}</p></header>
    <p className="events-notice">{t.notice}</p>
    <EventsCalendar />
    <section className="events-community"><div><h2>{t.community}</h2><p>{t.communityText}</p></div><Link href="/contact">{t.contact} ↗</Link></section>
  </div>;
}
