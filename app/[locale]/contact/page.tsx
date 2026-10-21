import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "contact", "/contact");
}

export default function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("contact");

  const cards = [
    { Icon: FiMapPin, label: t("address"), value: t("addressValue") },
    { Icon: FiPhone, label: t("phone"), value: "+994 12 310 0113" },
    { Icon: FiMail, label: t("email"), value: "info@containeracademy.az" },
    { Icon: FiClock, label: t("hours"), value: t("hoursValue") },
  ];

  return (
    <>
    <section className="mx-auto w-[90%] max-w-[1280px] pt-10">
      <h1 className="text-4xl font-extrabold">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-dark/70">{t("subtitle")}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          <h2 className="sr-only">{t("infoTitle")}</h2>
          {cards.map(({ Icon, ...c }) => (
            <div key={c.label} className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon size={20} /></div>
              <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{c.label}</p>
              <p className="mt-1 font-medium">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8 lg:col-span-3">
          <h2 className="sr-only">{t("formTitle")}</h2>
          <ContactForm />
        </div>
      </div>
    </section>
    <Faq />
    </>
  );
}
