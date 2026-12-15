import { useParams } from 'react-router-dom';
import type { Language, LocalizedContent } from '../contents/types';

export function useContent() {
  const { lang: language = 'ja' } = useParams<{ lang: Language }>();

  return {
    get: <T,>(content: LocalizedContent<T>): T => content[language],
    language,
  };
}
