import Image from "next/image";
import { FiClock, FiPlus } from "react-icons/fi";
import { useTranslations } from "next-intl";
import MotionReveal from "./MotionReveal";
import { Link } from "@/i18n/navigation";
import { posts } from "@/lib/news";
import "./News.css";

export default function News({ fullPage = false }: { fullPage?: boolean }) {
  const t = useTranslations("home.news");
  const Heading = fullPage ? "h1" : "h2";
  return (
    <section id="news" className="news-section" aria-labelledby="news-title">
      <div className="news-inner">
        <MotionReveal className="news-heading">
          {/* <span>Container Academy</span> */}
          <Heading id="news-title" className="section-title">{t("title")}</Heading>
          <p>{t("subtitle")}</p>
        </MotionReveal>
        <div className="news-grid">
          {(fullPage ? posts : posts.slice(0, 3)).map(({ id, key, image, tone, date }, index) => (
            <MotionReveal as="article" className="news-card" delay={index * .09} key={key}>
              <Link href={`/news/${id}`} className="news-card-link">
              <div className={`news-cover news-cover-${tone}`}>
                <Image src={image} alt={t(`${key}.imageAlt`)} fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 390px" />
                <div className="news-cover-shade" />
                <span className="news-category">{t(`${key}.category`)}</span>
                <h3>{t(`${key}.title`)}</h3>
                <svg viewBox="0 0 170 300" fill="none" aria-hidden="true"><path d="M162-5C49 62 31 212 123 308M139-5C27 77 24 207 99 308M111-4C15 83 15 212 73 308" /></svg>
              </div>
              <div className="news-meta"><span><FiClock aria-hidden="true" />{t(`${key}.readTime`)}</span><time dateTime={date}>{t(`${key}.date`)}</time></div>
              <h4>{t(`${key}.title`)}</h4>
              <p>{t(`${key}.text`)}</p>
              </Link>
            </MotionReveal>
          ))}
        </div>
        {!fullPage && <MotionReveal className="news-more" delay={.18}>
          <Link href="/news"><span><FiPlus aria-hidden="true" /></span>{t("more")}</Link>
        </MotionReveal>}
      </div>
    </section>
  );
}
