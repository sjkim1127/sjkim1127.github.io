import type { Lang } from '../i18n/ui';

export interface NowEntry {
  label: Record<Lang, string>;
  value: Record<Lang, string>;
  href?: string;
}

export const nowEntries: NowEntry[] = [
  {
    label: { en: 'building', ko: '만드는 것' },
    value: {
      en: 'Fission — an open-source binary analysis framework',
      ko: 'Fission — 오픈소스 바이너리 분석 프레임워크',
    },
    href: 'https://github.com/fission-systems/Fission',
  },
  {
    label: { en: 'learning', ko: '공부하는 것' },
    value: {
      en: 'reverse engineering, decompilers, program analysis, and Rust',
      ko: '리버스 엔지니어링, 디컴파일러, 프로그램 분석, 그리고 Rust',
    },
  },
  {
    label: { en: 'thinking about', ko: '생각하는 것' },
    value: {
      en: 'determinism, free will, human consciousness, and existence',
      ko: '결정론, 자유의지, 인간의 의식과 존재',
    },
  },
  {
    label: { en: 'offline', ko: '일상' },
    value: {
      en: 'music, animation, and old corners of the web',
      ko: '음악, 애니메이션, 그리고 오래된 웹의 구석들',
    },
  },
];
