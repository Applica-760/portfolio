import { Anchor, Group, Text } from '@mantine/core';
import { Link, useLocation, useParams } from 'react-router-dom';
import type { Language } from '../../contents/types';

function LanguageSwitcher() {
  const { lang } = useParams();
  const { pathname, search, hash } = useLocation();

  function renderLanguage(code: Language, label: string) {
    if (code === lang) {
      return (
        <Text component="span" inherit fw={700} lang={code} aria-current="page" aria-label={label}>
          {code.toUpperCase()}
        </Text>
      );
    }

    return (
      <Anchor
        component={Link}
        to={{ pathname: pathname.replace(`/${lang}`, `/${code}`), search, hash }}
        preventScrollReset
        lang={code}
        hrefLang={code}
        aria-label={label}
        inherit
        fw={500}
        c="gray.7"
        py={8}
      >
        {code.toUpperCase()}
      </Anchor>
    );
  }

  return (
    <Group gap={10} wrap="nowrap" fz="0.9375rem" c="#17191e">
      {renderLanguage('ja', '日本語')}
      <Text component="span" inherit c="gray.4" aria-hidden="true">/</Text>
      {renderLanguage('en', 'English')}
    </Group>
  );
}

export default LanguageSwitcher;
