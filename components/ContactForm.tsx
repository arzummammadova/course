"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { FiCheck, FiSend } from "react-icons/fi";

type Fields = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (v: Fields): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = t("errors.name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = t("errors.email");
    if (v.phone && !/^\+?[\d\s()-]{7,20}$/.test(v.phone)) e.phone = t("errors.phone");
    if (v.message.trim().length < 10) e.message = t("errors.message");
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSent(true);
      setValues(empty);
    }
  };

  const set = (k: keyof Fields) => (ev: { target: { value: string } }) =>
    setValues((prev) => ({ ...prev, [k]: ev.target.value }));

  const input =
    "mt-1 w-full rounded-lg border border-black/10 bg-surface px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent "><FiCheck size={26} /></div>
        <h2 className="mt-4 text-xl font-bold">{t("successTitle")}</h2>
        <p className="mt-2 text-dark/70">{t("successText")}</p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-primary">
          {t("again")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          {t("name")}
          <input className={input} value={values.name} onChange={set("name")} />
          {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="text-sm font-medium">
          {t("email")}
          <input type="email" className={input} value={values.email} onChange={set("email")} />
          {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
        </label>
      </div>
      <label className="text-sm font-medium">
        {t("phone")}
        <input type="tel" className={input} value={values.phone} onChange={set("phone")} placeholder="+994" />
        {errors.phone && <span className="mt-1 block text-xs text-red-600">{errors.phone}</span>}
      </label>
      <label className="text-sm font-medium">
        {t("message")}
        <textarea rows={5} className={input} value={values.message} onChange={set("message")} />
        {errors.message && <span className="mt-1 block text-xs text-red-600">{errors.message}</span>}
      </label>
      <button type="submit" className="inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-dark hover:brightness-95">
        {t("submit")}
        <FiSend size={16} />
      </button>
    </form>
  );
}
