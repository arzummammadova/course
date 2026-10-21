import "./Hero.css";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import MotionReveal from "./MotionReveal";

function Blocks({ className }: { className: string }) {
  return (
    <svg className={className} width="183" height="122" viewBox="0 0 183 122" fill="none" aria-hidden="true">
      <rect x="45.75" y="91.5" width="137.25" height="30.5" rx="2" fill="currentColor" fillOpacity=".27" />
      <rect x="22.875" y="45.75" width="91.5" height="30.5" rx="2" fill="currentColor" fillOpacity=".27" />
      <rect width="137.25" height="30.5" rx="2" fill="currentColor" fillOpacity=".27" />
    </svg>
  );
}

export default function Hero() {
  const t = useTranslations("home.hero");

  return (
    <section className="academy-hero" aria-labelledby="hero-title">
      <Blocks className="hero-blocks hero-blocks-outside-left" />
      <Blocks className="hero-blocks hero-blocks-outside-right" />
      <div className="mx-auto w-[90%] max-w-[1280px]"><div className="hero-stage">
        <div className="hero-panel">
          <svg className="hero-curve hero-curve-top" viewBox="0 0 455 479" fill="none" aria-hidden="true">
            <path d="M0.368652 1.45399C317.869 81.954 457.369 83.954 452.869 478.454" strokeWidth="3" stroke="#598CF1" />
          </svg>
          <svg className="hero-curve hero-curve-bottom" viewBox="0 0 247 125" fill="none" aria-hidden="true">
            <path d="M246.301 122.746C119.275 118.418 58.854 101.071 1.30111 0.746399" strokeWidth="3" stroke="#598CF1" />
          </svg>
          <Blocks className="hero-blocks hero-blocks-center" />
          <Blocks className="hero-blocks hero-blocks-top" />
          <Blocks className="hero-blocks hero-blocks-bottom" />
        </div>
        <MotionReveal className="hero-copy" direction="left">
          <p className="hero-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" /><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            {t("badge")}
          </p>
          <h1 id="hero-title">
            {t("titleFirst")}
            <br />
            <span>{t("titleSecond")}</span>
          </h1>
          <p className="hero-subtitle">{t("subtitle")}</p>
        </MotionReveal>
        <div className="hero-student">
          <Image src="/telebe.png" alt={t("imageAlt")} width={1066} height={1118} priority sizes="(max-width: 700px) 85vw, 47vw" />
        </div>
        <MotionReveal className="hero-consultation" direction="right" delay={0.2}>
          <p>{t.rich("consultation", { link: (chunks) => <Link href="/contact">{chunks}</Link> })}</p>
          <Link href="/contact" className="hero-button">
            {t("cta")}
            <span aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </Link>
        </MotionReveal>
      </div></div>
    </section>
  );
}
