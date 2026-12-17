import type { Lang } from '../i18n/ui';

export const contentSections = ['engineering', 'research', 'essays', 'diary', 'interests'] as const;

export type Section = (typeof contentSections)[number];

export interface SectionMeta {
  slug: Section;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  empty: Record<Lang, string>;
}

export const sectionMeta: Record<Section, SectionMeta> = {
  engineering: {
    slug: 'engineering',
    title: {
      en: 'Engineering',
      ko: '엔지니어링',
    },
    description: {
      en: 'Notes on building software, systems programming, Rust, and projects like Fission.',
      ko: '소프트웨어 만들기, 시스템 프로그래밍, Rust, 그리고 Fission 같은 프로젝트에 대한 기록.',
    },
    empty: {
      en: 'No engineering notes yet — new posts are on the way.',
      ko: '아직 엔지니어링 글이 없습니다. 새로운 글을 준비 중입니다.',
    },
  },
  research: {
    slug: 'research',
    title: {
      en: 'Research',
      ko: '연구',
    },
    description: {
      en: 'Experiments and write-ups on solvers, decompilers, algorithms, and things I am trying to understand.',
      ko: '솔버, 디컴파일러, 알고리즘, 그리고 이해해 가는 과정에 대한 실험과 연구 노트.',
    },
    empty: {
      en: 'No research notes yet — experiments are in progress.',
      ko: '아직 연구 글이 없습니다. 실험을 진행 중입니다.',
    },
  },
  essays: {
    slug: 'essays',
    title: {
      en: 'Essays',
      ko: '에세이',
    },
    description: {
      en: 'Longer thoughts on determinism, free will, AI, ontology, and technology’s place in our lives.',
      ko: '결정론, 자유의지, AI, 존재론, 그리고 기술이 우리 삶에 놓이는 자리에 대한 생각.',
    },
    empty: {
      en: 'No essays yet — half-formed thoughts are being collected.',
      ko: '아직 에세이가 없습니다. 생각을 모으고 있습니다.',
    },
  },
  diary: {
    slug: 'diary',
    title: {
      en: 'Diary',
      ko: '일기',
    },
    description: {
      en: 'Small notes from everyday life — what I am doing, learning, and thinking about.',
      ko: '일상에서 남기는 짧은 기록 — 하고 있는 것, 배우는 것, 생각나는 것들.',
    },
    empty: {
      en: 'No diary entries yet — check back soon.',
      ko: '아직 일기가 없습니다. 곧 새로운 기록으로 찾아올게요.',
    },
  },
  interests: {
    slug: 'interests',
    title: {
      en: 'Interests',
      ko: '관심사',
    },
    description: {
      en: 'Music, animation, games, hobbies, and the things I enjoy away from the keyboard.',
      ko: '음악, 애니메이션, 게임, 취미, 그리고 키보드에서 벗어나 좋아하는 것들.',
    },
    empty: {
      en: 'No interest posts yet — recommendations and favorites are coming.',
      ko: '아직 관심사 글이 없습니다. 좋아하는 것들을 곧 정리해 올릴게요.',
    },
  },
};

export function isSection(value: string | undefined): value is Section {
  return value !== undefined && value in sectionMeta;
}

export function getSectionTitle(section: Section, lang: Lang): string {
  return sectionMeta[section].title[lang];
}

export function getSectionDescription(section: Section, lang: Lang): string {
  return sectionMeta[section].description[lang];
}

export function getSectionEmpty(section: Section, lang: Lang): string {
  return sectionMeta[section].empty[lang];
}
