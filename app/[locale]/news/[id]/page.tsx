import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { posts, getPost } from "@/lib/news";
import { localeAlternates } from "@/lib/seo";
import "@/components/News.css";

type Props = { params: Promise<{ locale: string; id: string }> };

export function generateStaticParams() {
  return posts.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const post = getPost(id);
  if (!post) notFound();
  const t = await getTranslations({ locale, namespace: "home.news" });
  return { title: t(`${post.key}.title`), description: t(`${post.key}.text`), alternates: localeAlternates(locale, `/news/${id}`) };
}

export default async function NewsDetailPage({ params }: Props) {
  const { locale, id } = await params;
  const post = getPost(id);
  if (!post) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("home.news");
  return (
    <article className="news-detail">
      <Link href="/news" className="news-back">← {t("back")}</Link>
      <header>
        <span className="news-detail-category">{t(`${post.key}.category`)}</span>
        <h1>{t(`${post.key}.title`)}</h1>
        <div className="news-meta"><time dateTime={post.date}>{t(`${post.key}.date`)}</time><span>{t(`${post.key}.readTime`)}</span></div>
      </header>
      <Image className="news-detail-image" src={post.image} alt={t(`${post.key}.imageAlt`)} width={1200} height={720} sizes="(max-width: 950px) 90vw, 900px" priority />
      <div className="news-detail-body">
        <p className="news-detail-intro">{t(`${post.key}.text`)}</p>
        {t(`${post.key}.body`).split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </article>
  );
}
