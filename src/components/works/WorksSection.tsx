import { Anchor } from '@mantine/core';
import { Link, useParams } from 'react-router-dom';
import { works, worksContent } from '../../contents';
import { useContent } from '../../hooks/useContent';
import PreviewSection from '../ui/PreviewSection';
import WorkCard from './WorkCard';

function WorksSection({ showAll = false }: { showAll?: boolean }) {
  const { get } = useContent();
  const { lang } = useParams();
  const { heading, moreLabel, backLabel } = get(worksContent);
  const items = showAll ? works : works.filter(work => work.featured);

  return (
    <PreviewSection
      title={heading}
      headingOrder={showAll ? 1 : 2}
      backLink={showAll && (
        <Anchor component={Link} to={`/${lang}`} w="fit-content" c="inherit" fw={600} size="md">
          <span aria-hidden="true">←</span> {backLabel}
        </Anchor>
      )}
      action={!showAll && (
        <Anchor component={Link} to={`/${lang}/works`} c="inherit" fw={600} size="sm">
          {moreLabel} <span aria-hidden="true">→</span>
        </Anchor>
      )}
    >
      {items.map(work => (
        <WorkCard key={work.id} work={work} headingOrder={showAll ? 2 : 3} />
      ))}
    </PreviewSection>
  );
}

export default WorksSection;
