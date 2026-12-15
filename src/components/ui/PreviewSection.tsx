import { Anchor, SimpleGrid } from '@mantine/core';
import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { previewContent } from '../../contents';
import { useContent } from '../../hooks/useContent';
import PageNavigation from './PageNavigation';
import Section from './Section';

interface PreviewSectionProps {
  title: string;
  path?: string;
  showAll: boolean;
  children: ReactNode;
}

function PreviewSection({ title, path, showAll, children }: PreviewSectionProps) {
  const { lang } = useParams();
  const { get } = useContent();
  const { moreLabel } = get(previewContent);

  return (
    <Section
      title={title}
      headingOrder={showAll ? 1 : 2}
      navigation={showAll && <PageNavigation />}
      action={!showAll && path && (
        <Anchor component={Link} to={`/${lang}/${path}`} c="inherit" fw={600} size="sm">
          {moreLabel} <span aria-hidden="true">→</span>
        </Anchor>
      )}
    >
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl" verticalSpacing={36}>
        {children}
      </SimpleGrid>
    </Section>
  );
}

export default PreviewSection;
