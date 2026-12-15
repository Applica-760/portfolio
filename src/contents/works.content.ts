import type { LocalizedContent } from './types';
import whubIcon from '../assets/whub.png';
import marineDebrisIcon from '../assets/marine-debris.svg';
import pkshaLogo from '../assets/pksha.svg';
import esnLabIcon from '../assets/esn-lab.svg';
import docDrillIcon from '../assets/doc-drill.svg';
import portfolioIcon from '../assets/portfolio.svg';
import othersIcon from '../assets/others.svg';

export interface TechIcon {
  label: string;
  icon: string;
}

interface WorkCopy {
  title: string;
  description: string;
}

export interface Work extends LocalizedContent<WorkCopy> {
  id: string;
  section: 'works' | 'experience';
  featured?: boolean;
  icon: string;
  iconWidth?: string;
  wordmark?: boolean;
  tint: string;
  tags: TechIcon[];
}

export const worksContent = {
  ja: { works: 'Works', experience: 'Experience' },
  en: { works: 'Works', experience: 'Experience' },
};

export const works: Work[] = [
  {
    id: 'whub',
    section: 'works',
    featured: true,
    icon: whubIcon,
    iconWidth: '38%',
    tint: '#c4d1e3',
    tags: [{ label: 'Swift', icon: 'swift' }, { label: 'Python', icon: 'py' }],
    ja: {
      title: 'Whub',
      description: 'AIとの対話と開発作業を一元管理するmacOSアプリと、複数の開発環境を横断するCLIを継続的に開発。',
    },
    en: {
      title: 'Whub',
      description: 'I develop and maintain a macOS app that brings AI conversations and coding together, plus a CLI for working across development environments.',
    },
  },
  {
    id: 'contest',
    section: 'works',
    featured: true,
    icon: marineDebrisIcon,
    tint: '#ace4e3',
    tags: [{ label: 'Python', icon: 'py' }, { label: 'Raspberry Pi', icon: 'raspberrypi' }],
    ja: {
      title: '漂着ごみモニタリング',
      description: '携帯回線の届かない離島で漂着ごみを監視するシステムを開発。物体検出AIからクラウド基盤、Webでの可視化までを担当。',
    },
    en: {
      title: 'Marine debris monitoring',
      description: 'I built the object detection model, cloud infrastructure, and web dashboard for a system that monitors debris on island beaches without cellular coverage.',
    },
  },
  {
    id: 'clustime',
    section: 'works',
    featured: true,
    icon: `${import.meta.env.BASE_URL}clustime/clustime_logo.png`,
    tint: '#ffd1bd',
    tags: [
      { label: 'Flutter', icon: 'flutter' },
      { label: 'Dart', icon: 'dart' },
      { label: 'Swift', icon: 'swift' },
      { label: 'Firebase', icon: 'firebase' },
    ],
    ja: {
      title: 'ClusTime',
      description: '趣味や関心ごとにタイムラインを切り替えられるSNSを共同開発。Flutterによるフロントエンド設計とiOS版の実装を主導。',
    },
    en: {
      title: 'ClusTime',
      description: 'I co-developed a social app with separate timelines for different interests. I led the Flutter frontend design and iOS implementation.',
    },
  },
  {
    id: 'laplust',
    section: 'experience',
    featured: true,
    icon: 'https://laplust.com/assets/design/d7Wl5jmDOV/s-245x64_webp_db967eb4-7416-41f0-9308-7fc8458e6c59.webp',
    iconWidth: '60%',
    wordmark: true,
    tint: '#d0cdf2',
    tags: [{ label: 'Python', icon: 'py' }, { label: 'PyTorch', icon: 'pytorch' }],
    ja: {
      title: '株式会社LAplust',
      description: '長期インターンで、画像認識や強化学習などのAIモデルの調査・実装・検証を担当。',
    },
    en: {
      title: 'LAplust Inc.',
      description: 'A long-term internship researching, implementing, and evaluating models for computer vision and reinforcement learning.',
    },
  },
  {
    id: 'pksha',
    section: 'experience',
    featured: true,
    icon: pkshaLogo,
    iconWidth: '54%',
    wordmark: true,
    tint: '#cddae2',
    tags: [],
    ja: {
      title: '株式会社PKSHA Technology',
      description: '熟練者の知見を生かして建設スケジュールを提案するシステムのDB・API設計を担当。',
    },
    en: {
      title: 'PKSHA Technology Inc.',
      description: 'Designed the database and API for a construction scheduling system that draws on experienced planners’ knowledge.',
    },
  },
  {
    id: 'exawizards',
    section: 'experience',
    featured: true,
    icon: 'https://exawizards.com/wp/wp-content/themes/ew2020/assets/images/common/logo-exawizards-exablue.webp',
    iconWidth: '65%',
    wordmark: true,
    tint: '#bdddf8',
    tags: [],
    ja: {
      title: '株式会社エクサウィザーズ',
      description: '自動車部品の組み立て工程で、視覚言語モデルとオントロジーを活用した作業者の行動認識に着手。',
    },
    en: {
      title: 'ExaWizards Inc.',
      description: 'Began exploring how a vision-language model and an ontology could identify workers’ actions in automotive parts assembly.',
    },
  },
  {
    id: 'esnlab',
    section: 'works',
    icon: esnLabIcon,
    tint: '#c5dfef',
    tags: [{ label: 'Python', icon: 'py' }],
    ja: {
      title: 'esn-lab',
      description: 'Echo State Networkのフルスクラッチ実験基盤開発',
    },
    en: {
      title: 'esn-lab',
      description: 'Development of a full-scratch experimental framework for Echo State Networks',
    },
  },
  {
    id: 'docdrill',
    section: 'works',
    icon: docDrillIcon,
    tint: '#f3dca8',
    tags: [
      { label: 'AWS', icon: 'aws' },
      { label: 'Terraform', icon: 'terraform' },
      { label: 'Docker', icon: 'docker' },
      { label: 'Python', icon: 'py' },
      { label: 'FastAPI', icon: 'fastapi' },
    ],
    ja: {
      title: 'doc-drill',
      description: 'インフラ技術を習熟するために簡単なRAGアプリケーションを構築',
    },
    en: {
      title: 'doc-drill',
      description: 'Built a simple RAG application to gain hands-on experience with AWS infrastructure and IaC',
    },
  },
  {
    id: 'portfolio',
    section: 'works',
    icon: portfolioIcon,
    tint: '#c2e3d4',
    tags: [
      { label: 'React', icon: 'react' },
      { label: 'TypeScript', icon: 'ts' },
      { label: 'Vite', icon: 'vite' },
    ],
    ja: {
      title: 'Portfolio Site',
      description: 'このサイト自体の開発 - React + TypeScript による日英対応ポートフォリオ',
    },
    en: {
      title: 'Portfolio Site',
      description: 'This site itself — a bilingual portfolio built with React + TypeScript',
    },
  },
  {
    id: 'others',
    section: 'works',
    icon: othersIcon,
    tint: '#d9dce4',
    tags: [],
    ja: {
      title: 'Others',
      description: 'そのほか細かなアピールポイントを列挙',
    },
    en: {
      title: 'Others',
      description: 'A collection of additional minor highlights and strengths',
    },
  },
];
