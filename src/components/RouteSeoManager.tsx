import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ARCHIVE_ITEMS, SHOW_PREVIEW_DEMOS } from '../data/siteConfig';
import { filterVisibleItems, type Language } from '../utils/archiveFilter';
import { applyDocumentSeo, resolveRouteSeo } from '../utils/seo';

interface RouteSeoManagerProps {
  lang: Language;
}

export function RouteSeoManager({ lang }: RouteSeoManagerProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const visibleStories = filterVisibleItems(ARCHIVE_ITEMS, SHOW_PREVIEW_DEMOS);
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const meta = resolveRouteSeo({
      pathname,
      lang,
      origin,
      stories: visibleStories,
    });
    applyDocumentSeo(meta);
  }, [pathname, lang]);

  return null;
}
