"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { FiSend, FiMenu, FiX } from "react-icons/fi";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { navItems } from "./navItems";
import "./Header.css";


export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]) && !href.includes("#");

  return (
    <header className="sticky top-0 z-40 pt-4">
      <div className="mx-auto w-[90%] max-w-[1280px]"><div className="rounded-2xl bg-white px-5 py-3 shadow-[0_4px_24px_rgba(15,56,135,0.06)]">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label={t("home")} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label={t("mainNav")} className="hidden items-center gap-4 xl:gap-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm font-semibold transition-colors hover:text-primary ${isActive(item.href) ? "text-primary" : "text-dark"}`}
              >
                <span className="header-nav-label">{t(item.key)}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <LanguageSwitcher />
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-dark transition hover:brightness-95 sm:inline-flex"
            >
              {t("apply")}
              <FiSend size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={t("menu")}
              aria-expanded={open}
              className="rounded-lg p-2 text-dark hover:bg-surface lg:hidden"
            >
              {open ? <FiX size={22} aria-hidden="true" /> : <FiMenu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label={t("mainNav")} className="mt-3 flex flex-col gap-1 border-t border-black/5 pt-3 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold hover:bg-surface ${isActive(item.href) ? "text-primary" : "text-dark"}`}
              >
                <span className="header-nav-label">{t(item.key)}</span>
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-dark sm:hidden"
            >
              {t("apply")}
              <FiSend size={16} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </div></header>
  );
}
