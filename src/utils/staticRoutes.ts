import { PUBLISHED_STORY_SEO_INDEX, normalizePathname } from './seo.ts';

export const CANONICAL_STATIC_ROUTES = [
  '/',
  '/about',
  '/coverage',
  '/activities',
  '/press',
  '/policies',
  '/contact',
  '/internal/workspace',
] as const;

export interface LegacyRedirectRule {
  from: string;
  to: string;
  status: 301 | 302;
}

export const LEGACY_REDIRECT_RULES: LegacyRedirectRule[] = [
  { from: '/join', to: '/contact#join', status: 301 },
  { from: '/press-dossier', to: '/press#media-kit', status: 301 },
  { from: '/media-kit', to: '/press#media-kit', status: 301 },
  { from: '/archive', to: '/press#newsroom', status: 301 },
  { from: '/equipment', to: '/', status: 301 },
  { from: '/gear', to: '/', status: 301 },
  { from: '/gears', to: '/', status: 301 },
  { from: '/academy', to: '/', status: 301 },
];

export function getPublishedWorkRoutes(): string[] {
  return PUBLISHED_STORY_SEO_INDEX.map((story) => `/work/${story.slug}`);
}

export function getAllStaticHtmlRoutes(): string[] {
  return [...CANONICAL_STATIC_ROUTES, ...getPublishedWorkRoutes()];
}

export function isKnownAppRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname);
  if ((CANONICAL_STATIC_ROUTES as readonly string[]).includes(normalized)) {
    return true;
  }
  if (LEGACY_REDIRECT_RULES.some((rule) => rule.from === normalized)) {
    return true;
  }
  if (normalized.startsWith('/work/')) {
    const slug = decodeURIComponent(normalized.slice('/work/'.length));
    return PUBLISHED_STORY_SEO_INDEX.some((story) => story.slug === slug);
  }
  return false;
}
