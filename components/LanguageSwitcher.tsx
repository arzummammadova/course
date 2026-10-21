"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { FiChevronDown } from "react-icons/fi";
import { AZ, GB, RU } from "country-flag-icons/react/3x2";
import { routing, type Locale } from "@/i18n/routing";

const flags = { az: AZ, en: GB, ru: RU } as const;
const names: Record<Locale, string> = { az: "Azərbaycan", en: "English", ru: "Русский" };

function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const F = flags[locale];
  return <F title={names[locale]} className={`h-4 w-6 rounded-[3px] shadow-sm ring-1 ring-black/10 ${className}`} />;
}

export default function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const change = (next: Locale) => {
    setOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("language")}: ${names[locale]}`}
        className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-medium text-dark hover:text-primary"
      >
        <Flag locale={locale} />
        <FiChevronDown size={14} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/5">
          {routing.locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                onClick={() => change(l)}
                className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm hover:bg-surface ${l === locale ? "font-semibold text-primary" : "text-dark"}`}
              >
                <Flag locale={l} />
                {names[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
