import { works, worksContent, type Work } from '../../contents';
import { useContent } from '../../hooks/useContent';
import PreviewSection from '../ui/PreviewSection';
import WorkCard from './WorkCard';

interface WorksSectionProps {
  section: Work['section'];
  showAll?: boolean;
}

function WorksSection({ section, showAll = false }: WorksSectionProps) {
  const { get } = useContent();
  const heading = get(worksContent)[section];
  const items = works.filter(work => work.section === section && (showAll || work.featured));

  return (
    <PreviewSection title={heading} path={section === 'works' ? section : undefined} showAll={showAll}>
      {items.map(work => (
        <WorkCard key={work.id} work={work} headingOrder={showAll ? 2 : 3} />
      ))}
    </PreviewSection>
  );
}

export default WorksSection;
