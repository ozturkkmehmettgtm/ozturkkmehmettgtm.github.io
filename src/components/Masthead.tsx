"use client";

import Image from "next/image";
import { DownloadIcon } from "@/components/icons";
import { useLanguage, ui } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

/**
 * Antetli kâğıt gibi sayfa başlığı: paspartulu sepya fotoğraf, isim,
 * unvan, kısa tanıtım ve iletişim satırı. Altında çift çizgi.
 */
export function Masthead({ profile }: { profile: Profile }) {
  const { t } = useLanguage();

  return (
    <div
      id="top"
      className="grid items-center gap-10 border-b-[3px] border-foreground pb-14 pt-14 sm:pt-20 md:grid-cols-[1fr_auto] md:gap-14"
    >
      <div>
        <h1 className="font-serif text-[3.5rem] font-semibold leading-[1] text-foreground sm:text-[4.75rem]">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl italic text-muted-foreground">{t(profile.title)}</p>
        <p className="mt-5 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.7] text-foreground">
          {t(profile.tagline)}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[1.0625rem]">
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 border border-foreground bg-foreground px-4 py-2 text-background transition-colors hover:bg-white hover:text-foreground"
          >
            <DownloadIcon className="h-4 w-4" />
            {t(ui.hero.downloadCv)}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-foreground underline decoration-border decoration-1 underline-offset-[6px] hover:decoration-accent"
          >
            {profile.email}
          </a>
          <span className="text-muted-foreground">{t(profile.location)}</span>
        </div>
      </div>

      {/* Fotoğraf: yuvarlak, açık kâğıt halkası */}
      <figure className="order-first w-fit rounded-full border border-border p-1.5 md:order-none md:justify-self-end">
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={176}
          height={176}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36"
        />
      </figure>
    </div>
  );
}
