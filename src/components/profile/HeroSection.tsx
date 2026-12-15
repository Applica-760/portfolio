import { Anchor, Stack, Text, Title } from '@mantine/core';
import { useHover } from '@mantine/hooks';
import { heroContent } from '../../contents';
import { useContent } from '../../hooks/useContent';

function HeroSection() {
  const { get } = useContent();
  const { name, fields, fieldsLabel, githubUrl } = get(heroContent);
  const { hovered, ref } = useHover<HTMLAnchorElement>();

  return (
    <section aria-labelledby="hero-title">
      <Stack align="flex-start" gap="clamp(22px, 2.2vw, 32px)" py="clamp(36px, 5vw, 72px)" c="#17191e">
        <Title id="hero-title" order={1} m={0} fz="clamp(2.125rem, 4.5vw, 3.5rem)" fw={650} lh={1.2}>
          {name}
        </Title>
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
        <Anchor
          ref={ref}
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          c={hovered ? 'var(--mantine-primary-color-filled)' : 'inherit'}
          fz="0.9375rem"
          fw={600}
          lh="inherit"
        >
          GitHub <span aria-hidden="true">↗</span>
        </Anchor>
      </Stack>
    </section>
  );
}

export default HeroSection;
