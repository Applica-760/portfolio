import { Flex } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from '../../styles/MarkdownRenderer.module.css';

interface ImageRowProps {
  children: ReactNode;
}

function ImageRow({ children }: ImageRowProps) {
  return (
    <Flex className={classes.imageRow} gap="sm" align="flex-start" pb="xs" style={{ overflowX: 'auto' }}>
      {children}
    </Flex>
  );
}

export default ImageRow;
