import { LabelledList } from '@/shared/ui/molecules/LabelledList';
import type { SoftSkill } from '../../types';

interface SoftSkillListProps {
  skills: SoftSkill[];
}

/** Soft skills: one row per skill, its name beside a short description. */
export function SoftSkillList({ skills }: SoftSkillListProps) {
  return (
    <LabelledList
      items={skills.map((skill) => ({ label: skill.label, content: skill.description }))}
    />
  );
}
