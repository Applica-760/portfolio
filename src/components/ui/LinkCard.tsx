import { Image, Text } from '@mantine/core';
import PreviewCard from './PreviewCard';

interface LinkCardProps {
  url: string;
  title: string;
  description?: string;
  image?: string;
  imageFit?: 'width' | 'height';
}

function LinkCard({ url, title, description, image, imageFit }: LinkCardProps) {
  const isLogo = imageFit === 'height';

  return (
    <PreviewCard href={url} title={title} description={description}>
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
    </PreviewCard>
  );
}

export default LinkCard;
