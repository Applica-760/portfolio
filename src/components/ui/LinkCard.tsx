import { Image, Text } from '@mantine/core';
import type { LinkItem } from '../../contents';
import PreviewCard, { PreviewThumbnail } from './PreviewCard';

interface LinkCardProps extends LinkItem {
  headingOrder?: 2 | 3;
}

function LinkCard({ url, title, description, image, imageFit, headingOrder }: LinkCardProps) {
  const isLogo = imageFit === 'height';

  return (
    <PreviewCard href={url} title={title} description={description} headingOrder={headingOrder}>
      <PreviewThumbnail>
        {image ? (
          <Image
            src={image}
            alt=""
            pos="absolute"
            w={isLogo ? '70%' : '100%'}
            h={isLogo ? '55%' : '100%'}
            fit={isLogo ? 'contain' : 'cover'}
          />
        ) : (
          <Text size="lg" c="dimmed" fw={500}>No Image</Text>
        )}
      </PreviewThumbnail>
    </PreviewCard>
  );
}

export default LinkCard;
