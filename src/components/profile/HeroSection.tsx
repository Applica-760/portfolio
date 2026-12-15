import { Anchor, Group, Image, Stack, Text, Title } from '@mantine/core';
import { useHover } from '@mantine/hooks';
import { heroContent, type HeroLink } from '../../contents';
import { useContent } from '../../hooks/useContent';
import LanguageSwitcher from '../ui/LanguageSwitcher';

function SocialLink({ label, url, icon }: HeroLink) {
  const { hovered, ref } = useHover<HTMLAnchorElement>();

  return (
    <Anchor
      ref={ref}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      c={hovered ? 'var(--mantine-primary-color-filled)' : 'inherit'}
      fz="0.9375rem"
      fw={600}
      lh="inherit"
    >
      <Group component="span" gap={6} wrap="nowrap">
        <Image src={icon} alt="" w="1em" h="1em" />
        <span>{label}<span aria-hidden="true">&nbsp;↗</span></span>
      </Group>
    </Anchor>
  );
}

function HeroSection() {
  const { get } = useContent();
  const { name, fields, fieldsLabel, links } = get(heroContent);

  return (
    <section aria-labelledby="hero-title">
      <Stack align="flex-start" gap="clamp(22px, 2.2vw, 32px)" py="clamp(36px, 5vw, 72px)" c="#17191e">
        <Group w="100%" justify="space-between" gap="xs">
          <Title id="hero-title" order={1} m={0} fz="min(9vw, clamp(2.125rem, 4.5vw, 3.5rem))" fw={650} lh={1.2}>
            {name}
          </Title>
          <LanguageSwitcher />
        </Group>
        <Text
          component="ul"
          aria-label={fieldsLabel}
          fz="clamp(1.125rem, 2vw, 1.5rem)"
          fw={500}
          lts="0.01em"
          lh={1.7}
          style={{ listStyle: 'none', whiteSpace: 'nowrap' }}
        >
          {fields.map(field => <li key={field} lang="en">{field}</li>)}
        </Text>
        <Stack align="flex-start" gap={8}>
          {links.map(link => <SocialLink key={link.url} {...link} />)}
        </Stack>
      </Stack>
    </section>
  );
}

export default HeroSection;
