import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { EXTERNAL_LINKS, UI_COPY, t } from '../data/siteConfig';
import { INSTITUTIONAL_IDENTITY, INSTITUTIONAL_POLICIES } from '../data/institutionalData';
import { isValidExternalUrl, type Language } from '../utils/archiveFilter';
import { EmblemMark } from './EmblemMark';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const hasVisualNewsroom = isValidExternalUrl(EXTERNAL_LINKS.pgNewsUrl);

  const navLinks = [
    { to: '/', label: t(UI_COPY.nav.home, lang) },
    { to: '/about', label: t(UI_COPY.nav.about, lang) },
    { to: '/coverage', label: t(UI_COPY.nav.coverage, lang) },
    { to: '/activities', label: t(UI_COPY.nav.activities, lang) },
    { to: '/press', label: t(UI_COPY.nav.press, lang) },
    { to: '/contact', label: t(UI_COPY.nav.contact, lang) },
  ];

  return (
    <footer className="no-print bg-[#F8FAFC] border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E2E8F0]">
          {/* Column 1: Institutional Identity & Transparent Status Disclosures */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              aria-label="Point Grey Photography Association — Home"
              className="inline-flex items-center gap-3 group"
            >
              <EmblemMark size="md" className="group-hover:opacity-90 transition-opacity" />
              <div className="min-w-0">
                <p className="font-serif font-bold text-base text-[#0B1F3F] leading-snug">
                  {INSTITUTIONAL_IDENTITY.officialName}
                </p>
                <p className="font-mono text-[11px] text-[#64748B] tracking-wide">
                  {INSTITUTIONAL_IDENTITY.abbreviation} · {INSTITUTIONAL_IDENTITY.chineseName}
                </p>
              </div>
            </Link>

            <p className="text-xs text-[#475569] leading-relaxed">
              {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph1, lang)}{' '}
              {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph2, lang)}
            </p>

            <div className="pt-1 space-y-1.5 text-[11px] text-[#64748B] leading-relaxed">
              <p>{t(INSTITUTIONAL_IDENTITY.statusDisclosure, lang)}</p>
              <p>{t(INSTITUTIONAL_IDENTITY.schoolIndependenceDisclosure, lang)}</p>
            </div>
          </div>

          {/* Column 2: Official Site Navigation */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B1F3F] font-semibold mb-4">
              {lang === 'zh' ? '协会网站' : 'Organization'}
            </p>
            <nav aria-label="Footer Organization Navigation" className="flex flex-col space-y-2">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-xs text-[#475569] hover:text-[#0B1F3F] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Visual Newsroom, Media Contact & Channels */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B1F3F] font-semibold mb-3">
                {lang === 'zh' ? '独立视觉新闻平台' : 'Visual Newsroom'}
              </p>
              {hasVisualNewsroom && (
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={EXTERNAL_LINKS.pgNewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#0B1F3F] text-white text-xs font-medium hover:bg-[#132E5B] transition-colors"
                  >
                    <span>{lang === 'zh' ? '访问 PGPA Visual Newsroom' : 'Visit PGPA Visual Newsroom'}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  </a>
                  <a
                    href={EXTERNAL_LINKS.selectedCoverageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0B4F8C] hover:text-[#083D6D] transition-colors"
                  >
                    <span>{lang === 'zh' ? '精选报道' : 'Selected coverage'}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              )}
              <p className="text-[11px] text-[#64748B] mt-2 leading-relaxed">
                {lang === 'zh'
                  ? '完整赛事报道、现场图集与视觉专题均发布于独立视觉新闻室。'
                  : 'Full match reports, photo galleries, and visual stories publish on our standalone newsroom.'}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B1F3F] font-semibold mb-2">
                {lang === 'zh' ? '媒体与官方联络' : 'Media Contact'}
              </p>
              <a
                href={`mailto:${INSTITUTIONAL_IDENTITY.primaryContactEmail}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span>{INSTITUTIONAL_IDENTITY.primaryContactEmail}</span>
              </a>
              <p className="text-[11px] text-[#64748B] mt-1">
                {lang === 'zh'
                  ? 'Aaron Peng · 创始人兼主席 / 总编辑'
                  : 'Aaron Peng · Founder & President / Editor-in-Chief'}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B1F3F] font-semibold mb-2">
                {lang === 'zh' ? '官方渠道与合作方' : 'Channels & Partner'}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#475569]">
                <a
                  href={EXTERNAL_LINKS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0B1F3F] transition-colors"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                </a>
                <a
                  href={EXTERNAL_LINKS.redNotesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0B1F3F] transition-colors"
                >
                  <span>{lang === 'zh' ? '小红书' : 'RedNotes'}</span>
                  <ExternalLink className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                </a>
                <Link to="/contact" className="hover:text-[#0B1F3F] transition-colors">
                  {lang === 'zh' ? '微信群（审核后邀请）' : 'WeChat (Invite-Only)'}
                </Link>
                <a
                  href={EXTERNAL_LINKS.ctdImagesWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0B1F3F] transition-colors"
                >
                  <span>CTD Images</span>
                  <ExternalLink className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Institutional Policies & Governance */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0B1F3F] font-semibold mb-4">
              {lang === 'zh' ? '制度规范与治理政策' : 'Policies & Governance'}
            </p>
            <nav aria-label="Footer Policies Navigation" className="grid grid-cols-1 gap-2">
              {INSTITUTIONAL_POLICIES.map((policy) => (
                <Link
                  key={policy.id}
                  to={`/policies#${policy.anchor}`}
                  className="text-xs text-[#475569] hover:text-[#0B1F3F] transition-colors"
                >
                  {t(policy.title, lang)}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Copyright & Official Slogan Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <div className="font-mono text-[#475569]">
            <span>{t(UI_COPY.brand.copyright, lang)}</span>
            <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>{t(INSTITUTIONAL_IDENTITY.headquarters, lang)}</span>
          </div>
          <p className="font-serif italic text-sm text-[#0B1F3F]">
            “{t(INSTITUTIONAL_IDENTITY.slogan, lang)}”
          </p>
        </div>
      </div>
    </footer>
  );
}
