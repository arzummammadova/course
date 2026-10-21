import { useTranslations } from "next-intl";
import Image from "next/image";
import MotionReveal from "./MotionReveal";
import "./Future.css";

function Decoration({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 100 90" fill="none" aria-hidden="true">
    <rect width="82" height="20" rx="1" fill="currentColor" />
    <rect x="15" y="30" width="60" height="20" rx="1" fill="currentColor" />
    <rect x="30" y="60" width="70" height="20" rx="1" fill="currentColor" />
  </svg>;
}

export default function Future() {
  const t = useTranslations("home.future");
  return (
    <section className="future-section w-full" aria-labelledby="future-title">
      <div className="future-bg"><div className="future-panel mx-auto w-[90%] max-w-[1280px]">
        <MotionReveal className="future-title" direction="left"><h2 id="future-title" className="section-title">{t("title")}<br />{t("titleEnd")}</h2></MotionReveal>
        <svg className="future-orbits" viewBox="0 0 440 120" fill="none" aria-hidden="true">
          <ellipse cx="204" cy="59" rx="220" ry="46" transform="rotate(3 204 59)" />
          <ellipse cx="180" cy="62" rx="188" ry="45" transform="rotate(-2 180 62)" />
          <ellipse cx="193" cy="60" rx="175" ry="43" transform="rotate(5 193 60)" />
        </svg>
        <Decoration className="future-decoration future-decoration-top" />
        <Decoration className="future-decoration future-decoration-right" />
        <Decoration className="future-decoration future-decoration-left" />
        <MotionReveal className="future-gallery" delay={0.15}>
          <div className="future-tile future-tile-one"><Image src="/media/study-group.jpg" alt={t("groupAlt")} fill sizes="(max-width: 700px) 42vw, 400px" /><span className="future-caption">{t("practice")}</span></div>
          <div className="future-tile future-tile-two"><Image src="/media/study-library.jpg" alt={t("libraryAlt")} fill sizes="(max-width: 700px) 42vw, 430px" /></div>
          <div className="future-tile future-tile-three">
            <video controls playsInline preload="none" poster="/media/learning-poster.jpg" aria-label={t("videoLabel")}>
              <source src="/media/learning.mp4" type="video/mp4" />
              <a href="/media/learning.mp4">{t("videoLabel")}</a>
            </video>
          </div>
          <div className="future-tile future-tile-four"><Image src="/media/study-campus.jpg" alt={t("campusAlt")} fill sizes="(max-width: 700px) 42vw, 380px" /><span className="future-caption">{t("together")}</span></div>
        </MotionReveal>
      </div>
    </div></section>
  );
}
