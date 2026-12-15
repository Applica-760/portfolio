import { Container, Divider } from '@mantine/core';
import WorksSection from '../../components/works/WorksSection';
import HeroSection from '../../components/profile/HeroSection';
import EducationSection from '../../components/profile/EducationSection';
import LinksSection from '../../components/profile/LinksSection';

function HomePage() {
  return (
    <Container size="xl" py="xl">
      <HeroSection />
      <Divider color="gray.3" my="md" />
      <WorksSection section="works" />
      <Divider color="gray.3" my="md" />
      <WorksSection section="experience" />
      <Divider color="gray.3" my="md" />
      <LinksSection />
      <Divider color="gray.3" my="md" />
      <EducationSection />
    </Container>
  );
}

export default HomePage;
