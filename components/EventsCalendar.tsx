"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiClock, FiMapPin } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import { events, eventTypes, getEventCopy, type EventType } from "@/lib/events";

export default function EventsCalendar() {
  const locale = useLocale();
  const t = getEventCopy(locale);
  const [month, setMonth] = useState("2026-11");
  const [type, setType] = useState<EventType | "all">("all");
  const [day, setDay] = useState<string | null>(null);
  const [year, monthNumber] = month.split("-").map(Number);
  const offset = (new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const format = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
  const visible = events.filter(event => event.date.startsWith(month) && (type === "all" || event.type === type) && (!day || event.date === day));
  const changeMonth = (step: number) => {
    const date = new Date(Date.UTC(year, monthNumber - 1 + step, 1));
    setMonth(date.toISOString().slice(0, 7));
    setDay(null);
  };
  const reset = () => { setType("all"); setDay(null); setMonth("2026-11"); };

  return <>
    <div className="events-filters" role="group" aria-label={t.calendar}>
      <button type="button" aria-pressed={type === "all"} onClick={() => setType("all")}>{t.all}</button>
      {eventTypes.map(value => <button type="button" key={value} aria-pressed={type === value} onClick={() => setType(value)}>{t.types[value]}</button>)}
    </div>
    <div className="events-layout">
      <aside className="events-calendar" aria-label={t.calendar}>
        <div className="events-month"><button type="button" aria-label={t.previous} onClick={() => changeMonth(-1)}><FiChevronLeft /></button><h2 aria-live="polite">{format(`${month}-01`, { month: "long", year: "numeric" })}</h2><button type="button" aria-label={t.next} onClick={() => changeMonth(1)}><FiChevronRight /></button></div>
        <div className="events-days">
          {Array.from({ length: 7 }, (_, i) => <span className="events-weekday" key={`week-${i}`}>{format(`2026-11-${String(2 + i).padStart(2, "0")}`, { weekday: "short" })}</span>)}
          {Array.from({ length: offset }, (_, i) => <span key={`blank-${i}`} />)}
          {Array.from({ length: days }, (_, i) => {
            const date = `${month}-${String(i + 1).padStart(2, "0")}`;
            const count = events.filter(event => event.date === date && (type === "all" || event.type === type)).length;
            return <button type="button" key={date} className={count ? "has-event" : ""} aria-pressed={day === date} aria-label={`${format(date, { dateStyle: "long" })}, ${count} ${t.count}`} onClick={() => setDay(day === date ? null : date)}>{i + 1}{count > 0 && <i aria-hidden="true" />}</button>;
          })}
        </div>
        <button type="button" className="events-clear" onClick={() => setDay(null)}>{t.allDates}</button>
        <p>{t.timezone}</p>
      </aside>
      <div className="events-results">
        <p className="events-count" role="status">{visible.length} {t.count}{day && ` · ${format(day, { dateStyle: "long" })}`}</p>
        {visible.length === 0 && <div className="events-empty"><p>{t.empty}</p><button type="button" onClick={reset}>{t.reset}</button></div>}
        {visible.map(event => <article className={`event-card event-${event.type}`} key={event.id}>
          <div className="event-date"><strong>{event.date.slice(8)}</strong><span>{format(event.date, { month: "short" })}</span></div>
          <div className="event-copy"><div className="event-tags"><span>{t.types[event.type]}</span><span>{t.demo}</span></div><h2>{t.items[event.id].title}</h2><p>{t.items[event.id].text}</p>
            <div className="event-meta"><span><FiClock aria-hidden="true" /><time dateTime={`${event.date}T${event.time}:00+04:00`}>{event.time}</time> · {event.duration} {t.minutes}</span><span><FiMapPin aria-hidden="true" />{event.online ? t.online : t.campus}</span></div>
            <Link href="/contact" className="event-link">{t.inquiry}<FiArrowUpRight aria-hidden="true" /></Link>
          </div>
        </article>)}
      </div>
    </div>
  </>;
}
