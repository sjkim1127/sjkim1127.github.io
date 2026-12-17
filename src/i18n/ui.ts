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
      'Personal website of Sung Joo Kim — software, research, essays, everyday life, and things I enjoy.',
    navHome: 'Home',
    navBlog: 'Blog',
    navAbout: 'About',
    navLinks: 'Links',
    navArchive: 'Archive',
    themeToggle: 'Toggle color theme',
    languageSwitch: 'Language',
    homeEyebrow: 'Personal website & notebook',
    homeTitle: 'Sung Joo Kim',
    homeIntro:
      'A personal website about the things I make and think about: software and systems, research experiments, essays, everyday life, and the music and animation I love — written in English and Korean.',
    homeLatest: 'Latest posts',
    homeViewAll: 'View archive',
    homeAboutLink: 'About me',
    exploreTitle: 'explore',
    blogTitle: 'Blog',
    blogDescription:
      'Notes, experiments, and things I learn while building and reading code.',
    blogEmpty: 'No posts yet. Check back soon.',
    blogBack: 'All posts',
    blogIndexHeading: 'all entries',
    archiveDescription: 'Everything I have written, gathered in one place.',
    postBack: 'Back to blog',
    postTranslation: 'Also available in',
    postPublished: 'Published',
    postUpdated: 'Updated',
    aboutEyebrow: 'About',
    aboutTitle: 'About',
    aboutLead: "Hi, I'm Sung Joo Kim. I was born in 2004 and live in South Korea.",
    aboutBodyOne:
      "I love building software, analyzing it, and understanding what happens inside. I mainly work in Rust and am interested in reverse engineering, decompilers, program analysis, and systems programming. I'm currently building Fission, an open-source binary analysis framework.",
    aboutBodyTwo:
      'Outside computers, I enjoy music, animation, and philosophy — especially questions about determinism, free will, consciousness, and existence. Sometimes I turn these ideas into software.',
    aboutBodyThree:
      'This site is my personal corner of the internet, not tied to any single topic. I write about what I learn, failed experiments, small discoveries, and everyday thoughts. My views may change over time, and I want to keep even those changes as part of the record.',
    aboutContact: 'You can find my code, projects, and experiments on GitHub.',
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
    visitorCaption: 'this browser only · not total',
    mobileMenuOpen: 'menu',
    mobileMenuClose: 'close',
    sidebarNav: 'Sidebar navigation',
    sidebarMain: 'main',
    sidebarWriting: 'writing',
    sidebarMore: 'more',
    sidebarElsewhere: 'elsewhere',
    sidebarLanguage: 'language',
    welcomeLead: "hello, i'm Sung Joo Kim, and welcome to my corner of the web!",
    siteNoteTitle: 'this site',
    siteNoteBody:
      'A personal website and notebook for engineering, research, essays, diary, links, and the things I love — written in English and Korean.',
    updatesTitle: 'updates',
    updateOne: '2026.12.18 — Site relaunched with a brand-new retro look.',
    updateTwo: 'Bilingual support is live for English and 한국어.',
    updateThree: 'New sections added: Engineering, Research, Essays, Diary, Interests, Links, and Archive.',
    recentPostsTitle: 'recently posted',
    currentlyTitle: 'currently',
    nowStatusLabel: 'status',
    nowStatusValue: 'online, probably',
    nowBuildingLabel: 'building',
    nowBuildingValue: 'a small corner of the web',
    nowReadingLabel: 'reading',
    nowReadingValue: 'code, docs, and old websites',
    linksLead: 'Sites and people I keep coming back to.',
    linksFindMeTitle: 'find me',
    linksFavoritesTitle: 'favorites',
    linksFavoritesEmpty:
      "This shelf is under construction. I'll add the sites and people I love here soon.",
    linksGithubNote: 'Code, projects, and experiments',
    linksFissionNote: "A software project I'm building",
    linksRssNote: 'Posts delivered to your feed reader',
    linksRssLabel: 'RSS Feed',
  },
  ko: {
    siteTitle: 'Sung Joo Kim',
    siteDescription:
      'Sung Joo Kim의 개인 웹사이트 — 소프트웨어, 연구, 에세이, 일상, 그리고 좋아하는 것들에 대한 기록.',
    navHome: '홈',
    navBlog: '블로그',
    navAbout: '소개',
    navLinks: '링크',
    navArchive: '아카이브',
    themeToggle: '색상 테마 전환',
    languageSwitch: '언어',
    homeEyebrow: '개인 웹사이트 & 노트',
    homeTitle: 'Sung Joo Kim',
    homeIntro:
      '제가 만들고 생각하는 것들을 기록하는 개인 웹사이트입니다. 소프트웨어와 시스템, 연구 실험, 에세이, 일상, 그리고 좋아하는 음악과 애니메이션까지 영어와 한국어로 남깁니다.',
    homeLatest: '최신 글',
    homeViewAll: '아카이브 보기',
    homeAboutLink: '소개 보기',
    exploreTitle: '둘러보기',
    blogTitle: '블로그',
    blogDescription: '코드를 만들고 읽으며 배운 것들과 실험, 생각을 기록합니다.',
    blogEmpty: '아직 작성된 글이 없습니다. 곧 새로운 글로 찾아올게요.',
    blogBack: '모든 글',
    blogIndexHeading: '전체 글',
    archiveDescription: '지금까지 쓴 모든 글을 한곳에 모았습니다.',
    postBack: '블로그로 돌아가기',
    postTranslation: '다른 언어로 읽기',
    postPublished: '작성일',
    postUpdated: '수정일',
    aboutEyebrow: '소개',
    aboutTitle: '소개',
    aboutLead: '안녕하세요, 김성주입니다. 2004년생이고 대한민국에 살고 있습니다.',
    aboutBodyOne:
      '소프트웨어를 만들고, 분석하고, 그 내부에서 무슨 일이 일어나는지 알아가는 것을 좋아합니다. 주로 Rust를 사용하며 리버스 엔지니어링, 디컴파일러, 프로그램 분석, 시스템 프로그래밍에 관심이 있습니다. 현재는 Fission이라는 오픈소스 바이너리 분석 프레임워크를 개발하고 있습니다.',
    aboutBodyTwo:
      '컴퓨터 외에도 음악, 애니메이션, 철학을 좋아합니다. 특히 결정론과 자유의지, 인간의 의식과 존재에 관한 질문에 관심이 많고, 가끔은 이런 생각을 소프트웨어로 구현해 보기도 합니다.',
    aboutBodyThree:
      '이곳은 특정한 주제나 목적에 얽매이지 않는 저의 개인적인 인터넷 공간입니다. 개발 과정에서 배운 것들, 실패한 실험, 사소한 발견, 그리고 평소에 하는 생각들을 기록하려 합니다. 모든 글이 정답을 담고 있지는 않으며, 시간이 지나며 바뀌는 생각까지도 기록의 일부로 남기고 싶습니다.',
    aboutContact: '코드와 프로젝트, 실험들은 GitHub에서 확인할 수 있습니다.',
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
    visitorCaption: '이 브라우저 기준 · 전체 아님',
    mobileMenuOpen: '메뉴',
    mobileMenuClose: '닫기',
    sidebarNav: '사이드바 내비게이션',
    sidebarMain: '메뉴',
    sidebarWriting: '글',
    sidebarMore: '더보기',
    sidebarElsewhere: '외부',
    sidebarLanguage: '언어',
    welcomeLead: '안녕하세요, Sung Joo Kim입니다. 제 웹 공간에 오신 걸 환영해요!',
    siteNoteTitle: '이 사이트',
    siteNoteBody:
      '엔지니어링, 연구, 에세이, 일기, 링크, 그리고 좋아하는 것들을 담는 개인 웹사이트이자 노트입니다. 영어와 한국어로 씁니다.',
    updatesTitle: '업데이트',
    updateOne: '2026.12.18 — 레트로 디자인으로 사이트를 새로 열었습니다.',
    updateTwo: '영어와 한국어 이중 언어를 지원합니다.',
    updateThree: '엔지니어링, 연구, 에세이, 일기, 관심사, 링크, 아카이브 메뉴를 추가했습니다.',
    recentPostsTitle: '최근 올라온 글',
    currentlyTitle: '지금',
    nowStatusLabel: '상태',
    nowStatusValue: '아마 접속 중',
    nowBuildingLabel: '만드는 것',
    nowBuildingValue: '웹의 작은 모퉁이',
    nowReadingLabel: '읽는 것',
    nowReadingValue: '코드, 문서, 그리고 오래된 웹사이트',
    linksLead: '자주 찾아가는 사이트와 사람들입니다.',
    linksFindMeTitle: '나를 찾는 곳',
    linksFavoritesTitle: '좋아하는 곳',
    linksFavoritesEmpty:
      '아직 공사 중입니다. 좋아하는 사이트와 사람들을 곧 이곳에 추가할게요.',
    linksGithubNote: '코드와 프로젝트, 실험들',
    linksFissionNote: '만들고 있는 소프트웨어 프로젝트',
    linksRssNote: '피드 리더로 글 받아보기',
    linksRssLabel: 'RSS 피드',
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
