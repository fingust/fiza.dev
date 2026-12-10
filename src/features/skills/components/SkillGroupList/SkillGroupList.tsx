import { LabelledList } from '@/shared/ui/molecules/LabelledList';
import { TagList } from '@/shared/ui/molecules/TagList';
import type { SkillGroup } from '../../types';

interface SkillGroupListProps {
  groups: SkillGroup[];
}

/** Technical skills: one row per group, its label beside its tags. */
export function SkillGroupList({ groups }: SkillGroupListProps) {
  return (
    <LabelledList
      items={groups.map((group) => ({
        label: group.label,
        content: <TagList items={group.items} />,
      }))}
    />
  );
}
