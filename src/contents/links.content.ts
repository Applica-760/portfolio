import type { Language } from './types';
import { featuredUrls } from './featuredLinks';
import { works } from './works.content';

export interface LinkItem {
  url: string;
  title: string;
  description?: string;
  image?: string;
  imageFit?: 'width' | 'height';
}

const cards = import.meta.glob<LinkItem[]>('./works/*/content.*.md', {
  query: '?linkcards',
  import: 'default',
  eager: true,
});

function collectLinks(lang: Language) {
  const byUrl = new Map<string, LinkItem>();
  for (const work of works) {
    for (const card of cards[`./works/${work.id}/content.${lang}.md`] ?? []) {
      byUrl.set(card.url, card.image ? card : { ...card, image: work.icon, imageFit: 'height' });
    }
  }

  const featured: LinkItem[] = [];
  for (const url of featuredUrls) {
    const item = byUrl.get(url);
    if (!item) continue;
    featured.push(item);
    byUrl.delete(url);
  }

  return { heading: 'Links', featured, items: [...featured, ...byUrl.values()] };
}

export const linksContent = {
  ja: collectLinks('ja'),
  en: collectLinks('en'),
};
