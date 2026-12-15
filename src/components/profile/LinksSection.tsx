import { useContent } from '../../hooks/useContent';
import { linksContent } from '../../contents';
import LinkCard from '../ui/LinkCard';
import PreviewSection from '../ui/PreviewSection';

function LinksSection({ showAll = false }: { showAll?: boolean }) {
  const { get } = useContent();
  const links = get(linksContent);
  const items = showAll ? links.items : links.featured;

  return (
    <PreviewSection title={links.heading} path="links" showAll={showAll}>
      {items.map(item => (
        <LinkCard key={item.url} {...item} headingOrder={showAll ? 2 : 3} />
      ))}
    </PreviewSection>
  );
}

export default LinksSection;
