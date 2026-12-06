export type Language = 'en' | 'zh';
export type PublishStatus = 'published' | 'preview';
export type VerticalCategory = 'sports' | 'urban';
export type MediumType = 'photo' | 'film';

export type VerticalFilter = 'all' | VerticalCategory;
export type MediumFilter = 'all' | MediumType;

export interface BilingualText {
  en: string;
  zh: string;
}

export interface WorkSpecs {
  camera?: string;
  lens?: string;
  exposure?: string;
  format?: string;
}

export interface ArchiveItem {
  id: string;
  slug: string;
  publishStatus: PublishStatus;
  priorMemberWork?: boolean;
  vertical: VerticalCategory;
  medium: MediumType;
  title: BilingualText;
  event: BilingualText;
  date: string;
  venue: BilingualText;
  credit: string;
  creditRole: BilingualText;
  caption: BilingualText;
  storyBody?: BilingualText[];
  imageUrl: string;
  galleryImages?: {
    url: string;
    caption?: BilingualText;
  }[];
  specs?: WorkSpecs;
  duration?: string;
  videoEmbedUrl?: string;
  featured?: boolean;
}

export function filterVisibleItems<T extends { publishStatus: PublishStatus }>(
  items: T[],
  showPreviewDemos: boolean
): T[] {
  if (showPreviewDemos) return items;
  return items.filter((item) => item.publishStatus === 'published');
}

export function filterArchiveItems(
  items: ArchiveItem[],
  vertical: VerticalFilter,
  medium: MediumFilter
): ArchiveItem[] {
  return items.filter((item) => {
    const matchesVertical = vertical === 'all' || item.vertical === vertical;
    const matchesMedium = medium === 'all' || item.medium === medium;
    return matchesVertical && matchesMedium;
  });
}

export function getArchiveCounts(items: ArchiveItem[]) {
  return {
    total: items.length,
    sports: items.filter((i) => i.vertical === 'sports').length,
    urban: items.filter((i) => i.vertical === 'urban').length,
    photo: items.filter((i) => i.medium === 'photo').length,
    film: items.filter((i) => i.medium === 'film').length,
  };
}

/**
 * Computes the next or previous index in a circular media list for keyboard Arrow navigation.
 */
export function getNextLightboxIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return -1;
  if (total === 1) return 0;
  const safeIndex = currentIndex < 0 ? 0 : currentIndex % total;
  return direction === 'next'
    ? (safeIndex + 1) % total
    : (safeIndex - 1 + total) % total;
}

const GENERIC_PLATFORM_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'xiaohongshu.com',
  'www.xiaohongshu.com',
  'instagram.com',
  'www.instagram.com',
  'bilibili.com',
  'www.bilibili.com',
  'space.bilibili.com',
  'vimeo.com',
  'www.vimeo.com',
  'forms.gle',
  'docs.google.com',
]);

/**
 * Validates that an external link is genuinely configured for production use.
 * Rejects empty strings, '#', bracketed placeholders, non-http(s) protocols,
 * and generic social/video/form platform root homepages.
 */
export function isValidExternalUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return false;
  if (/\[.*INSERT.*\]/i.test(trimmed) || trimmed.includes('PLACEHOLDER')) return false;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return false;
  }

  const host = parsed.hostname.toLowerCase();
  if (!host.includes('.') || host === 'example.com' || host.endsWith('.example.com')) {
    return false;
  }

  const normalizedPath = parsed.pathname.replace(/\/+$/, '');
  if (
    GENERIC_PLATFORM_HOSTS.has(host) &&
    (normalizedPath === '' || normalizedPath === '/index' || normalizedPath === '/explore')
  ) {
    return false;
  }

  return true;
}

export function parseArchiveSearchParams(search: string): {
  vertical: VerticalFilter;
  medium: MediumFilter;
} {
  const params = new URLSearchParams(search);
  const rawVertical = params.get('vertical');
  const rawMedium = params.get('medium');

  const vertical: VerticalFilter =
    rawVertical === 'sports' || rawVertical === 'urban' ? rawVertical : 'all';
  const medium: MediumFilter =
    rawMedium === 'photo' || rawMedium === 'film' ? rawMedium : 'all';

  return { vertical, medium };
}
