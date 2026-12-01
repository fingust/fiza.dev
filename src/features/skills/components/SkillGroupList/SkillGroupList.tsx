import { LabelledList } from '@/shared/ui/molecules/LabelledList';
import { TagList } from '@/shared/ui/molecules/TagList';
import { skillGroups } from '../../data/skills';

/** Technical skills: one row per group, its label beside its tags. */
export function SkillGroupList() {
  return (
    <LabelledList
      items={skillGroups.map((group) => ({
        label: group.label,
        content: <TagList items={group.items} />,
      }))}
    />
  );
}
