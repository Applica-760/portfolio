import { Container, Divider, Grid, Title } from '@mantine/core';
import { useContent } from '../../hooks/useContent';
import WorksSection from '../../components/works/WorksSection';
import HeroSection from '../../components/profile/HeroSection';
import ProfileSection from '../../components/profile/ProfileSection';
import SummarySection from '../../components/profile/SummarySection';
import LinksSection from '../../components/profile/LinksSection';
import { profileContent } from '../../contents';

function HomePage() {
  const { get } = useContent();
  const profile = get(profileContent);
  const titleStyle = {
    borderLeft: '4px solid var(--mantine-primary-color-filled)',
    paddingLeft: '0.75rem',
  };

  return (
    <Container size="xl" py="xl">
      <HeroSection />
      <Divider color="gray.3" my="md" />
      <WorksSection />
      <Divider color="gray.3" my="md" />
      <Grid align="flex-start" gutter="lg">
        <Grid.Col span={{ base: 12, md: 2 }}>
          <Title order={2} size="h1" style={titleStyle}>{profile.heading}</Title>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 10 }}>
          <ProfileSection />
        </Grid.Col>
      </Grid>

      <Divider color="gray.3" my="md" />
      <Grid align="flex-start" gutter="lg">
        <Grid.Col span={{ base: 12, md: 2 }}>
          <Title order={2} size="h1" style={titleStyle}>{profile.summary.heading}</Title>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 10 }}>
          <SummarySection />
        </Grid.Col>
      </Grid>

      <Divider color="gray.3" my="md" />
      <LinksSection />
    </Container>
  );
}

export default HomePage;
