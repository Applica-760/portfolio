import { Container } from '@mantine/core';
import LinksSection from '../../components/profile/LinksSection';

function LinksPage() {
  return (
    <Container size="xl" py="xl">
      <LinksSection showAll />
    </Container>
  );
}

export default LinksPage;
