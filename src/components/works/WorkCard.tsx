import { Anchor, Center, Image, Stack, Text, Title } from '@mantine/core';
import { Link, useParams } from 'react-router-dom';
import type { Work } from '../../contents';
import { useContent } from '../../hooks/useContent';

interface WorkCardProps {
  work: Work;
  headingOrder: 2 | 3;
}

function WorkCard({ work, headingOrder }: WorkCardProps) {
  const { lang } = useParams();
  const { get } = useContent();
  const { title, description } = get(work);

  return (
    <Anchor
      component={Link}
      to={`/${lang}/works/${work.id}`}
      display="block"
      c="inherit"
      aria-label={title}
    >
      <Stack gap="md">
        <Center
          aria-hidden="true"
          style={{
            aspectRatio: '16 / 10',
            borderRadius: 18,
            background: `linear-gradient(145deg, #ffffffa8, transparent), ${work.tint}`,
          }}
        >
          <Image
            src={work.icon}
            alt=""
            w={work.iconWidth ?? '31%'}
            radius={work.wordmark ? 0 : '23%'}
            style={{ filter: work.wordmark ? 'none' : 'drop-shadow(0 10px 12px #15213926)' }}
          />
        </Center>
        <div>
          <Title order={headingOrder} fz="clamp(1.125rem, 1.8vw, 1.5rem)" fw={650} lh={1.35}>
            {title} <span aria-hidden="true">↗</span>
          </Title>
          <Text mt={8} fz="0.9375rem" lh={1.75} c="gray.7">
            {description}
          </Text>
        </div>
      </Stack>
    </Anchor>
  );
}

export default WorkCard;
