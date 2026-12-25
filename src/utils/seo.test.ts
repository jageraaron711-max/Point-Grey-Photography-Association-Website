import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_OG_IMAGE_PATH,
  OFFICIAL_SAME_AS_URLS,
  injectSeoIntoHtml,
  resolveRouteSeo,
} from './seo';
import { getAllStaticHtmlRoutes, isKnownAppRoute } from './staticRoutes';

const ORIGIN = 'https://pgpa.example.org';

test('resolveRouteSeo builds branded home metadata with NewsMediaOrganization JSON-LD', () => {
  const meta = resolveRouteSeo({ pathname: '/', lang: 'en', origin: ORIGIN });

  assert.ok(meta.title.length >= 30 && meta.title.length <= 60, `title length: ${meta.title.length}`);
  assert.ok(
    meta.description.length >= 120 && meta.description.length <= 160,
    `description length: ${meta.description.length}`
  );
  assert.equal(meta.ogType, 'website');
  assert.equal(meta.canonicalUrl, `${ORIGIN}/`);
  assert.equal(meta.imageUrl, `${ORIGIN}${DEFAULT_OG_IMAGE_PATH}`);
  assert.equal(meta.jsonLd['@type'], 'NewsMediaOrganization');
  assert.deepEqual(meta.jsonLd.sameAs, OFFICIAL_SAME_AS_URLS);
  assert.ok(OFFICIAL_SAME_AS_URLS.includes('https://pgpavisualnewsroom.netlify.app/'));
});

test('resolveRouteSeo builds dynamic article OpenGraph & NewsArticle JSON-LD for /work/:slug', () => {
  const meta = resolveRouteSeo({
    pathname: '/work/march-hounds-sideline-series',
    lang: 'en',
    origin: ORIGIN,
  });

  assert.equal(meta.ogType, 'article');
  assert.equal(meta.robots, 'index, follow');
  assert.equal(meta.articleAuthor, 'Aaron Peng');
  assert.equal(meta.articlePublishedTime, '2026-03-14');
  assert.equal(meta.articleSection, 'Sports Photojournalism');
  assert.equal(
    meta.imageUrl,
    `${ORIGIN}/src/assets/images/sports_soccer_floodlights_1795623669111.jpg`
  );
  assert.equal(meta.jsonLd['@type'], 'NewsArticle');
  assert.equal(meta.canonicalUrl, `${ORIGIN}/work/march-hounds-sideline-series`);

  const bcLionsMeta = resolveRouteSeo({
    pathname: '/work/bc-lions-vs-redblacks-bc-place',
    lang: 'zh',
    origin: ORIGIN,
  });
  assert.equal(bcLionsMeta.ogType, 'article');
  assert.equal(bcLionsMeta.articlePublishedTime, '2026-10-09');
  assert.equal(bcLionsMeta.imageUrl, `${ORIGIN}/assets/aistudio/DSC04002_83e1b42e.jpg`);
  assert.match(bcLionsMeta.title, /BC Lions/);
});

test('resolveRouteSeo marks missing /work/:slug, /internal/workspace, and unknown routes as noindex', () => {
  const missingStory = resolveRouteSeo({
    pathname: '/work/non-existent-slug',
    lang: 'en',
    origin: ORIGIN,
  });
  assert.equal(missingStory.ogType, 'website');
  assert.equal(missingStory.robots, 'noindex, follow');

  const internalWorkspace = resolveRouteSeo({
    pathname: '/internal/workspace',
    lang: 'en',
    origin: ORIGIN,
  });
  assert.equal(internalWorkspace.robots, 'noindex, nofollow');

  const unknownPage = resolveRouteSeo({
    pathname: '/definitely-not-a-real-route',
    lang: 'en',
    origin: ORIGIN,
  });
  assert.equal(unknownPage.robots, 'noindex, nofollow');
  assert.match(unknownPage.title, /Not Found|404/i);
});

test('staticRoutes lists all canonical and published work routes while rejecting unknown paths', () => {
  const routes = getAllStaticHtmlRoutes();
  assert.ok(routes.includes('/press'));
  assert.ok(!routes.includes('/join'));
  assert.ok(routes.includes('/activities'));
  assert.ok(routes.includes('/contact'));
  assert.ok(routes.includes('/coverage'));
  assert.ok(routes.includes('/about'));
  assert.ok(routes.includes('/policies'));
  assert.ok(routes.includes('/work/bc-lions-vs-redblacks-bc-place'));

  assert.equal(isKnownAppRoute('/press'), true);
  assert.equal(isKnownAppRoute('/join'), true);
  assert.equal(isKnownAppRoute('/work/bc-lions-vs-redblacks-bc-place'), true);
  assert.equal(isKnownAppRoute('/nonexistent-route-check'), false);
  assert.equal(isKnownAppRoute('/work/non-existent-slug'), false);
});

test('resolveRouteSeo supports all institutional bilingual routes', () => {
  const aboutEn = resolveRouteSeo({ pathname: '/about', lang: 'en', origin: ORIGIN });
  const coverageZh = resolveRouteSeo({ pathname: '/coverage', lang: 'zh', origin: ORIGIN });
  const equipmentZh = resolveRouteSeo({ pathname: '/equipment', lang: 'zh', origin: ORIGIN });
  const pressEn = resolveRouteSeo({ pathname: '/press', lang: 'en', origin: ORIGIN });
  const contactEn = resolveRouteSeo({ pathname: '/contact', lang: 'en', origin: ORIGIN });
  const policiesZh = resolveRouteSeo({ pathname: '/policies', lang: 'zh', origin: ORIGIN });

  assert.match(aboutEn.title, /About PGPA/i);
  assert.equal(aboutEn.canonicalUrl, `${ORIGIN}/about`);
  assert.match(coverageZh.title, /报道范围/);
  assert.match(equipmentZh.title, /影像器材/);
  assert.match(pressEn.title, /Press & Media/i);
  assert.match(contactEn.title, /Join & Contact PGPA/i);
  assert.match(policiesZh.title, /制度与合规/);
});

test('injectSeoIntoHtml replaces SEO marker block cleanly and neutralizes script tags in JSON-LD', () => {
  const template = [
    '<!doctype html><html><head>',
    '<!-- PGPA_SEO_START -->',
    '<title>Old Title</title>',
    '<!-- PGPA_SEO_END -->',
    '</head><body></body></html>',
  ].join('\n');

  const meta = resolveRouteSeo({
    pathname: '/work/vancouver-ballpark-dusk-essay',
    lang: 'en',
    origin: ORIGIN,
    stories: [
      {
        slug: 'vancouver-ballpark-dusk-essay',
        title: { en: 'Ballpark </script> "Essay"', zh: '棒球场' },
        caption: { en: 'Golden hour photo at Nat Bailey.', zh: '黄昏时刻' },
        date: '2026-08-24',
        credit: 'Aaron Peng',
        venue: { en: 'Nat Bailey Stadium', zh: '纳特贝利球场' },
        vertical: 'sports',
        medium: 'photo',
        imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
      },
    ],
  });

  const rendered = injectSeoIntoHtml(template, meta);
  assert.ok(rendered.includes('property="og:type" content="article"'));
  assert.ok(rendered.includes('property="article:published_time" content="2026-08-24"'));
  assert.ok(rendered.includes('name="twitter:card" content="summary_large_image"'));
  assert.ok(!rendered.includes('Old Title'));
  assert.ok(!rendered.includes('</script> "Essay"'));
});
