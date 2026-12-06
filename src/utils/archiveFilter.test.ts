import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterVisibleItems,
  filterArchiveItems,
  getArchiveCounts,
  getNextLightboxIndex,
  isValidExternalUrl,
  parseArchiveSearchParams,
  type ArchiveItem,
} from './archiveFilter';

const SAMPLE_ITEMS: ArchiveItem[] = [
  {
    id: '1',
    slug: 'march-hounds',
    publishStatus: 'published',
    priorMemberWork: true,
    vertical: 'sports',
    medium: 'photo',
    title: { en: 'March Hounds Sideline', zh: '边线实拍' },
    event: { en: 'March Hounds Matchday', zh: '三月赛场' },
    date: '2026-03-14',
    venue: { en: 'Vancouver', zh: '温哥华' },
    credit: 'Aaron Peng',
    creditRole: { en: 'Editor-in-Chief', zh: '总编辑' },
    caption: { en: 'Caption', zh: '说明' },
    imageUrl: '/img1.jpg',
  },
  {
    id: '2',
    slug: 'preview-film',
    publishStatus: 'preview',
    vertical: 'sports',
    medium: 'film',
    title: { en: 'Preview Film', zh: '预览短片' },
    event: { en: 'Preview Event', zh: '预览活动' },
    date: '2026-10-18',
    venue: { en: 'Vancouver', zh: '温哥华' },
    credit: 'PGPA Film Unit',
    creditRole: { en: 'Preview', zh: '预览' },
    caption: { en: 'Caption', zh: '说明' },
    imageUrl: '/img2.jpg',
  },
  {
    id: '3',
    slug: 'burrard-fog',
    publishStatus: 'published',
    vertical: 'urban',
    medium: 'photo',
    title: { en: 'Burrard Fog', zh: '布勒内湾晨雾' },
    event: { en: 'Coastal Fog Study', zh: '海雾专题' },
    date: '2026-11-02',
    venue: { en: 'Vancouver', zh: '温哥华' },
    credit: 'Aaron Peng',
    creditRole: { en: 'Editor-in-Chief', zh: '总编辑' },
    caption: { en: 'Caption', zh: '说明' },
    imageUrl: '/img3.jpg',
  },
];

test('filterVisibleItems hides preview demos when showPreviewDemos is false', () => {
  const publishedOnly = filterVisibleItems(SAMPLE_ITEMS, false);
  assert.equal(publishedOnly.length, 2);
  assert.ok(publishedOnly.every((item) => item.publishStatus === 'published'));

  const withPreviews = filterVisibleItems(SAMPLE_ITEMS, true);
  assert.equal(withPreviews.length, 3);
});

test('filterArchiveItems and getArchiveCounts work cleanly on published subsets', () => {
  const publishedOnly = filterVisibleItems(SAMPLE_ITEMS, false);
  assert.deepEqual(getArchiveCounts(publishedOnly), {
    total: 2,
    sports: 1,
    urban: 1,
    photo: 2,
    film: 0,
  });
  assert.equal(filterArchiveItems(publishedOnly, 'sports', 'photo').length, 1);
  assert.equal(filterArchiveItems(publishedOnly, 'all', 'film').length, 0);
});

test('isValidExternalUrl rejects empty strings, placeholders, and generic platform homepages', () => {
  assert.equal(isValidExternalUrl(''), false);
  assert.equal(isValidExternalUrl(undefined), false);
  assert.equal(isValidExternalUrl('#'), false);
  assert.equal(isValidExternalUrl('[INSERT_PG_NEWS_URL]'), false);
  assert.equal(isValidExternalUrl('https://youtube.com'), false);
  assert.equal(isValidExternalUrl('https://www.youtube.com/'), false);
  assert.equal(isValidExternalUrl('https://www.xiaohongshu.com/'), false);
  assert.equal(isValidExternalUrl('https://www.instagram.com/'), false);
  assert.equal(isValidExternalUrl('https://forms.gle/'), false);
  assert.equal(isValidExternalUrl('javascript:alert(1)'), false);
  assert.equal(isValidExternalUrl('https://example.com/test'), false);

  assert.equal(isValidExternalUrl('https://www.instagram.com/pgpa_official/'), true);
  assert.equal(isValidExternalUrl('https://www.youtube.com/@pgpa_vancouver'), true);
  assert.equal(isValidExternalUrl('https://www.xiaohongshu.com/user/profile/12345'), true);
  assert.equal(isValidExternalUrl('https://forms.gle/abc123XYZ'), true);
  assert.equal(isValidExternalUrl('https://thepgnews.ca'), true);
});

test('getNextLightboxIndex wraps cleanly for keyboard ArrowLeft and ArrowRight navigation', () => {
  assert.equal(getNextLightboxIndex(0, 3, 'next'), 1);
  assert.equal(getNextLightboxIndex(2, 3, 'next'), 0);
  assert.equal(getNextLightboxIndex(0, 3, 'prev'), 2);
  assert.equal(getNextLightboxIndex(1, 3, 'prev'), 0);
  assert.equal(getNextLightboxIndex(0, 1, 'next'), 0);
  assert.equal(getNextLightboxIndex(0, 0, 'next'), -1);
});

test('parseArchiveSearchParams parses valid filter query params and falls back to all', () => {
  assert.deepEqual(parseArchiveSearchParams('?vertical=sports&medium=photo'), {
    vertical: 'sports',
    medium: 'photo',
  });
  assert.deepEqual(parseArchiveSearchParams('?vertical=invalid&medium=film'), {
    vertical: 'all',
    medium: 'film',
  });
  assert.deepEqual(parseArchiveSearchParams(''), {
    vertical: 'all',
    medium: 'all',
  });
});
