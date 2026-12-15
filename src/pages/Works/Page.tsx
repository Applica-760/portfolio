import { Container } from '@mantine/core';
import WorksSection from '../../components/works/WorksSection';
import type { Work } from '../../contents';

function WorksPage({ section }: { section: Work['section'] }) {
  return (
    <Container size="xl" py="xl">
      <WorksSection section={section} showAll />
    </Container>
  );
}

export default WorksPage;
