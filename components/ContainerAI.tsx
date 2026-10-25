"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import "./ContainerAI.css";

const copy = {
  az: { prompt: "Sualın var?", title: "Haradan başlayaq?", intro: "Container Academy ilə tanış ol. Maraqlı olan mövzunu seç.", courses: "Kursları kəşf et", faq: "Suallara cavab tap", contact: "Məsləhətçi ilə əlaqə", close: "Bağla" },
  en: { prompt: "Any questions?", title: "Where shall we start?", intro: "Discover Container Academy. Choose a topic to explore.", courses: "Explore courses", faq: "Find answers", contact: "Contact an advisor", close: "Close" },
  ru: { prompt: "Есть вопросы?", title: "С чего начнём?", intro: "Познакомьтесь с Container Academy. Выберите интересующую тему.", courses: "Посмотреть курсы", faq: "Найти ответы", contact: "Связаться с консультантом", close: "Закрыть" },
};

function LiquidMark() {
  return <span className="container-ai-orb" aria-hidden="true"><span /><i /></span>;
}

export default function ContainerAI() {
  const locale = useLocale();
  const t = copy[locale as keyof typeof copy] ?? copy.az;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const onOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  return (
    <div className="container-ai" ref={root}>
      {open && <section id="container-ai-panel" className="container-ai-panel" role="dialog" aria-labelledby="container-ai-title">
        <div className="container-ai-panel-top"><span>Container AI</span><button ref={closeButton} type="button" aria-label={t.close} onClick={() => { setOpen(false); trigger.current?.focus(); }}><FiX size={19} /></button></div>
        <LiquidMark />
        <h2 id="container-ai-title">{t.title}</h2>
        <p>{t.intro}</p>
        <div className="container-ai-actions">
          {([ ["/#courses", t.courses], ["/faq", t.faq], ["/contact", t.contact] ] as const).map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}<FiArrowUpRight aria-hidden="true" /></Link>)}
        </div>
      </section>}
      <button ref={trigger} type="button" className="container-ai-trigger" aria-expanded={open} aria-controls={open ? "container-ai-panel" : undefined} aria-label={`Container AI — ${t.prompt}`} onClick={() => setOpen(!open)}>
        <LiquidMark />
        <span className="container-ai-label"><strong>Container AI</strong><span>{t.prompt}</span></span>
        <span className="container-ai-glint" aria-hidden="true" />
      </button>
    </div>
  );
}
