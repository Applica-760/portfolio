import { Container, Grid, Title, Text, Stack } from '@mantine/core';
import { useParams, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useContent } from '../../hooks/useContent';
import { works, type Work } from '../../contents';
import MarkdownRenderer from '../../components/ui/MarkdownRenderer';
import PageNavigation from '../../components/ui/PageNavigation';
import TagList from '../../components/works/TagList';
import { WorkThumbnail } from '../../components/works/WorkCard';

function WorkDetailPage({ section }: { section: Work['section'] }) {
  const { id, lang } = useParams<{ id: string; lang: string }>();
  const { get, language } = useContent();
  const [markdownContent, setMarkdownContent] = useState<string>('');

  const work = works.find((w) => w.id === id);

  useEffect(() => {
    if (work) {
      import(`../../contents/works/${work.id}/content.${language}.md?raw`)
        .then((module) => {
          setMarkdownContent(module.default);
        })
        .catch(() => {
          setMarkdownContent('');
        });
    }
  }, [work, language]);

  if (!work) {
    return <Navigate to={`/${lang}`} replace />;
  }

  if (work.section !== section) {
    return <Navigate to={`/${lang}/${work.section}/${work.id}`} replace />;
  }

  const { title, description } = get(work);

  return (
    <Container size="xl" py="xl">
      <Stack gap="clamp(24px, 2.5vw, 36px)" py="clamp(20px, 3vw, 40px)" c="#17191e">
        <PageNavigation />
        <Grid gutter="xl" align="center">
          <Grid.Col span={{ base: 12, sm: 8 }}>
            <Stack gap="lg" maw="38rem">
              <Title order={1} m={0} fz="clamp(2rem, 4vw, 3.25rem)" fw={650} lh={1.25} textWrap="balance">
                {title}
              </Title>
              <Text fz="clamp(1rem, 1.5vw, 1.125rem)" lh={1.8} c="gray.7">{description}</Text>
              <TagList tags={work.tags} iconsOnly={section === 'works'} />
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <WorkThumbnail work={work} />
          </Grid.Col>
        </Grid>
        {markdownContent && <MarkdownRenderer content={markdownContent} fallbackImage={work.icon} />}
      </Stack>
    </Container>
  );
}

export default WorkDetailPage;
