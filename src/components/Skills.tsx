"use client";

import { Section, SectionHeading } from "@/components/SectionHeading";
import { useLanguage, ui } from "@/lib/i18n";
import type { SkillCategory } from "@/lib/types";

export function Skills({ skills }: { skills: SkillCategory[] }) {
  const { t } = useLanguage();

  return (
    <Section id="yetenekler">
      <SectionHeading
        title={t(ui.sections.skills.title)}
        description={t(ui.sections.skills.description)}
      />

      <dl className="divide-y divide-border">
        {skills.map((group) => (
          <div key={group.category.en} className="grid gap-x-10 gap-y-1 py-4 sm:grid-cols-[11rem_1fr]">
            <dt className="font-serif text-xl font-semibold text-foreground">
              {t(group.category)}
            </dt>
            <dd className="text-base text-foreground">
              {group.items.map((item) => t(item)).join(", ")}
              {group.note ? (
                <span className="mt-1 block text-base italic text-muted-foreground">
                  {t(group.note)}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
