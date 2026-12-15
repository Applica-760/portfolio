import { Container } from '@mantine/core';
import WorksSection from '../../components/works/WorksSection';

function WorksPage() {
  return (
    <Container size="xl" py="xl">
      <WorksSection showAll />
    </Container>
  );
}

export default WorksPage;
