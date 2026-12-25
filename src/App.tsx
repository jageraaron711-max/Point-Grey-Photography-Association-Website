import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { ARCHIVE_ITEMS, SHOW_PREVIEW_DEMOS } from './data/siteConfig';
import { filterVisibleItems, type ArchiveItem, type Language } from './utils/archiveFilter';
import {
  THEME_STORAGE_KEY,
  cycleThemeMode,
  parseStoredThemeMode,
  resolveTheme,
  type ThemeMode,
} from './utils/themeMode';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArchiveLightbox } from './components/ArchiveLightbox';
import { RouteSeoManager } from './components/RouteSeoManager';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { CoverageView } from './views/CoverageView';
import { WorkDetailView } from './views/WorkDetailView';
import { ActivitiesView } from './views/ActivitiesView';
import { PressAboutView } from './views/PressAboutView';
import { ContactView } from './views/ContactView';
import { PoliciesView } from './views/PoliciesView';
import { InternalWorkspaceView } from './views/InternalWorkspaceView';
import { NotFoundView } from './views/NotFoundView';

function ScrollToTopOnRouteChange() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const rawId = hash.replace(/^#/, '');
    const resolvedId = pathname === '/press' && rawId === 'archive' ? 'newsroom' : rawId;
    const scrollToTarget = () => {
      const target = document.getElementById(resolvedId);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };

    const rafId = window.requestAnimationFrame(scrollToTarget);
    const timerId = window.setTimeout(scrollToTarget, 80);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [pathname, hash]);
  return null;
}

function ArchiveRedirect() {
  return <Navigate to="/press#newsroom" replace />;
}

function AppShell() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('pgpa_lang');
      return saved === 'zh' ? 'zh' : 'en';
    } catch {
      return 'en';
    }
  });

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      return parseStoredThemeMode(window.localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'system';
    }
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const resolvedTheme = resolveTheme(themeMode, systemPrefersDark);

  const visibleWorks = filterVisibleItems(ARCHIVE_ITEMS, SHOW_PREVIEW_DEMOS);

  const [lightboxState, setLightboxState] = useState<{
    item: ArchiveItem | null;
    list: ArchiveItem[];
  }>({ item: null, list: visibleWorks });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPrefersDark(event.matches);
    };
    setSystemPrefersDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const isDark = resolvedTheme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors in restricted frames
    }
  }, [themeMode, resolvedTheme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try {
      window.localStorage.setItem('pgpa_lang', lang);
    } catch {
      // Ignore storage errors in restricted frames
    }
  }, [lang]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleToggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'zh' : 'en'));
  }, []);

  const handleCycleTheme = useCallback(() => {
    setThemeMode((prev) => cycleThemeMode(prev));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3F]">
      <ScrollToTopOnRouteChange />
      <RouteSeoManager lang={lang} />

      <Navbar
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        themeMode={themeMode}
        resolvedTheme={resolvedTheme}
        onCycleTheme={handleCycleTheme}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomeView lang={lang} />} />
          <Route path="/about" element={<AboutView lang={lang} />} />
          <Route path="/coverage" element={<CoverageView lang={lang} />} />
          <Route path="/equipment" element={<Navigate to="/" replace />} />
          <Route path="/gear" element={<Navigate to="/" replace />} />
          <Route path="/gears" element={<Navigate to="/" replace />} />
          <Route path="/activities" element={<ActivitiesView lang={lang} />} />
          <Route path="/academy" element={<Navigate to="/" replace />} />
          <Route
            path="/press"
            element={<PressAboutView lang={lang} onCopySuccess={showToast} />}
          />
          <Route path="/press-dossier" element={<Navigate to="/press#media-kit" replace />} />
          <Route path="/media-kit" element={<Navigate to="/press#media-kit" replace />} />
          <Route path="/join" element={<Navigate to="/contact#join" replace />} />
          <Route path="/policies" element={<PoliciesView lang={lang} />} />
          <Route
            path="/contact"
            element={<ContactView lang={lang} onCopySuccess={showToast} />}
          />
          <Route path="/archive" element={<ArchiveRedirect />} />
          <Route
            path="/work/:slug"
            element={<WorkDetailView lang={lang} onCopySuccess={showToast} />}
          />
          <Route
            path="/internal/workspace"
            element={<InternalWorkspaceView lang={lang} />}
          />
          <Route path="*" element={<NotFoundView lang={lang} />} />
        </Routes>
      </main>

      <Footer lang={lang} />

      <ArchiveLightbox
        item={lightboxState.item}
        items={lightboxState.list}
        lang={lang}
        onClose={() => setLightboxState((prev) => ({ ...prev, item: null }))}
        onSelect={(item) => setLightboxState((prev) => ({ ...prev, item }))}
      />

      {/* Subtle Editorial Clipboard Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-8 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B1F3F] text-white text-xs font-mono rounded shadow-lg border border-white/10"
        >
          <Check className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
