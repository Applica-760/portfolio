import { useContent } from '../../hooks/useContent';
import { profileContent } from '../../contents';
import LinkCard from '../ui/LinkCard';
import PreviewSection from '../ui/PreviewSection';

function LinksSection() {
  const { get } = useContent();
  const { links } = get(profileContent);

  return (
    <PreviewSection title={links.heading}>
      {links.items.map(item => (
        <LinkCard key={item.url} {...item} />
      ))}
    </PreviewSection>
  );
}

export default LinksSection;
