import type { LocalizedContent } from './types';

export const previewContent = {
  ja: { moreLabel: 'すべて見る', backLabel: 'トップへ' },
  en: { moreLabel: 'View all', backLabel: 'Back to home' },
};

interface UiContent {
  footer: {
    copyright: string;
  };
}

export const uiContent: LocalizedContent<UiContent> = {
  ja: {
    footer: {
      copyright: '',
    },
  },
  en: {
    footer: {
      copyright: '',
    },
  },
};
