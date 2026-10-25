import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FaFacebookF, FaWhatsapp, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiPhone, FiMapPin, FiMail } from "react-icons/fi";

const socials = [
  { name: "Facebook", Icon: FaFacebookF, href: "#" },
  { name: "WhatsApp", Icon: FaWhatsapp, href: "#" },
  { name: "Instagram", Icon: FaInstagram, href: "#" },
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "#" },
  { name: "YouTube", Icon: FaYoutube, href: "#" },
];

const columns = [
  { key: "col1", links: [["l1", "/"], ["l2", "/"], ["l3", "/"], ["l4", "/"]] },
  { key: "col2", links: [["l1", "/#corporate"], ["l2", "/#corporate"], ["l3", "/#corporate"]] },
  { key: "col3", links: [["l1", "/#courses"], ["l2", "/#courses"], ["l3", "/#courses"], ["l4", "/#courses"], ["l5", "/#courses"]] },
  { key: "col4", links: [["l1", "/#news"], ["l2", "/events"], ["l3", "/#news"]] },
  { key: "col5", links: [["l1", "/contact"], ["l2", "/contact"], ["l3", "/faq"]] },
] as const;

export default function Footer() {
  const t = useTranslations("footer");

  const cards = [
    { Icon: FiPhone, label: t("phoneLabel"), value: "+994 12 310 0113", href: "tel:+994123100113" },
    { Icon: FiMapPin, label: t("addressLabel"), value: t("address") },
    { Icon: FiMail, label: t("mailLabel"), value: "info@containeracademy.az", href: "mailto:info@containeracademy.az" },
  ];

  return (
    <footer className="mt-20 ">
      <div className="w-full rounded-t-[40px] bg-[#1B1B1B] pt-12 pb-6 text-white"><div className="mx-auto w-[90%] max-w-[1280px]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Link href="/" aria-label="Container Academy">
            <svg width="80" height="36" viewBox="0 0 39 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="9.75" y="18" width="29.25" height="6" rx="2" fill="#FFFFFF" />
              <rect x="4.875" y="9" width="19.5" height="6" rx="2" fill="#FFFFFF" />
              <rect width="29.25" height="6" rx="2" fill="#FFFFFF" />
            </svg>
          </Link>
          <div className="flex items-center gap-5">
            {socials.map(({ name, Icon, href }) => (
              <a key={name} href={href} aria-label={t("social", { name })} className="text-white transition hover:text-accent">
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.4fr_1fr]">
          {cards.map(({ Icon, label, value, href }) => {
            const body = (
              <>
                <Icon size={24} className="shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#9CA3AF]">{label}</p>
                  <p className="mt-1 text-[13px] text-white">{value}</p>
                </div>
              </>
            );
            const cls = "flex items-center gap-4 rounded-lg border border-[#2A2A2A] bg-[#1F1F1F] px-5 py-4";
            return href ? (
              <a key={label} href={href} className={`${cls} transition hover:border-[#3A3A3A]`}>{body}</a>
            ) : (
              <div key={label} className={cls}>{body}</div>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {columns.map((col) => (
            <div key={col.key}>
              <h2 className="text-[15px] font-semibold text-white">{t(`columns.${col.key}.title`)}</h2>
              <ul className="mt-4 space-y-1.5">
                {col.links.map(([lk, href]) => (
                  <li key={lk}>
                    <Link href={href} className="text-[13px] leading-snug text-white transition hover:text-accent">
                      {t(`columns.${col.key}.links.${lk}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-[#3A3A3A] pt-6">
          <p className="text-center text-xs text-white">{t("copyright")}</p>
        </div>
      </div>
    </div></footer>
  );
}
