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
    blogIndexHeading: 'all entries',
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
      'Posts are written in both English and Korean. You can switch languages from the sidebar at any time.',
    aboutContact: 'You can find my open-source work on GitHub.',
    aboutGithub: 'Visit GitHub',
    aboutColophonTitle: 'colophon',
    colophonBody:
      'Hand-coded with Astro and deployed to GitHub Pages. Set in Galmuri, Pixelify Sans, and UnifrakturMaguntia.',
    colophonBodyTwo: 'No trackers, no pop-ups. Just words and pixels.',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The page you are looking for does not exist or has moved.',
    notFoundHome: 'Go to home',
    footerRss: 'RSS',
    footerRights: 'All rights reserved.',
    footerTagline: 'best viewed with curiosity · 1024×768',
    readingTime: 'min read',
    bannerNote: 'hello, world!',
    visitorCount: 'visitor count',
    visitorCaption: 'since 2026',
    sidebarNav: 'Sidebar navigation',
    sidebarMain: 'main',
    sidebarElsewhere: 'elsewhere',
    sidebarLanguage: 'language',
    welcomeLead: "hello, i'm Sung Joo Kim, and welcome to my site!",
    siteNoteTitle: 'this site',
    siteNoteBody:
      'A personal website and technical research blog — a place for notes on software, systems, and security, written in English and Korean.',
    updatesTitle: 'updates',
    updateOne: '2026.12.18 — Site relaunched with a brand-new retro look.',
    updateTwo: 'Bilingual support is live for English and 한국어.',
    updateThree: 'More posts are on the way. Check the blog often.',
    recentPostsTitle: 'recently posted',
    currentlyTitle: 'currently',
    nowStatusLabel: 'status',
    nowStatusValue: 'online, probably',
    nowBuildingLabel: 'building',
    nowBuildingValue: 'a small corner of the web',
    nowReadingLabel: 'reading',
    nowReadingValue: 'code, docs, and old websites',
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
    blogIndexHeading: '전체 글',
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
      '모든 글은 영어와 한국어로 작성됩니다. 사이드바에서 언제든 언어를 전환할 수 있습니다.',
    aboutContact: '오픈소스 작업은 GitHub에서 확인할 수 있습니다.',
    aboutGithub: 'GitHub 방문하기',
    aboutColophonTitle: '콜로폰',
    colophonBody:
      'Astro로 직접 만들고 GitHub Pages에 배포했습니다. Galmuri, Pixelify Sans, UnifrakturMaguntia 폰트를 사용합니다.',
    colophonBodyTwo: '추적기 없음, 팝업 없음. 글과 픽셀뿐입니다.',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundDescription: '찾으시는 페이지가 없거나 다른 곳으로 이동되었습니다.',
    notFoundHome: '홈으로 가기',
    footerRss: 'RSS',
    footerRights: '모든 권리 보유.',
    footerTagline: '호기심과 함께 보기 좋음 · 1024×768',
    readingTime: '분 읽기',
    bannerNote: '안녕하세요!',
    visitorCount: '방문자 수',
    visitorCaption: '2026년부터',
    sidebarNav: '사이드바 내비게이션',
    sidebarMain: '메뉴',
    sidebarElsewhere: '링크',
    sidebarLanguage: '언어',
    welcomeLead: '안녕하세요, Sung Joo Kim입니다. 제 사이트에 오신 걸 환영해요!',
    siteNoteTitle: '이 사이트',
    siteNoteBody:
      '영어와 한국어로 쓰는 개인 웹사이트이자 기술 연구 블로그입니다. 소프트웨어, 시스템, 보안에 대한 노트를 이곳에 남깁니다.',
    updatesTitle: '업데이트',
    updateOne: '2026.12.18 — 레트로 디자인으로 사이트를 새로 열었습니다.',
    updateTwo: '영어와 한국어 이중 언어를 지원합니다.',
    updateThree: '새로운 글을 계속 올릴 예정입니다. 블로그를 자주 확인해 주세요.',
    recentPostsTitle: '최근 올라온 글',
    currentlyTitle: '지금',
    nowStatusLabel: '상태',
    nowStatusValue: '아마 접속 중',
    nowBuildingLabel: '만드는 것',
    nowBuildingValue: '웹의 작은 모퉁이',
    nowReadingLabel: '읽는 것',
    nowReadingValue: '코드, 문서, 그리고 오래된 웹사이트',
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
