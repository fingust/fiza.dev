import { LabelledList } from '@/shared/ui/molecules/LabelledList';
import { softSkills } from '../../data/skills';

/** Soft skills: one row per skill, its name beside a short description. */
export function SoftSkillList() {
  return (
    <LabelledList
      items={softSkills.map((skill) => ({ label: skill.label, content: skill.description }))}
    />
  );
}
