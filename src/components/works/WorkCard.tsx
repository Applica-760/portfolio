import { Image } from '@mantine/core';
import { useParams } from 'react-router-dom';
import type { Work } from '../../contents';
import { useContent } from '../../hooks/useContent';
import PreviewCard, { PreviewThumbnail } from '../ui/PreviewCard';

interface WorkCardProps {
  work: Work;
  headingOrder: 2 | 3;
}

export function WorkThumbnail({ work }: { work: Work }) {
  return (
    <PreviewThumbnail background={`linear-gradient(145deg, #ffffffa8, transparent), ${work.tint}`}>
      <Image
        src={work.icon}
        alt=""
        w={work.iconWidth ?? '31%'}
        radius={work.wordmark ? 0 : '23%'}
        style={{ filter: work.wordmark ? 'none' : 'drop-shadow(0 10px 12px #15213926)' }}
      />
    </PreviewThumbnail>
  );
}

function WorkCard({ work, headingOrder }: WorkCardProps) {
  const { lang } = useParams();
  const { get } = useContent();

  return (
    <PreviewCard to={`/${lang}/${work.section}/${work.id}`} {...get(work)} headingOrder={headingOrder}>
      <WorkThumbnail work={work} />
    </PreviewCard>
  );
}

export default WorkCard;
