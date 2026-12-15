import { Anchor, Group, SimpleGrid, Stack, Title } from '@mantine/core';
import { Link, useParams } from 'react-router-dom';
import { works, worksContent } from '../../contents';
import { useContent } from '../../hooks/useContent';
import WorkCard from './WorkCard';

function WorksSection({ showAll = false }: { showAll?: boolean }) {
  const { get } = useContent();
  const { lang } = useParams();
  const { heading, moreLabel, backLabel } = get(worksContent);
  const items = showAll ? works : works.filter(work => work.featured);

  return (
    <section aria-labelledby="works-title">
      <Stack gap="clamp(24px, 2.5vw, 36px)" py="clamp(20px, 3vw, 40px)" c="#17191e">
        {showAll && (
          <Anchor component={Link} to={`/${lang}`} w="fit-content" c="inherit" fw={600} size="md">
            <span aria-hidden="true">←</span> {backLabel}
          </Anchor>
        )}
        <Group justify="space-between" align="baseline" wrap="nowrap">
          <Title id="works-title" order={showAll ? 1 : 2} m={0} fz="clamp(1.75rem, 3vw, 2.5rem)" fw={650}>
            {heading}
          </Title>
          {!showAll && (
            <Anchor component={Link} to={`/${lang}/works`} c="inherit" fw={600} size="sm">
              {moreLabel} <span aria-hidden="true">→</span>
            </Anchor>
          )}
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl" verticalSpacing={36}>
          {items.map(work => (
            <WorkCard key={work.id} work={work} headingOrder={showAll ? 2 : 3} />
          ))}
        </SimpleGrid>
      </Stack>
    </section>
  );
}

export default WorksSection;
