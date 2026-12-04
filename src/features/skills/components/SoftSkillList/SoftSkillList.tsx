import { LabelledList } from '@/shared/ui/molecules/LabelledList';
import type { SoftSkill } from '../../types';

/** Soft skills: one row per skill, its name beside a short description. */
export function SoftSkillList({ skills }: { skills: SoftSkill[] }) {
  return (
    <LabelledList
      items={skills.map((skill) => ({ label: skill.label, content: skill.description }))}
    />
  );
}
