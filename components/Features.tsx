import { useTranslations } from "next-intl";
import { FiTool, FiUsers, FiBriefcase, FiArrowUpRight } from "react-icons/fi";
import "./Features.css";
import MotionReveal from "./MotionReveal";

const features = [
  { key: "f1", Icon: FiTool, number: "01" },
  { key: "f2", Icon: FiUsers, number: "02" },
  { key: "f3", Icon: FiBriefcase, number: "03" },
] as const;

export default function Features() {
  const t = useTranslations("home.features");
  return (
    <section id="corporate" className="features-section" aria-labelledby="features-title">
      <div className="features-inner">
        <MotionReveal className="features-heading">
          <div>
            {/* <span className="features-kicker">Container Academy</span> */}
            <h2 id="features-title" className="section-title">{t("titleStart")} <span>{t("titleAccent")}</span></h2>
          </div>
          <p>{t("subtitle")}</p>
        </MotionReveal>
        <div className="features-grid">
          {features.map(({ key, Icon, number }) => (
            <MotionReveal as="article" className="feature-card" delay={Number(number) * 0.08} key={key}>
              <div className="feature-card-top">
                <span className="feature-icon"><Icon aria-hidden="true" /></span>
                <span className="feature-number">{number}</span>
              </div>
              <h3>{t(`${key}.title`)}</h3>
              <p>{t(`${key}.text`)}</p>
              <span className="feature-arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
