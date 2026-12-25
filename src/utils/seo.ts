export type SeoLanguage = 'en' | 'zh';

export interface SeoBilingualText {
  en: string;
  zh: string;
}

export interface SeoStoryInput {
  slug: string;
  title: SeoBilingualText;
  caption: SeoBilingualText;
  date: string;
  credit: string;
  venue: SeoBilingualText;
  vertical: 'sports' | 'urban';
  medium: 'photo' | 'film';
  imageUrl: string;
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  robots: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  siteName: string;
  locale: string;
  alternateLocale: string;
  imageUrl: string;
  imageAlt: string;
  twitterCard: 'summary_large_image';
  articleAuthor?: string;
  articlePublishedTime?: string;
  articleSection?: string;
  jsonLd: Record<string, unknown>;
}

export const SITE_NAME = 'Point Grey Photography Association (PGPA)';
export const SITE_SHORT_NAME = 'PGPA';
export const DEFAULT_OG_IMAGE_PATH = '/assets/aistudio/DSC04002_83e1b42e.jpg';
export const DEFAULT_OG_IMAGE_ALT =
  'Point Grey Photography Association (PGPA) — BC Lions vs. Ottawa Redblacks sideline sports photography at BC Place';

export const OFFICIAL_SAME_AS_URLS = [
  'https://pgpavisualnewsroom.netlify.app/',
  'https://www.instagram.com/pg_photography_club?fqnt=djA5ejYzOXV3NGJ1&utm_source=qr',
  'https://xhslink.cn/m/7B1bQ9fJgbH',
];

export const PUBLISHED_STORY_SEO_INDEX: SeoStoryInput[] = [
  {
    slug: 'bc-lions-vs-redblacks-bc-place',
    title: {
      en: 'BC Lions Celebration vs. Ottawa Redblacks — BC Place',
      zh: 'BC Place 赛场庆祝——BC Lions 对阵 Ottawa Redblacks',
    },
    caption: {
      en: 'BC Lions players celebrate together on the turf at BC Place during their matchup against the Ottawa Redblacks, captured from the sideline with a super-telephoto lens.',
      zh: '温哥华 BC Place 体育馆赛场边线实拍：BC Lions 球员在对阵 Ottawa Redblacks 的比赛中同框庆祝，记录职业美式橄榄球主场热烈瞬间。',
    },
    date: '2026-10-09',
    credit: 'Aaron Peng',
    venue: {
      en: 'BC Place, Vancouver',
      zh: '温哥华 · BC Place 体育场',
    },
    vertical: 'sports',
    medium: 'photo',
    imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
  },
  {
    slug: 'march-hounds-sideline-series',
    title: {
      en: 'Floodlights & Pacific Rain — March Touchline Series',
      zh: '夜雨与球场聚光灯——三月边线实拍专题',
    },
    caption: {
      en: 'Sideline action study photographed in steady coastal rain, focusing on fast-shutter turf spray, second-half pace, and stadium atmosphere from pitch level.',
      zh: '在持续海岸夜雨中于场边底线位拍摄，以高速快门凝固草坪水花、下半场对抗节奏与球场现场氛围。',
    },
    date: '2026-03-14',
    credit: 'Aaron Peng',
    venue: {
      en: 'Swangard Stadium, Greater Vancouver',
      zh: '大温哥华 · 斯旺加德体育场',
    },
    vertical: 'sports',
    medium: 'photo',
    imageUrl: '/src/assets/images/sports_soccer_floodlights_1795623669111.jpg',
  },
  {
    slug: 'vancouver-ballpark-dusk-essay',
    title: {
      en: 'Sixth-Inning Delivery at Dusk — Ballpark Stills',
      zh: '黄昏第六局——温哥华棒球场纪实平面',
    },
    caption: {
      en: 'Golden-hour baseline still capturing pitching mechanics against backlit infield dust and the evergreen treeline beyond the outfield fence.',
      zh: '于本垒侧黄金时刻低角度捕捉投手发力瞬间，逆光红土尘雾与外野常青林构成典型温哥华球场画面。',
    },
    date: '2026-08-24',
    credit: 'Aaron Peng',
    venue: {
      en: 'Nat Bailey Stadium, Vancouver',
      zh: '温哥华 · 纳特贝利球场',
    },
    vertical: 'sports',
    medium: 'photo',
    imageUrl: '/src/assets/images/sports_baseball_dusk_1795623668872.jpg',
  },
  {
    slug: 'burrard-inlet-marine-fog',
    title: {
      en: 'Marine Inversion Over Burrard Inlet',
      zh: '布勒内湾的晨间平流雾',
    },
    caption: {
      en: 'Quiet autumn morning study of downtown Vancouver glass towers and harbour vessels emerging through coastal fog beneath the Coast Mountains.',
      zh: '深秋清晨记录温哥华市中心玻璃建筑群与海湾船只从海岸平流雾中浮现的静谧时刻。',
    },
    date: '2026-11-02',
    credit: 'Aaron Peng',
    venue: {
      en: 'Coal Harbour & Burrard Inlet, Vancouver',
      zh: '温哥华 · 煤港与布勒内湾',
    },
    vertical: 'urban',
    medium: 'photo',
    imageUrl: '/src/assets/images/urban_vancouver_harbour_1795623671372.jpg',
  },
];

