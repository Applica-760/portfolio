import { Group, Stack, Title } from '@mantine/core';
import { useId, type ReactNode } from 'react';

interface SectionProps {
  title: string;
  headingOrder?: 1 | 2;
  navigation?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

function Section({ title, headingOrder = 2, navigation, action, children }: SectionProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      <Stack gap="clamp(24px, 2.5vw, 36px)" py="clamp(20px, 3vw, 40px)" c="#17191e">
        {navigation}
        <Group justify="space-between" align="baseline" wrap="nowrap">
          <Title id={titleId} order={headingOrder} m={0} fz="clamp(1.75rem, 3vw, 2.5rem)" fw={650}>
            {title}
          </Title>
          {action}
        </Group>
        {children}
      </Stack>
    </section>
  );
}

export default Section;
