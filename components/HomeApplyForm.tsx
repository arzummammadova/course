"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

export default function HomeApplyForm({ courseTitle = "" }: { courseTitle?: string }) {
  const t = useTranslations("home.application.form");
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setSent(true);
  }

  if (sent) {
    return <div className="home-form-success" role="status"><span>✓</span><strong>{t("success")}</strong><button type="button" onClick={() => setSent(false)}>{t("again")}</button></div>;
  }

  return (
    <form className="home-apply-form" onSubmit={submit}>
      <h3>{t("title")}</h3>
      <div className="home-form-row">
        <label><span>{t("name")}</span><input name="name" placeholder={t("name")} required minLength={2} /></label>
        <label><span>{t("surname")}</span><input name="surname" placeholder={t("surname")} required minLength={2} /></label>
      </div>
      <label><span>{t("phone")}</span><input name="phone" type="tel" placeholder={t("phone")} required pattern="[+0-9 ()-]{7,20}" /></label>
      <label><span>{t("course")}</span><input name="course" placeholder={t("course")} defaultValue={courseTitle} required /></label>
      <button type="submit">{t("submit")}</button>
    </form>
  );
}
