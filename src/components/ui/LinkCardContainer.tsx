import { SimpleGrid } from '@mantine/core';
import type { ReactNode } from 'react';

interface LinkCardContainerProps {
  children: ReactNode;
}

function LinkCardContainer({ children }: LinkCardContainerProps) {
  return (
    <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="xl" verticalSpacing={36}>
      {children}
    </SimpleGrid>
  );
}

export default LinkCardContainer;
