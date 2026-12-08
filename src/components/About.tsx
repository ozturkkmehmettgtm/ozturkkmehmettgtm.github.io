"use client";

import { Section, SectionHeading } from "@/components/SectionHeading";
import { useLanguage, ui } from "@/lib/i18n";
import type { AboutContent, Localized } from "@/lib/types";

export function About({
  about,
  hobbies,
}: {
  about: AboutContent;
  hobbies: Localized[];
}) {
  const { t } = useLanguage();

  return (
    <Section id="hakkimda">
      <SectionHeading title={t(ui.sections.about.title)} />

      <div className="max-w-[44rem] space-y-5">
        {about.paragraphs.map((paragraph, i) => (
          <p
            key={i}
            className={`text-pretty text-foreground ${
              i === 0
                ? "font-serif text-[1.3rem] font-medium leading-[1.45] sm:text-[1.55rem]"
                : "text-[1.0625rem] leading-[1.8]"
            }`}
          >
            {t(paragraph)}
          </p>
        ))}
      </div>


      <dl className="mt-14 grid grid-cols-3 gap-6">
        {about.highlights.map((item) => (
          <div
            key={item.label.en}
            className="flex flex-col-reverse gap-2 border-t-2 border-foreground pt-5"
          >
            <dt className="text-[1.0625rem] italic leading-snug text-muted-foreground">
              {t(item.label)}
            </dt>
            <dd className="font-serif text-[3.5rem] font-semibold leading-none text-foreground sm:text-[4.25rem]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {hobbies.length > 0 ? (
        <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="small-caps text-base text-foreground">
            {t(ui.sections.hobbies.title)}
          </span>
          <span className="text-[1.0625rem] italic text-foreground">
            {hobbies.map((h) => t(h)).join(", ")}
          </span>
        </p>
      ) : null}
    </Section>
  );
}
