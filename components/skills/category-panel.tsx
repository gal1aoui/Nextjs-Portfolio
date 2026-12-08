"use client";

import { useTranslation } from "@/i18n/client";

import SkillGrid from "./skill-card";
import { skillIcons } from "./skill-icons";
import { skillsData, type SkillCategoryId } from "./skills-data";
import { Skill } from "./type";

/** The skill cards of one category, with their descriptions as tooltips. */
export default function SkillCategoryPanel({
  categoryId,
}: {
  categoryId: SkillCategoryId;
}) {
  const { t } = useTranslation("skills");
  const skills: Skill[] = skillsData[categoryId].map((entry) => ({
    id: entry.id,
    name: entry.nameKey ? t(entry.nameKey) : entry.name,
    description: t(entry.translationKey),
    icon: skillIcons[entry.id],
  }));

  return <SkillGrid skills={skills} />;
}
