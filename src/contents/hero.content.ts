import githubIcon from '../assets/github.svg';
import xIcon from '../assets/x.svg';
import zennIcon from '../assets/zenn.svg';

const profile = {
  name: 'Applica760',
  fields: ['Machine Learning', 'Computer Science', 'Software Engineering'],
  links: [
    { label: 'GitHub', url: 'https://github.com/Applica-760', icon: githubIcon },
    { label: 'X', url: 'https://x.com/applica_760', icon: xIcon },
    { label: 'Zenn', url: 'https://zenn.dev/applica760', icon: zennIcon },
  ],
};

export type HeroLink = (typeof profile.links)[number];

export const heroContent = {
  ja: { ...profile, fieldsLabel: '専門分野' },
  en: { ...profile, fieldsLabel: 'Areas of expertise' },
};
