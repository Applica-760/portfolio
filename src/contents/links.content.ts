import type { Language } from './types';
import { works } from './works.content';

export interface LinkItem {
  url: string;
  title: string;
  description?: string;
  image?: string;
  imageFit?: 'width' | 'height';
}

const featuredUrls = [
  'https://note.com/laplust/n/n35b7987e61c6',
  'https://ibisml.org/ibis2024/posters/#:~:text=1%2DE%2D16,-%5D%20Echo%20State%20Network',
  'https://wicon.jp/2023/final',
];

const cards = import.meta.glob<LinkItem[]>('./works/*/content.*.md', {
  query: '?linkcards',
  import: 'default',
  eager: true,
});

function collectLinks(lang: Language) {
  const byUrl = new Map<string, LinkItem>();
  for (const work of works) {
    for (const card of cards[`./works/${work.id}/content.${lang}.md`]) {
      byUrl.set(card.url, card.image ? card : { ...card, image: work.icon, imageFit: 'height' });
    }
  }

  const featured = featuredUrls.map(url => {
    const item = byUrl.get(url);
    if (!item) throw new Error(`Missing featured link (${lang}): ${url}`);
    byUrl.delete(url);
    return item;
  });

  return { heading: 'Links', featured, items: [...featured, ...byUrl.values()] };
}

export const linksContent = {
  ja: collectLinks('ja'),
  en: collectLinks('en'),
};
