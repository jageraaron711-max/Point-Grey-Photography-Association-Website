import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ExternalLink, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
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
    if (path === '/equipment') {
      return location.pathname === '/equipment' || location.pathname === '/gear';
    }
    if (path === '/press') {
      return (
        location.pathname === '/press' ||
        location.pathname === '/archive' ||
        location.pathname.startsWith('/work/')
      );
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const navItems: { path: string; label: string }[] = [
    { path: '/', label: t(UI_COPY.nav.home, lang) },
    { path: '/about', label: t(UI_COPY.nav.about, lang) },
    { path: '/coverage', label: t(UI_COPY.nav.coverage, lang) },
    { path: '/equipment', label: t(UI_COPY.nav.equipment, lang) },
    { path: '/activities', label: t(UI_COPY.nav.activities, lang) },
    { path: '/academy', label: t(UI_COPY.nav.academy, lang) },
    { path: '/press', label: t(UI_COPY.nav.press, lang) },
    { path: '/join', label: t(UI_COPY.nav.join, lang) },
  ];

  return (
    <header
      ref={headerRef}
      className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Emblem + Full Association Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-3 text-left flex-1 sm:flex-none min-w-0 group"
          aria-label="Point Grey Photography Association — Home"
        >
          <EmblemMark
            size="md"
            className="group-hover:opacity-90 transition-opacity"
          />
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-serif font-bold text-[12px] sm:text-sm xl:text-[15px] tracking-tight text-[#0B1F3F] leading-tight sm:whitespace-nowrap">
              {t(UI_COPY.brand.full, lang)}
            </span>
            <span className="hidden sm:inline font-mono text-[9.5px] tracking-wider text-[#64748B] mt-0.5 uppercase whitespace-nowrap">
              {lang === 'en' ? 'PGPA · Vancouver, BC' : 'Point Grey Photography Association · PGPA'}
            </span>
          </span>
        </Link>

        {/* Right: Visual Newsroom External CTA + Theme Toggle + EN / 中文 Toggle + Universal Menu Icon */}
        <div className="flex items-center gap-2 shrink-0">
          {hasVisualNewsroom && (
            <a
              href={EXTERNAL_LINKS.pgNewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-visual-newsroom-link"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0B1F3F] text-white text-xs font-medium hover:bg-[#132E5B] transition-colors whitespace-nowrap"
            >
              <span>{t(UI_COPY.nav.pgNews, lang)}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            data-testid="theme-mode-toggle"
            onClick={onCycleTheme}
            title={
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
                    : 'Light mode — click for System Auto'
            }
            aria-label={
              lang === 'zh'
                ? `外观模式：${
                    themeMode === 'system' ? '跟随系统' : themeMode === 'dark' ? '深色' : '浅色'
                  }`
                : `Appearance mode: ${themeMode}`
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono font-medium border border-[#E2E8F0] rounded text-[#0B1F3F] hover:border-[#0B1F3F] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {themeMode === 'system' ? (
              <Monitor className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
            ) : themeMode === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-[#B89758]" aria-hidden="true" />
            )}
            <span className="hidden md:inline text-[11px]">
              {themeMode === 'system'
                ? lang === 'zh'
                  ? '系统'
                  : 'Auto'
                : themeMode === 'dark'
                  ? lang === 'zh'
                    ? '深色'
                    : 'Dark'
                  : lang === 'zh'
                    ? '浅色'
                    : 'Light'}
            </span>
          </button>

          <button
            type="button"
            data-testid="lang-toggle-btn"
            onClick={onToggleLanguage}
            aria-label={t(UI_COPY.nav.langToggleAria, lang)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono font-medium border border-[#E2E8F0] rounded text-[#0B1F3F] hover:border-[#0B1F3F] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className={lang === 'en' ? 'font-semibold text-[#0B1F3F]' : 'text-[#94A3B8]'}>
              EN
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              /
            </span>
            <span className={lang === 'zh' ? 'font-semibold text-[#0B1F3F]' : 'text-[#94A3B8]'}>
              中文
            </span>
          </button>

          <button
            type="button"
            data-testid="nav-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? t(UI_COPY.nav.menuClose, lang) : t(UI_COPY.nav.menuOpen, lang)
            }
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-[#E2E8F0] text-[#0B1F3F] hover:border-[#0B1F3F] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Universal Navigation Menu Panel (Mobile full-width drawer / Desktop right-aligned popover) */}
        {menuOpen && (
          <nav
            aria-label="Primary Navigation"
            data-testid="nav-menu-drawer"
            className="absolute left-0 right-0 top-full sm:left-auto sm:right-6 lg:right-8 sm:top-[calc(100%+8px)] sm:w-72 border-t sm:border border-[#E2E8F0] sm:rounded-lg bg-white shadow-lg px-4 py-4 sm:p-2.5 space-y-1 z-50"
          >
            {navItems.map((item) => {
              const active = isRouteActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    active
                      ? 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0] font-semibold'
                      : 'text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}

            <div className="my-1.5 border-t border-[#E2E8F0]" />

            {hasVisualNewsroom && (
              <a
                href={EXTERNAL_LINKS.pgNewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-[#0B1F3F] hover:bg-[#F8FAFC] rounded-md transition-colors"
              >
                <span>{t(UI_COPY.nav.pgNews, lang)}</span>
                <ExternalLink className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
              </a>
            )}

            <Link
              to="/policies"
              onClick={() => setMenuOpen(false)}
              aria-current={isRouteActive('/policies') ? 'page' : undefined}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isRouteActive('/policies')
                  ? 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0] font-semibold'
                  : 'text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC]'
              }`}
            >
              <span>{lang === 'zh' ? '制度与治理政策' : 'Policies & Governance'}</span>
              {isRouteActive('/policies') && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" aria-hidden="true" />
              )}
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              aria-current={isRouteActive('/contact') ? 'page' : undefined}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isRouteActive('/contact')
                  ? 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0] font-semibold'
                  : 'text-[#475569] hover:text-[#0B1F3F] hover:bg-[#F8FAFC]'
              }`}
            >
              <span>{t(UI_COPY.nav.contact, lang)}</span>
              {isRouteActive('/contact') && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8]" aria-hidden="true" />
              )}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
