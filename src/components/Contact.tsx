"use client";

import { Icon } from "@/components/icons";
import { useLanguage, ui } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

/**
 * Sayfanın en altındaki sade iletişim bandı: başlık, kısa açıklama,
 * logolu ve kısa adlı e-posta / GitHub / LinkedIn bağlantıları ve konum. Footer (telif satırı) da bu bandın içindedir.
 */
export function Contact({ profile }: { profile: Profile }) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <section
      id="iletisim"
      className="relative mt-10 scroll-mt-16 bg-[rgb(var(--band))] text-background [text-shadow:none]"
    >
      <div className="mx-auto max-w-[62rem] px-6 pb-10 pt-20 sm:px-10">
        <h2 className="font-serif text-[2.75rem] font-semibold leading-none">
          {t(ui.sections.contact.title)}
        </h2>
        <p className="mt-5 max-w-[30rem] text-lg italic leading-relaxed text-background/75">
          {t(ui.sections.contact.description)}
        </p>

        {/* E-posta, GitHub, LinkedIn: logo + kısa ad, tıklayınca doğrudan gider */}
        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
          {profile.socials.map((social) => {
            const isMail = social.href.startsWith("mailto:");
            return (
              <li key={social.href}>
                <a
                  href={social.href}
                  {...(isMail
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group inline-flex items-center gap-3 font-serif text-2xl transition-colors hover:text-background"
                >
                  <Icon
                    name={social.icon}
                    className="h-8 w-8 text-background/80 transition-colors group-hover:text-background"
                  />
                  <span className="underline decoration-background/30 decoration-1 underline-offset-[7px] transition-colors group-hover:decoration-background">
                    {t(social.label)}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-lg text-background/70">
          {t(profile.location)}
        </p>

        {/* Telif satırı */}
        <div className="mt-16 flex flex-col gap-1 border-t border-background/20 pt-6 text-base text-background/60 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-serif text-xl text-background/90">{profile.name}</p>
          <p>
            © {year}. {t(ui.misc.rights)}
          </p>
        </div>
      </div>
    </section>
  );
}
