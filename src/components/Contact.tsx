"use client";

import { useState, type FormEvent } from "react";
import { SocialLinks } from "@/components/SocialLinks";
import { MailIcon, MapPinIcon } from "@/components/icons";
import { useLanguage, ui } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

/**
 * Sayfanın en altında, tüm genişliği kaplayan koyu mürekkep renkli iletişim
 * bandı. Footer (telif satırı) da bu bandın içindedir.
 *
 * Statik export'ta sunucu tarafı form işleyici bulunmadığından, form
 * kullanıcının e-posta istemcisini `mailto:` ile açar.
 *
 * Gerçek bir backend istersen (ör. Formspree, Web3Forms, Netlify Forms):
 *   1. handleSubmit içindeki mailto mantığını kaldır.
 *   2. <form>'a action="https://formspree.io/f/XXXX" method="POST" ekle.
 */
export function Contact({ profile }: { profile: Profile }) {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);
  const year = new Date().getFullYear();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`${t(ui.contact.subject)} — ${name}`);
    const body = encodeURIComponent(
      `${t(ui.contact.nameField)}: ${name}\n${t(
        ui.contact.emailField
      )}: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  // Basılı form gibi: kutu yok, yalnızca alt çizgi.
  const fieldClass =
    "w-full border-0 border-b border-background/35 bg-transparent px-0 py-2 text-lg text-background transition-colors placeholder:italic placeholder:text-background/50 hover:border-background/60 focus:border-background focus:outline-none focus:ring-0";
  const labelClass = "small-caps block text-base text-background/75";

  const otherSocials = profile.socials.filter(
    (s) => !s.href.startsWith("mailto:")
  );

  return (
    <section
      id="iletisim"
      className="relative mt-10 scroll-mt-16 bg-black text-background [text-shadow:none]"
    >
      <div className="mx-auto max-w-[62rem] px-6 pb-10 pt-20 sm:px-10">
        <div className="grid gap-14 md:grid-cols-[1fr_1.15fr] md:gap-20">
          {/* Sol: başlık ve doğrudan iletişim bilgileri */}
          <div>
            <h2 className="font-serif text-[2.75rem] font-semibold leading-none">
              {t(ui.sections.contact.title)}
            </h2>
            <p className="mt-5 max-w-[24rem] text-lg italic leading-relaxed text-background/75">
              {t(ui.sections.contact.description)}
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-3">
                <MailIcon className="mt-1.5 h-5 w-5 flex-none text-background/60" />
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-serif text-2xl underline decoration-background/30 decoration-1 underline-offset-[7px] transition-colors hover:decoration-background"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-lg text-background/85">
                <MapPinIcon className="h-5 w-5 flex-none text-background/60" />
                {t(profile.location)}
              </li>
            </ul>

            {otherSocials.length > 0 ? (
              <SocialLinks links={otherSocials} className="mt-6" />
            ) : null}
          </div>

          {/* Sağ: alt çizgili form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  {t(ui.contact.nameField)}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={fieldClass}
                  placeholder={t(ui.contact.namePlaceholder)}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  {t(ui.contact.emailField)}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={fieldClass}
                  placeholder={t(ui.contact.emailPlaceholder)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                {t(ui.contact.messageField)}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className={`${fieldClass} resize-y`}
                placeholder={t(ui.contact.messagePlaceholder)}
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center border border-background bg-background px-6 py-3 text-lg text-foreground transition-colors hover:bg-transparent hover:text-background"
            >
              {t(ui.contact.submit)}
            </button>

            {sent ? (
              <p role="status" className="text-base text-background/75">
                {t(ui.contact.sentPrefix)}{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-background underline underline-offset-4"
                >
                  {profile.email}
                </a>
                {t(ui.contact.sentSuffix)}
              </p>
            ) : null}
          </form>
        </div>

        {/* Telif satırı */}
        <div className="mt-20 flex flex-col gap-1 border-t border-background/20 pt-6 text-base text-background/60 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-serif text-xl text-background/90">{profile.name}</p>
          <p>
            © {year}. {t(ui.misc.rights)}
          </p>
        </div>
      </div>
    </section>
  );
}
