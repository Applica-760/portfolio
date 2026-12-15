import { Flex, Stack, Text, Title } from '@mantine/core';
import { educationContent } from '../../contents';
import { useContent } from '../../hooks/useContent';
import Section from '../ui/Section';

function EducationSection() {
  const { get } = useContent();
  const education = get(educationContent);

  return (
    <Section title={education.heading}>
      <Flex component="ol" direction="column" gap="clamp(24px, 3vw, 36px)">
        {education.items.map(({ date, school, detail }) => (
          <Flex
            component="li"
            key={date}
            direction={{ base: 'column', xs: 'row' }}
            align={{ base: 'flex-start', xs: 'baseline' }}
            gap={{ base: 4, xs: 'xl' }}
          >
            <Text component="time" dateTime={date} miw="6rem" fw={500} c="gray.7" ff="inherit">
              {date.replace('-', '.')}
            </Text>
            <Stack gap={4}>
              <Title order={3} fz="clamp(1.125rem, 1.8vw, 1.5rem)" fw={650} lh={1.35}>
                {school}
              </Title>
              <Text fz="0.9375rem" lh={1.75} c="gray.7">{detail}</Text>
            </Stack>
          </Flex>
        ))}
      </Flex>
    </Section>
  );
}

export default EducationSection;
