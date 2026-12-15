import { Center, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import classes from '../../styles/PreviewCard.module.css';

type PreviewCardProps = {
  title: string;
  description?: string;
  headingOrder?: 2 | 3;
  children: ReactNode;
} & ({ to: string } | { href: string });

export function PreviewThumbnail({ background, children }: { background?: string; children: ReactNode }) {
  return (
    <Center
      className={classes.thumbnail}
      aria-hidden="true"
      pos="relative"
      style={{
        aspectRatio: '16 / 10',
        borderRadius: 18,
        overflow: 'hidden',
        background: background ?? 'var(--mantine-color-gray-1)',
      }}
    >
      {children}
    </Center>
  );
}

function PreviewCard(props: PreviewCardProps) {
  const { title, description, headingOrder = 3, children } = props;
  const content = (
    <Stack gap="md">
      {children}
      <div>
        <Title className={classes.title} order={headingOrder} fz="clamp(1.125rem, 1.8vw, 1.5rem)" fw={650} lh={1.35}>
          {title}<span aria-hidden="true">&nbsp;↗</span>
        </Title>
        {description && (
          <Text mt={8} fz="0.9375rem" lh={1.75} c="gray.7">{description}</Text>
        )}
      </div>
    </Stack>
  );

  const linkProps = { className: classes.card, 'aria-label': title };
  return 'to' in props ? (
    <Link {...linkProps} to={props.to}>{content}</Link>
  ) : (
    <a {...linkProps} href={props.href} target="_blank" rel="noopener noreferrer">{content}</a>
  );
}

export default PreviewCard;