export function normalizeOrigin(origin?: string): string {
  if (!origin) return '';
  return origin.trim().replace(/\/+$/, '');
}

export function normalizePathname(pathname?: string): string {
  if (!pathname) return '/';
  const clean = pathname.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  return clean.startsWith('/') ? clean.replace(/\/+$/, '') : `/${clean.replace(/\/+$/, '')}`;
}

export function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const base = normalizeOrigin(origin);
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return base ? `${base}${cleanPath}` : cleanPath;
}

function buildOrganizationJsonLd(origin: string): Record<string, unknown> {
  const siteUrl = normalizeOrigin(origin) || '/';
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    name: SITE_NAME,
    alternateName: ['PGPA', 'Point Grey 青年摄影协会'],
    url: siteUrl,
    logo: toAbsoluteUrl('/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png', origin),
    description:
      'Independent, youth-led visual media organization in Vancouver, BC with a non-profit mission dedicated to sports journalism, editorial photography, filmmaking, and youth events.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Vancouver',
      addressRegion: 'BC',
      addressCountry: 'CA',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'media relations',
        email: 'jageraaron711@gmail.com',
        availableLanguage: ['English', 'Chinese'],
      },
    ],
    sameAs: OFFICIAL_SAME_AS_URLS,
  };
}

export function resolveRouteSeo({
  pathname,
  lang = 'en',
  origin = '',
  stories = PUBLISHED_STORY_SEO_INDEX,
}: {
  pathname: string;
  lang?: SeoLanguage;
  origin?: string;
  stories?: SeoStoryInput[];
}): RouteSeoMetadata {
  const path = normalizePathname(pathname);
  const canonicalUrl = toAbsoluteUrl(path, origin);
  const defaultImage = toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, origin);
  const locale = lang === 'zh' ? 'zh_CN' : 'en_CA';
  const alternateLocale = lang === 'zh' ? 'en_CA' : 'zh_CN';

  // Internal editorial workspace — non-indexed
  if (path === '/internal/workspace') {
    return {
      title:
        lang === 'zh'
          ? '内部编辑工作台 – Point Grey 青年摄影协会 (PGPA)'
          : 'Internal Editorial Workspace – PGPA',
      description:
        lang === 'zh'
          ? 'PGPA 内部编辑研究与辅助工作台，仅供协会内部编辑团队使用。'
          : 'Internal research and editorial reference workspace for Point Grey Photography Association staff.',
      robots: 'noindex, nofollow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  // Dynamic article / work route: /work/:slug
  if (path.startsWith('/work/')) {
    const slug = decodeURIComponent(path.slice('/work/'.length));
    const story = stories.find((item) => item.slug === slug);

    if (!story) {
      return {
        title:
          lang === 'zh'
            ? '未找到报道作品 – Point Grey 青年摄影协会 (PGPA)'
            : 'Story Not Found – Point Grey Photography Association',
        description:
          lang === 'zh'
            ? '您访问的 PGPA 影像作品尚未公开发表或链接不存在，欢迎前往官方 Visual Newsroom 浏览完整报道。'
            : 'The requested PGPA visual story is not currently published. Browse full dispatches and photo galleries on PGPA Visual Newsroom.',
        robots: 'noindex, follow',
        canonicalUrl,
        ogType: 'website',
        siteName: SITE_NAME,
        locale,
        alternateLocale,
        imageUrl: defaultImage,
        imageAlt: DEFAULT_OG_IMAGE_ALT,
        twitterCard: 'summary_large_image',
        jsonLd: buildOrganizationJsonLd(origin),
      };
    }

    const storyTitle = story.title[lang];
    const storyCaption = story.caption[lang];
    const storyImage = toAbsoluteUrl(story.imageUrl, origin);
    const section =
      story.vertical === 'sports'
        ? lang === 'zh'
          ? '体育新闻摄影'
          : 'Sports Photojournalism'
        : lang === 'zh'
          ? '不定期纪实摄影'
          : 'Documentary Photography';

    return {
      title: `${storyTitle} – ${SITE_SHORT_NAME}`,
      description: storyCaption,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'article',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: storyImage,
      imageAlt: storyTitle,
      twitterCard: 'summary_large_image',
      articleAuthor: story.credit,
      articlePublishedTime: story.date,
      articleSection: section,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: storyTitle,
        description: storyCaption,
        image: [storyImage],
        datePublished: story.date,
        articleSection: section,
        author: {
          '@type': 'Person',
          name: story.credit,
        },
        publisher: {
          '@type': 'NewsMediaOrganization',
          name: SITE_NAME,
          logo: {
            '@type': 'ImageObject',
            url: toAbsoluteUrl(
              '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png',
              origin
            ),
          },
        },
        contentLocation: {
          '@type': 'Place',
          name: story.venue[lang],
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      },
    };
  }

  if (path === '/about') {
    const title =
      lang === 'zh'
        ? '关于协会、治理架构与团队 – Point Grey 青年摄影协会 (PGPA)'
        : 'About PGPA, Leadership & Governance – Vancouver, BC';
    const description =
      lang === 'zh'
        ? '了解 Point Grey 青年摄影协会（PGPA）的机构使命、独立发展历程、理事会监督架构、六大部门职能与 BC 非营利注册筹备进展。'
        : 'Learn about Point Grey Photography Association (PGPA): independent youth-led visual media mission, leadership, governance, and six departments.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  if (path === '/coverage') {
    const title =
      lang === 'zh'
        ? '报道范围与重点赛事体系 – Point Grey 青年摄影协会 (PGPA)'
        : 'Coverage Scope – Sports & Major Youth Events | PGPA';
    const description =
      lang === 'zh'
        ? '浏览 PGPA 覆盖大温哥华的体育与大型青年活动报道体系：职业体育、本土联赛与青训、UBC 校队、中学赛事及模联与青年商赛。'
        : 'Explore PGPA coverage across Metro Vancouver: major pro sports, local academies, UBC Thunderbirds, school sports, and major youth events.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
      },
    };
  }

  if (path === '/equipment' || path === '/gear') {
    const title =
      lang === 'zh'
        ? '影像器材与制作能力展示 – Point Grey 青年摄影协会 (PGPA)'
        : 'Equipment & Production Capabilities – PGPA Vancouver';
    const description =
      lang === 'zh'
        ? '查看 PGPA 面向体育新闻与影视制作的 Sony Alpha 全画幅机身、G 大师镜头、DJI 稳定器与航拍系统以及后期能力体系。'
        : 'Inspect PGPA photography and film production capabilities: Sony Alpha bodies, telephoto lenses, DJI stabilization, and editorial post workflows.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: normalizeOrigin(origin) || '/',
        },
      },
    };
  }

  if (path === '/activities') {
    const title =
      lang === 'zh'
        ? '协会活动、工作坊与外拍实践 – Point Grey 青年摄影协会 (PGPA)'
        : 'Activities, Workshops & Assignments – PGPA Vancouver';
    const description =
      lang === 'zh'
        ? '查看 Point Grey 青年摄影协会在大温哥华开展的摄影工作坊、成员外拍、体育赛事任务及青年视觉媒体项目日程。'
        : 'Explore Point Grey Photography Association photography workshops, member outings, sports assignments, and youth media projects in Vancouver.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
      },
    };
  }

  if (path === '/academy') {
    const title =
      lang === 'zh'
        ? 'PGPA Academy 青年摄影与影视培养体系 – Point Grey 青年摄影协会'
        : 'PGPA Academy – Youth Journalism & Film Training';
    const description =
      lang === 'zh'
        ? 'PGPA Academy 青年培养体系涵盖摄影基础、体育摄影、新闻摄影、影视制作、后期编辑、媒体资质合规、职业素养与导师带教。'
        : 'PGPA Academy training tracks covering photography fundamentals, sports photography, photojournalism, filmmaking, accreditation, and mentorship.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: `${SITE_NAME} Academy`,
        description,
        url: canonicalUrl,
      },
    };
  }

  if (path === '/press') {
    const title =
      lang === 'zh'
        ? '媒体与公关中心、编辑名录及合作 – Point Grey 青年摄影协会 (PGPA)'
        : 'Press & Media – Masthead, Media Kit & Accreditation | PGPA';
    const description =
      lang === 'zh'
        ? 'Point Grey 青年摄影协会官方媒体与公关中心：编辑名录、机构媒体资料概览、采编标准、赛事媒体联络、授权咨询与视觉新闻室入口。'
        : 'Official PGPA Press & Media hub for leagues and event organizers: verified masthead, media kit overview, editorial standards, and press contact.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  if (path === '/join') {
    const title =
      lang === 'zh'
        ? '加入 PGPA 青年视觉媒体团队 – Point Grey 青年摄影协会'
        : 'Join PGPA – Youth Journalists, Photographers & Filmmakers';
    const description =
      lang === 'zh'
        ? '申请加入温哥华 Point Grey 青年摄影协会（PGPA），开放体育摄影师、记者、影视摄像、剪辑、平面设计、社媒与网站开发等青年岗位。'
        : 'Apply to join Point Grey Photography Association in Vancouver across journalism, sports & event photography, filmmaking, design, and web roles.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  if (path === '/policies') {
    const title =
      lang === 'zh'
        ? '制度与合规政策中心 – Point Grey 青年摄影协会 (PGPA)'
        : 'Institutional Policies, Ethics & Governance – PGPA';
    const description =
      lang === 'zh'
        ? '查阅 PGPA 编辑标准、隐私保护、使用条款、版权政策、更正机制、行为准则、未成年人保护及组织治理框架草案。'
        : 'Read PGPA working policy frameworks covering editorial standards, privacy, terms of use, copyright, corrections, conduct, and youth safeguarding.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  if (path === '/contact') {
    const title =
      lang === 'zh'
        ? '加入与联系 PGPA – 开放岗位、联络专席与官方渠道'
        : 'Join & Contact PGPA – Open Roles, Desks & Channels';
    const description =
      lang === 'zh'
        ? '申请加入温哥华 Point Grey 青年摄影协会（PGPA），查看开放青年岗位，或联系媒体与编辑专席及官方社交渠道。'
        : 'Join Point Grey Photography Association in Vancouver, explore open youth roles, or contact PGPA press desks and official channels.';
    return {
      title,
      description,
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  // Default Home route
  if (path === '/') {
    return {
      title:
        lang === 'zh'
          ? 'Point Grey 青年摄影协会 (PGPA) – 温哥华青年视觉新闻媒体'
          : 'Point Grey Photography Association (PGPA) – Visual Media',
      description:
        lang === 'zh'
          ? '立足大温哥华的青年摄影与报道团队，记录体育赛事、校园生活和球迷文化。访问 PGPA Visual Newsroom 阅读原创报道。'
          : 'Independent, youth-led visual media organization in Vancouver, BC covering sports journalism, editorial photography, filmmaking, and youth events.',
      robots: 'index, follow',
      canonicalUrl,
      ogType: 'website',
      siteName: SITE_NAME,
      locale,
      alternateLocale,
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      twitterCard: 'summary_large_image',
      jsonLd: buildOrganizationJsonLd(origin),
    };
  }

  // Unknown route — explicit 404 metadata (noindex)
  return {
    title:
      lang === 'zh'
        ? '页面未找到 (404) – Point Grey 青年摄影协会 (PGPA)'
        : 'Page Not Found (404) – Point Grey Photography Association',
    description:
      lang === 'zh'
        ? '您访问的页面不存在或尚未公开发表，请返回 PGPA 官方网站首页或前往视觉新闻室。'
        : 'The requested page on the Point Grey Photography Association website could not be found.',
    robots: 'noindex, nofollow',
    canonicalUrl,
    ogType: 'website',
    siteName: SITE_NAME,
    locale,
    alternateLocale,
    imageUrl: defaultImage,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    twitterCard: 'summary_large_image',
    jsonLd: buildOrganizationJsonLd(origin),
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildSeoHeadBlock(meta: RouteSeoMetadata): string {
  const lines: string[] = [
    `<title>${escapeHtmlText(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(meta.siteName)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(meta.imageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.imageAlt)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(meta.locale)}" />`,
    `<meta property="og:locale:alternate" content="${escapeHtmlAttr(meta.alternateLocale)}" />`,
    `<meta name="twitter:card" content="${escapeHtmlAttr(meta.twitterCard)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(meta.imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(meta.imageAlt)}" />`,
  ];

  if (meta.ogType === 'article') {
    if (meta.articleAuthor) {
      lines.push(`<meta property="article:author" content="${escapeHtmlAttr(meta.articleAuthor)}" />`);
    }
    if (meta.articlePublishedTime) {
      lines.push(
        `<meta property="article:published_time" content="${escapeHtmlAttr(meta.articlePublishedTime)}" />`
      );
    }
    if (meta.articleSection) {
      lines.push(
        `<meta property="article:section" content="${escapeHtmlAttr(meta.articleSection)}" />`
      );
    }
  }

  lines.push(
    `<script type="application/ld+json" id="pgpa-jsonld">${serializeJsonLd(meta.jsonLd)}</script>`
  );

  return lines.join('\n    ');
}

const SEO_BLOCK_REGEX = /<!--\s*PGPA_SEO_START\s*-->[\s\S]*?<!--\s*PGPA_SEO_END\s*-->/;

export function injectSeoIntoHtml(html: string, meta: RouteSeoMetadata): string {
  const replacement = `<!-- PGPA_SEO_START -->\n    ${buildSeoHeadBlock(meta)}\n    <!-- PGPA_SEO_END -->`;
  if (SEO_BLOCK_REGEX.test(html)) {
    return html.replace(SEO_BLOCK_REGEX, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function upsertMetaTag(attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attrName: 'name' | 'property', key: string): void {
  const el = document.head.querySelector(`meta[${attrName}="${key}"]`);
  if (el) el.remove();
}

export function applyDocumentSeo(meta: RouteSeoMetadata): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'robots', meta.robots);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', meta.canonicalUrl);

  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:site_name', meta.siteName);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.imageUrl);
  upsertMetaTag('property', 'og:image:alt', meta.imageAlt);
  upsertMetaTag('property', 'og:locale', meta.locale);
  upsertMetaTag('property', 'og:locale:alternate', meta.alternateLocale);

  upsertMetaTag('name', 'twitter:card', meta.twitterCard);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.imageUrl);
  upsertMetaTag('name', 'twitter:image:alt', meta.imageAlt);

  if (meta.ogType === 'article') {
    if (meta.articleAuthor) {
      upsertMetaTag('property', 'article:author', meta.articleAuthor);
    } else {
      removeMetaTag('property', 'article:author');
    }
    if (meta.articlePublishedTime) {
      upsertMetaTag('property', 'article:published_time', meta.articlePublishedTime);
    } else {
      removeMetaTag('property', 'article:published_time');
    }
    if (meta.articleSection) {
      upsertMetaTag('property', 'article:section', meta.articleSection);
    } else {
      removeMetaTag('property', 'article:section');
    }
  } else {
    removeMetaTag('property', 'article:author');
    removeMetaTag('property', 'article:published_time');
    removeMetaTag('property', 'article:section');
  }

  let jsonLdScript = document.getElementById('pgpa-jsonld') as HTMLScriptElement | null;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'pgpa-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = serializeJsonLd(meta.jsonLd);
}
