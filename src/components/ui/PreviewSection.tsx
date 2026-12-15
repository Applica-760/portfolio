import { Group, SimpleGrid, Stack, Title } from '@mantine/core';
import { useId, type ReactNode } from 'react';

interface PreviewSectionProps {
  title: string;
  headingOrder?: 1 | 2;
  backLink?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

function PreviewSection({ title, headingOrder = 2, backLink, action, children }: PreviewSectionProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      <Stack gap="clamp(24px, 2.5vw, 36px)" py="clamp(20px, 3vw, 40px)" c="#17191e">
        {backLink}
        <Group justify="space-between" align="baseline" wrap="nowrap">
          <Title id={titleId} order={headingOrder} m={0} fz="clamp(1.75rem, 3vw, 2.5rem)" fw={650}>
            {title}
          </Title>
          {action}
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl" verticalSpacing={36}>
          {children}
        </SimpleGrid>
      </Stack>
    </section>
  );
}

export default PreviewSection;
