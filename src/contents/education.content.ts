import type { LocalizedContent } from './types';

interface EducationContent {
  heading: string;
  items: { date: string; school: string; detail: string }[];
}

export const educationContent: LocalizedContent<EducationContent> = {
  ja: {
    heading: 'Education',
    items: [
      { date: '2026-04', school: '九州大学大学院', detail: '総合理工学府 総合理工学専攻 入学' },
      { date: '2026-03', school: '九州大学', detail: '工学部 融合基礎工学科 卒業' },
      { date: '2024-03', school: '佐世保工業高等専門学校', detail: '電子制御工学科 卒業' },
    ],
  },
  en: {
    heading: 'Education',
    items: [
      {
        date: '2026-04',
        school: 'Kyushu University',
        detail: "Enrolled in the master's program at the Interdisciplinary Graduate School of Engineering Sciences",
      },
      {
        date: '2026-03',
        school: 'Kyushu University',
        detail: 'Graduated from the Department of Interdisciplinary Fundamental Engineering, Faculty of Engineering',
      },
      {
        date: '2024-03',
        school: 'National Institute of Technology, Sasebo College',
        detail: 'Graduated from the Department of Electronic Control Engineering',
      },
    ],
  },
};
