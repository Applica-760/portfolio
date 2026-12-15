import { Anchor, Group } from '@mantine/core';
import { Link, useParams } from 'react-router-dom';
import { previewContent } from '../../contents';
import { useContent } from '../../hooks/useContent';
import LanguageSwitcher from './LanguageSwitcher';

function PageNavigation() {
  const { lang } = useParams();
  const { get } = useContent();
  const { backLabel } = get(previewContent);

  return (
    <Group justify="space-between" wrap="nowrap" c="#17191e">
      <Anchor component={Link} to={`/${lang}`} c="inherit" fw={600} size="md">
        <span aria-hidden="true">←</span> {backLabel}
      </Anchor>
      <LanguageSwitcher />
    </Group>
  );
}

export default PageNavigation;
