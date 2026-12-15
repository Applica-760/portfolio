import { Group, Image, Text } from '@mantine/core';
import type { TechIcon } from '../../contents';

interface TagListProps {
  tags: TechIcon[];
}

function TagList({ tags }: TagListProps) {
  if (tags.length === 0) return null;

  return (
    <Group component="ul" gap="md">
      {tags.map((tag) => (
        <Group component="li" key={tag.icon} gap={7} wrap="nowrap">
          <Image src={`https://skillicons.dev/icons?i=${tag.icon}`} alt="" h={22} w={22} />
          <Text component="span" size="sm" fw={500}>{tag.label}</Text>
        </Group>
      ))}
    </Group>
  );
}

export default TagList;
