import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { EXTERNAL_LINKS, UI_COPY, t } from '../data/siteConfig';
import { isValidExternalUrl, type Language } from '../utils/archiveFilter';
import type { ResolvedTheme, ThemeMode } from '../utils/themeMode';
import { EmblemMark } from './EmblemMark';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  onCycleTheme: () => void;
}

export function Navbar({
  lang,
  onToggleLanguage,
  themeMode,
  resolvedTheme,
  onCycleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const hasVisualNewsroom = isValidExternalUrl(EXTERNAL_LINKS.pgNewsUrl);

  // Close menu drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Global Escape key and outside-click close menu
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [menuOpen]);

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/coverage') {
      return location.pathname === '/coverage' || location.pathname.startsWith('/work/');
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const desktopNavItems: { path: string; label: string }[] = [
    { path: '/about', label: t(UI_COPY.nav.about, lang) },
    { path: '/coverage', label: t(UI_COPY.nav.coverage, lang) },
    { path: '/activities', label: t(UI_COPY.nav.activities, lang) },
    { path: '/press', label: t(UI_COPY.nav.press, lang) },
    { path: '/contact', label: t(UI_COPY.nav.contact, lang) },
  ];

  const themeLabel =
    themeMode === 'system'
      ? lang === 'zh'
        ? '自动'
        : 'Auto'
      : themeMode === 'dark'
        ? lang === 'zh'
          ? '深色'
          : 'Dark'
        : lang === 'zh'
          ? '浅色'
          : 'Light';

  const themeTitle =
    themeMode === 'system'
      ? lang === 'zh'
        ? `跟随系统（当前：${resolvedTheme === 'dark' ? '深色' : '浅色'}）— 点击切换`
        : `System theme (currently ${resolvedTheme}) — click to switch`
      : themeMode === 'dark'
        ? lang === 'zh'
          ? '深色模式 — 点击切换浅色'
          : 'Dark mode — click for Light'
        : lang === 'zh'
          ? '浅色模式 — 点击恢复跟随系统'
          : 'Light mode — click for System Auto';

  return (
    <header
      ref={headerRef}
      className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Official Emblem + Compact Editorial PGPA Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-left shrink-0 group"
          aria-label={
            lang === 'zh'
              ? 'Point Grey 青年摄影协会（PGPA）— 首页'
              : 'Point Grey Photography Association (PGPA) — Home'
          }
        >
          <EmblemMark size="md" className="group-hover:opacity-90 transition-opacity" />
          <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#0B1F3F]">
            PGPA
          </span>
        </Link>

        {/* Right: Desktop Horizontal Nav + Language & Theme Controls / Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-6">
          <nav
            aria-label={lang === 'zh' ? '主导航' : 'Primary Navigation'}
            className="hidden lg:flex items-center gap-6"
          >
            {desktopNavItems.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium transition-colors whitespace-nowrap py-1 border-b-2 ${
                    active
                      ? 'text-[#0B1F3F] border-[#0B4F8C] font-semibold'
                      : 'text-[#475569] border-transparent hover:text-[#0B1F3F]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <span
            className="hidden lg:block h-4 w-px bg-[#E2E8F0]"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              data-testid="lang-toggle-btn"
              onClick={onToggleLanguage}
              aria-label={t(UI_COPY.nav.langToggleAria, lang)}
              className="inline-flex items-center justify-center px-2.5 py-1.5 text-xs sm:text-[13px] font-medium rounded text-[#0B1F3F] hover:bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0] transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'en' ? '中文' : 'EN'}
            </button>

            <button
              type="button"
              data-testid="theme-mode-toggle"
              onClick={onCycleTheme}
              title={themeTitle}
              aria-label={
                lang === 'zh' ? `外观模式：${themeLabel}` : `Appearance mode: ${themeLabel}`
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-[13px] font-medium rounded text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0] transition-colors whitespace-nowrap cursor-pointer"
            >
              {themeMode === 'system' ? (
                <Monitor className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
              ) : themeMode === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-[#B89758]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{themeLabel}</span>
            </button>

            {/* Narrow-screen (< lg) Drawer Toggle */}
            <button
              type="button"
              data-testid="nav-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? t(UI_COPY.nav.menuClose, lang) : t(UI_COPY.nav.menuOpen, lang)
              }
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-[#E2E8F0] text-[#0B1F3F] hover:border-[#0B1F3F] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer (< lg) */}
        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label={lang === 'zh' ? '移动端主导航' : 'Mobile Primary Navigation'}
            data-testid="nav-menu-drawer"
            className="lg:hidden absolute left-0 right-0 top-full border-t border-b border-[#E2E8F0] bg-white shadow-lg px-4 py-3 space-y-1 z-50"
          >
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              aria-current={isRouteActive('/') ? 'page' : undefined}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                isRouteActive('/')
                  ? 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0] font-semibold'
                  : 'text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC]'
              }`}
            >
              <span>{t(UI_COPY.nav.home, lang)}</span>
              {isRouteActive('/') && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B4F8C]" aria-hidden="true" />
              )}
            </Link>

            {desktopNavItems.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                    active
                      ? 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0] font-semibold'
                      : 'text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B4F8C]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}

            <Link
              to="/policies"
              onClick={() => setMenuOpen(false)}
              aria-current={isRouteActive('/policies') ? 'page' : undefined}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                isRouteActive('/policies')
                  ? 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0] font-semibold'
                  : 'text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC]'
              }`}
            >
              <span>{lang === 'zh' ? '制度与治理政策' : 'Policies & Governance'}</span>
              {isRouteActive('/policies') && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B4F8C]" aria-hidden="true" />
              )}
            </Link>

            {hasVisualNewsroom && (
              <>
                <div className="my-1.5 border-t border-[#E2E8F0]" />
                <a
                  href={EXTERNAL_LINKS.pgNewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  data-testid="nav-visual-newsroom-link"
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#0B4F8C] hover:bg-[#F8FAFC] rounded-md transition-colors"
                >
                  <span>{t(UI_COPY.nav.pgNews, lang)}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
