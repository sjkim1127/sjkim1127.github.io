export const languages = {
  en: 'English',
  ko: '한국어',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    siteTitle: 'Sung Joo Kim',
    siteDescription:
      'Personal website and technical research blog of Sung Joo Kim. Notes on software, systems, and security.',
    navHome: 'Home',
    navBlog: 'Blog',
    navAbout: 'About',
    themeToggle: 'Toggle color theme',
    languageSwitch: 'Language',
    homeEyebrow: 'Personal website & technical research blog',
    homeTitle: 'Sung Joo Kim',
    homeIntro:
      'I write about software engineering, systems, and security research — and document what I learn along the way, in English and Korean.',
    homeLatest: 'Latest posts',
    homeViewAll: 'View all posts',
    homeAboutLink: 'About me',
    blogTitle: 'Blog',
    blogDescription:
      'Notes, experiments, and things I learn while building and reading code.',
    blogEmpty: 'No posts yet. Check back soon.',
    blogBack: 'All posts',
    postBack: 'Back to blog',
    postTranslation: 'Also available in',
    postPublished: 'Published',
    postUpdated: 'Updated',
    aboutEyebrow: 'About',
    aboutTitle: 'About',
    aboutLead: "Hi, I'm Sung Joo Kim. This is my personal website and technical research blog.",
    aboutBodyOne:
      'I use this space to share notes on software engineering, systems, and security research, along with things I learn while building and reading code.',
    aboutBodyTwo:
      'Posts are written in both English and Korean. You can switch languages from the header at any time.',
    aboutContact: 'You can find my open-source work on GitHub.',
    aboutGithub: 'Visit GitHub',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The page you are looking for does not exist or has moved.',
    notFoundHome: 'Go to home',
    footerRss: 'RSS',
    footerRights: 'All rights reserved.',
    readingTime: 'min read',
  },
  ko: {
    siteTitle: 'Sung Joo Kim',
    siteDescription:
      'Sung Joo Kim의 개인 웹사이트이자 기술 연구 블로그입니다. 소프트웨어, 시스템, 보안에 대한 기록을 남깁니다.',
    navHome: '홈',
    navBlog: '블로그',
    navAbout: '소개',
    themeToggle: '색상 테마 전환',
    languageSwitch: '언어',
    homeEyebrow: '개인 웹사이트 & 기술 연구 블로그',
    homeTitle: 'Sung Joo Kim',
    homeIntro:
      '소프트웨어 엔지니어링, 시스템, 보안 연구에 대한 글을 쓰고, 그 과정에서 배운 것들을 영어와 한국어로 기록합니다.',
    homeLatest: '최신 글',
    homeViewAll: '모든 글 보기',
    homeAboutLink: '소개 보기',
    blogTitle: '블로그',
    blogDescription: '코드를 만들고 읽으며 배운 것들과 실험, 생각을 기록합니다.',
    blogEmpty: '아직 작성된 글이 없습니다. 곧 새로운 글로 찾아올게요.',
    blogBack: '모든 글',
    postBack: '블로그로 돌아가기',
    postTranslation: '다른 언어로 읽기',
    postPublished: '작성일',
    postUpdated: '수정일',
    aboutEyebrow: '소개',
    aboutTitle: '소개',
    aboutLead: '안녕하세요, Sung Joo Kim입니다. 이곳은 저의 개인 웹사이트이자 기술 연구 블로그입니다.',
    aboutBodyOne:
      '소프트웨어 엔지니어링, 시스템, 보안 연구에 대한 노트와 코드를 만들고 읽으며 배우는 것들을 이곳에 기록합니다.',
    aboutBodyTwo:
      '모든 글은 영어와 한국어로 작성됩니다. 헤더에서 언제든 언어를 전환할 수 있습니다.',
    aboutContact: '오픈소스 작업은 GitHub에서 확인할 수 있습니다.',
    aboutGithub: 'GitHub 방문하기',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundDescription: '찾으시는 페이지가 없거나 다른 곳으로 이동되었습니다.',
    notFoundHome: '홈으로 가기',
    footerRss: 'RSS',
    footerRights: '모든 권리 보유.',
    readingTime: '분 읽기',
  },
} as const;

export type UIKey = keyof (typeof ui)[typeof defaultLang];

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function localizePath(lang: Lang, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
}

export function getPathWithoutLang(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|ko)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export function getOtherLang(lang: Lang): Lang {
  return lang === 'en' ? 'ko' : 'en';
}
