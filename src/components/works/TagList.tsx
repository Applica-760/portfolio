import { Group, Image, Text } from '@mantine/core';
import type { TechIcon } from '../../contents';

interface TagListProps {
  tags: TechIcon[];
  iconsOnly: boolean;
}

function TagList({ tags, iconsOnly }: TagListProps) {
  if (tags.length === 0) return null;

  const size = iconsOnly ? 40 : 22;

  return (
    <Group component="ul" gap={iconsOnly ? 'xs' : 'md'}>
      {tags.map((tag) => (
        <Group component="li" key={tag.icon} gap={7} wrap="nowrap">
          <Image src={`https://skillicons.dev/icons?i=${tag.icon}`} alt={iconsOnly ? tag.label : ''} h={size} w={size} />
          {!iconsOnly && <Text component="span" size="sm" fw={500}>{tag.label}</Text>}
        </Group>
      ))}
    </Group>
  );
}

export default TagList;
