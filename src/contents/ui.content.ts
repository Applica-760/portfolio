import type { LocalizedContent } from './types';

export const previewContent = {
  ja: { moreLabel: 'すべて見る', backLabel: 'トップへ' },
  en: { moreLabel: 'View all', backLabel: 'Back to home' },
};

interface UiContent {
  header: {
    title: string;
  };
  footer: {
    copyright: string;
  };
}

export const uiContent: LocalizedContent<UiContent> = {
  ja: {
    header: {
      title: 'Applica-760',
    },
    footer: {
      copyright: '',
    },
  },
  en: {
    header: {
      title: 'Applica-760',
    },
    footer: {
      copyright: '',
    },
  },
};
