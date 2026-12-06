import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Newspaper,
  ShieldCheck,
} from 'lucide-react';
import {
  EXTERNAL_LINKS,
  MEDIA_PARTNERS,
  SHOW_PREVIEW_DEMOS,
  t,
} from '../data/siteConfig';
import {
  DEPARTMENTS_DATA,
  GOVERNANCE_OVERSIGHT,
  INSTITUTIONAL_IDENTITY,
  INSTITUTIONAL_POLICIES,
} from '../data/institutionalData';
import {
  filterVisibleItems,
  isValidExternalUrl,
  type Language,
} from '../utils/archiveFilter';
import { buildMailtoUrl } from '../utils/emailLinks';

interface PressAboutViewProps {
  lang: Language;
  onCopySuccess: (message: string) => void;
}

export function PressAboutView({ lang, onCopySuccess }: PressAboutViewProps) {
  const location = useLocation();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasNewsroom = isValidExternalUrl(EXTERNAL_LINKS.pgNewsUrl);
  const hasMediaKitPdf = isValidExternalUrl(INSTITUTIONAL_IDENTITY.mediaKitPdfUrl);
  const visiblePartners = filterVisibleItems(MEDIA_PARTNERS, SHOW_PREVIEW_DEMOS);
  const editorialPolicy = INSTITUTIONAL_POLICIES.find((p) => p.id === 'editorial-standards');

  useEffect(() => {
    if (!location.hash) return;
    const rawId = location.hash.replace('#', '');
    const id = rawId === 'archive' ? 'newsroom' : rawId;
    const target = document.getElementById(id);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [location.hash]);

  const handleCopyPressEmail = async () => {
    try {
      await navigator.clipboard.writeText(INSTITUTIONAL_IDENTITY.primaryContactEmail);
    } catch {
      // Fallback handled by toast
    }
    setCopiedEmail(true);
    onCopySuccess(
      lang === 'en'
        ? `Copied ${INSTITUTIONAL_IDENTITY.primaryContactEmail}`
        : `已复制 ${INSTITUTIONAL_IDENTITY.primaryContactEmail}`
    );
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const subnavItems = [
    { id: 'newsroom', label: { en: 'Visual Newsroom', zh: '视觉新闻室' } },
    { id: 'masthead', label: { en: 'Masthead', zh: '编辑与管理名录' } },
    { id: 'media-kit', label: { en: 'Media Kit', zh: '媒体资料' } },
    { id: 'editorial-standards', label: { en: 'Editorial Standards', zh: '编辑标准' } },
    { id: 'media-relations', label: { en: 'Media Relations', zh: '媒体关系与资质' } },
    { id: 'partnerships', label: { en: 'Partnerships & Licensing', zh: '合作与授权' } },
    { id: 'press-contact', label: { en: 'Press Contact', zh: '媒体联络' } },
  ];

  return (
    <div className="bg-white">
      {/* Header Band + Primary Press Verification Strip */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA 媒体与公关中心 · 面向联赛、俱乐部与赛事主办方'
              : 'PGPA PRESS & MEDIA · FOR LEAGUES, TEAMS & EVENT ORGANIZERS'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            {lang === 'zh' ? '媒体与公关中心' : 'Press & Media'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
            {lang === 'zh'
              ? '提供 Point Grey 青年摄影协会（PGPA）已确认管理名录、机构媒体资料概览、编辑伦理准则、赛事媒体证联络流程、已确认合作伙伴及合规版权授权咨询。'
              : 'Official institutional press center for Point Grey Photography Association (PGPA): verified masthead, media kit overview, editorial standards, accreditation verification, confirmed partners, and licensing inquiries.'}
          </p>

          {/* Verified Primary Press Contact Strip */}
          <div
            data-testid="press-action-strip"
            className="bg-white/[0.06] border border-white/15 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#B89758] font-semibold">
                {lang === 'zh'
                  ? '官方媒体关系与任务核验联系人'
                  : 'PRIMARY MEDIA RELATIONS & ASSIGNMENT VERIFICATION'}
              </p>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-xl font-bold text-white">
                  {GOVERNANCE_OVERSIGHT.executiveLead.name}
                </span>
                <span className="font-mono text-xs text-[#7DD3FC]">
                  {t(GOVERNANCE_OVERSIGHT.executiveLead.titles, lang)}
                </span>
              </div>
              <p className="font-mono text-xs text-slate-200">
                {INSTITUTIONAL_IDENTITY.primaryContactEmail}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildMailtoUrl({
                  to: INSTITUTIONAL_IDENTITY.primaryContactEmail,
                  subject:
                    lang === 'zh'
                      ? '[PGPA 媒体与公关咨询]'
                      : '[PGPA Press & Media Relations Inquiry]',
                })}
                data-keep-light="true"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-white text-[#0B1F3F] text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span>{lang === 'zh' ? '发送媒体联络邮件' : 'Email Press Desk'}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPressEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-white/25 text-xs font-mono text-white hover:border-[#00B4D8] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    <span>{lang === 'zh' ? '已复制邮箱' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'zh' ? '复制邮箱' : 'Copy Email'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Sub-Navigation */}
      <nav
        aria-label="Press & Media Sections"
        className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-6 overflow-x-auto">
          {subnavItems.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="font-mono text-xs text-[#475569] hover:text-[#0B1F3F] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {t(sec.label, lang)}
            </button>
          ))}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* 01 / STANDALONE VISUAL NEWSROOM */}
        <section
          id="newsroom"
          data-testid="newsroom-redirect-section"
          className="scroll-mt-32"
        >
          <div className="bg-[#0B1F3F] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs text-[#7DD3FC] font-medium tracking-wider">
                <Newspaper className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'zh' ? '独立视觉新闻发布平台' : 'STANDALONE JOURNALISM PLATFORM'}
                </span>
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                PGPA Visual Newsroom
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {lang === 'zh'
                  ? 'PGPA 采用双站分离架构：所有完整比赛报道、新闻稿件、大型图集、人物专访与纪录短片均独立发布于 PGPA Visual Newsroom，方便联赛公关团队与读者集中查阅已发表作品。'
                  : 'Under PGPA’s dual-website architecture, all full match reports, editorial articles, photo galleries, interviews, and documentary films publish on our dedicated PGPA Visual Newsroom.'}
              </p>
              {hasNewsroom && (
                <p className="font-mono text-xs text-slate-300 break-all">
                  {EXTERNAL_LINKS.pgNewsUrl}
                </p>
              )}
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-3 lg:items-end">
              {hasNewsroom && (
                <a
                  href={EXTERNAL_LINKS.pgNewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="newsroom-direct-link"
                  data-keep-light="true"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#0B1F3F] rounded hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'zh' ? '访问 PGPA Visual Newsroom' : 'Open PGPA Visual Newsroom'}</span>
                  <ExternalLink className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                </a>
              )}
              <Link
                to="/coverage"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-mono text-slate-200 border border-white/25 rounded hover:border-white hover:text-white transition-colors whitespace-nowrap"
              >
                <span>{lang === 'zh' ? '浏览报道范围体系' : 'View Coverage Scope'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 02 / VERIFIED MASTHEAD */}
        <section id="masthead" className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '01 · 编辑与管理名录' : '01 · VERIFIED MASTHEAD'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '已确认核心负责人与部门治理状态' : 'Confirmed Leadership & Departmental Oversight'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '为便于赛事主办方核验出勤记者与官方信函，本名录严格仅列出已确认的负责人信息。'
                : 'To give communications directors reliable verification, this masthead publishes only confirmed executive leadership and transparent departmental statuses.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <article className="lg:col-span-6 border border-[#0B1F3F] p-6 sm:p-7 bg-white space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-[#0B1F3F] text-white font-serif font-bold text-lg flex items-center justify-center shrink-0">
                  {GOVERNANCE_OVERSIGHT.executiveLead.initials}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                    {GOVERNANCE_OVERSIGHT.executiveLead.name}
                  </h3>
                  <p className="font-mono text-xs text-[#00B4D8] font-medium">
                    {t(GOVERNANCE_OVERSIGHT.executiveLead.titles, lang)}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#0B1F3F] bg-[#F8FAFC] border border-[#CBD5E1] px-2.5 py-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span>
                  {lang === 'zh'
                    ? '官方任务核验与媒体资质联络人'
                    : 'Authorized Assignment & Accreditation Verifier'}
                </span>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">
                {t(GOVERNANCE_OVERSIGHT.executiveLead.bio, lang)}
              </p>

              <p className="text-xs font-medium text-[#0B1F3F]">
                {t(GOVERNANCE_OVERSIGHT.executiveLead.directDepartments, lang)}
              </p>

              <div className="pt-3 border-t border-[#E2E8F0]">
                <a
                  href={`mailto:${GOVERNANCE_OVERSIGHT.executiveLead.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#0B1F3F] hover:text-[#00B4D8]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  <span>{GOVERNANCE_OVERSIGHT.executiveLead.email}</span>
                </a>
              </div>
            </article>

            <div className="lg:col-span-6 border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">
                {lang === 'zh' ? '部门负责人状态一览' : 'DEPARTMENT LEADERSHIP STATUS'}
              </p>
              <div className="divide-y divide-[#E2E8F0]">
                {DEPARTMENTS_DATA.map((dept) => (
                  <div key={dept.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span className="font-semibold text-[#0B1F3F]">{t(dept.name, lang)}</span>
                    <span className="font-mono text-[#64748B]">
                      {dept.leadName
                        ? `${dept.leadName} (${lang === 'zh' ? '直接分管' : 'Executive Oversight'})`
                        : lang === 'zh'
                          ? '待确认任命'
                          : 'Pending Confirmation'}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#64748B] pt-2">
                {lang === 'zh'
                  ? '理事会（Board of Directors）治理架构正配合 BC 省非营利组织注册筹备中。'
                  : 'Board of Directors governance structure is in formation alongside BC non-profit society registration preparation.'}
              </p>
            </div>
          </div>
        </section>

        {/* 03 / INSTITUTIONAL MEDIA KIT */}
        <section id="media-kit" className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '02 · 机构媒体资料包' : '02 · INSTITUTIONAL MEDIA KIT'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '官方身份档案与媒体概览' : 'Official Organization Fact Sheet'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0] text-sm">
              {[
                {
                  label: { en: 'Official Name', zh: '官方英文名称' },
                  value: `${INSTITUTIONAL_IDENTITY.officialName} (${INSTITUTIONAL_IDENTITY.abbreviation})`,
                },
                {
                  label: { en: 'Official Chinese Name', zh: '官方中文名称' },
                  value: INSTITUTIONAL_IDENTITY.chineseName,
                },
                {
                  label: { en: 'Headquarters', zh: '总部所在地' },
                  value: t(INSTITUTIONAL_IDENTITY.headquarters, lang),
                },
                {
                  label: { en: 'Organization Type', zh: '机构定位' },
                  value: t(INSTITUTIONAL_IDENTITY.organizationType, lang),
                },
                {
                  label: { en: 'Legal & Non-Profit Status', zh: '非营利筹备状态' },
                  value: t(INSTITUTIONAL_IDENTITY.statusDisclosure, lang),
                },
                {
                  label: { en: 'School Independence', zh: '独立运营声明' },
                  value: t(INSTITUTIONAL_IDENTITY.schoolIndependenceDisclosure, lang),
                },
              ].map((row, idx) => (
                <div key={idx} className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-4 font-mono text-xs text-[#64748B] uppercase tracking-wider">
                    {t(row.label, lang)}
                  </span>
                  <span className="sm:col-span-8 text-xs sm:text-sm text-[#0B1F3F] leading-relaxed">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#B89758] font-semibold uppercase tracking-wider">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'zh' ? 'PDF 媒体手册状态' : 'PDF MEDIA KIT STATUS'}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                  {hasMediaKitPdf
                    ? lang === 'zh'
                      ? '下载 PGPA 官方媒体手册 (PDF)'
                      : 'Download PGPA Official Media Kit (PDF)'
                    : lang === 'zh'
                      ? 'PDF 媒体手册定稿中，支持邮件索取'
                      : 'PDF Media Kit Pending Final Upload'}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {hasMediaKitPdf
                    ? lang === 'zh'
                      ? '包含协会官方简介、报道样本链接、视觉规范及联系人信息。'
                      : 'Includes official organization profile, published coverage references, brand mark usage, and press verification contact.'
                    : lang === 'zh'
                      ? '为避免提供无效下载链接，新版机构 PDF 媒体资料包正在终稿排版中。联赛公关团队或赛事主办方可直接致函索取最新媒体介绍信与作品参考。'
                      : 'Rather than linking to a placeholder file, our finalized PDF Media Kit is pending publication. Leagues and event organizers may request a tailored accreditation letter and portfolio overview directly by email.'}
                </p>
              </div>

              {hasMediaKitPdf ? (
                <a
                  href={INSTITUTIONAL_IDENTITY.mediaKitPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-xs font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <span>{lang === 'zh' ? '下载媒体手册 PDF' : 'Download Media Kit PDF'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={buildMailtoUrl({
                    to: INSTITUTIONAL_IDENTITY.primaryContactEmail,
                    subject: '[PGPA Media Kit Request]',
                  })}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-xs font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  <span>{lang === 'zh' ? '邮件索取媒体资料包' : 'Request Media Kit via Email'}</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 04 / EDITORIAL STANDARDS */}
        <section
          id="editorial-standards"
          className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '03 · 编辑与采编标准' : '03 · EDITORIAL STANDARDS'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '新闻独立性、零 AI 篡改与透明署名' : 'Editorial Ethics & Photojournalism Charter'}
              </h2>
            </div>

            <Link
              to="/policies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3F] hover:text-[#00B4D8]"
            >
              <span>{lang === 'zh' ? '阅读全部 8 项制度与合规政策' : 'Read All 8 Institutional Policies'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {editorialPolicy && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {editorialPolicy.clauses.map((clause, idx) => (
                <div key={idx} className="border border-[#E2E8F0] p-6 bg-white space-y-2">
                  <span className="font-mono text-[11px] text-[#B89758] font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                    {t(clause.heading, lang)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t(clause.body, lang)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 05 / MEDIA RELATIONS & ACCREDITATION */}
        <section
          id="media-relations"
          className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-6"
        >
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '04 · 媒体关系与赛事资质' : '04 · MEDIA RELATIONS & ACCREDITATION'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '赛事媒体证申请与任务核验机制' : 'Accreditation Verification & Host Venue Compliance'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-2">
              <p className="font-mono text-[11px] text-[#00B4D8] font-semibold">STEP 01</p>
              <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '官方发函与单场/赛季申请' : 'Formal Assignment Requests'}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? '所有 PGPA 赛季或单场媒体资质申请均由总编辑兼媒体关系负责人统一核发，明确注明摄影师/记者姓名与预计发布于 PGPA Visual Newsroom 的报道计划。'
                  : 'All single-match and seasonal credential requests originate from PGPA Media Relations with named editorial assignments destined for PGPA Visual Newsroom.'}
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-2">
              <p className="font-mono text-[11px] text-[#00B4D8] font-semibold">STEP 02</p>
              <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '严格遵守场馆媒体区纪律' : 'Strict Venue & Broadcast Compliance'}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? '出勤成员严格停留在获批摄影位或混采区，服从安保与赛事公关指令，严守联赛视频禁播与商用授权限制。'
                  : 'Assigned youth journalists strictly remain within designated photo positions and mixed zones, honoring all host broadcast rightsholder embargoes.'}
              </p>
            </div>
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-2">
              <p className="font-mono text-[11px] text-[#00B4D8] font-semibold">STEP 03</p>
              <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '青年赛事与活动邀约报道' : 'Youth Event Coverage Invitations'}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? '欢迎大温模拟联合国大会、青年商赛、高校校队及中学锦标赛主办方邀请 PGPA 进行非营利视觉新闻记录。'
                  : 'MUN conferences, youth business competitions, university athletics, and school tournaments are welcome to invite PGPA coverage.'}
              </p>
            </div>
          </div>
        </section>

        {/* 06 / CONFIRMED PARTNERSHIPS & LICENSING INQUIRY */}
        <section
          id="partnerships"
          className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-8"
        >
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '05 · 媒体合作与图片授权咨询' : '05 · CONFIRMED PARTNERS & LICENSING'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '已确认合作伙伴及合规授权声明' : 'Verified Media Partner & Licensing Guidelines'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Confirmed Partner (CTD Images preserved truthfully) */}
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                {lang === 'zh' ? '已确认媒体合作伙伴' : 'CONFIRMED MEDIA PARTNER'}
              </p>
              {visiblePartners.map((partner) => (
                <div
                  key={partner.id}
                  data-testid={`partner-card-${partner.id}`}
                  className="bg-[#0B1F3F] text-white p-6 space-y-4"
                >
                  <div className="flex items-center gap-4">
                    {partner.logoUrl && (
                      <div className="w-16 h-16 rounded overflow-hidden bg-black border border-white/15 shrink-0 flex items-center justify-center">
                        <img
                          src={partner.logoUrl}
                          alt={`${partner.name} Logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#B89758]">
                        {t(partner.role, lang)}
                      </p>
                      <h3 className="font-serif text-xl font-bold text-white">{partner.name}</h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {t(partner.description, lang)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {partner.websiteUrl && isValidExternalUrl(partner.websiteUrl) && (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-keep-light="true"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-semibold bg-white text-[#0B1F3F] rounded hover:bg-slate-100 transition-colors"
                      >
                        <span>{partner.websiteLabel || partner.websiteUrl}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {isValidExternalUrl(partner.url) && (
                      <a
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono bg-white/10 text-white border border-white/25 rounded hover:bg-white/20 transition-colors"
                      >
                        <span>{partner.handle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Licensing Inquiry */}
            <div className="lg:col-span-6 border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#B89758] font-semibold">
                  {lang === 'zh' ? '影像版权与合规授权咨询' : 'EDITORIAL LICENSING INQUIRY'}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                  {lang === 'zh' ? '严格遵守原赛事媒体协议' : 'Rights-Holder Compliant Image Inquiries'}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? 'PGPA 的新闻与体育影像严格秉持非营利报道原则，任何编辑转载、院校归档或非商业使用授权咨询均须经 PGPA 媒体关系专席审核，并严格遵守对应体育联盟、俱乐部及场馆的原始媒体协议条款。'
                    : 'PGPA photography operates strictly under a non-profit editorial mission. Any editorial, archival, or team-requested image inquiry must be cleared through PGPA Media Relations and remains strictly bound by original league, team, and venue media agreements.'}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/policies#copyright"
                  className="text-xs font-mono text-[#00B4D8] hover:text-[#0B1F3F]"
                >
                  {lang === 'zh' ? '阅读版权与授权政策 →' : 'Read Copyright Policy →'}
                </Link>
                <a
                  href={buildMailtoUrl({
                    to: INSTITUTIONAL_IDENTITY.primaryContactEmail,
                    subject: '[PGPA Licensing / Partnership Inquiry]',
                  })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0B1F3F] text-white text-xs font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  <span>{lang === 'zh' ? '发送授权咨询邮件' : 'Send Licensing Inquiry'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 07 / PRESS CONTACT */}
        <section
          id="press-contact"
          className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '06 · 官方媒体联络专席' : '06 · PRESS CONTACT'}
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3F]">
              {GOVERNANCE_OVERSIGHT.executiveLead.name} · {INSTITUTIONAL_IDENTITY.primaryContactEmail}
            </h2>
            <p className="text-sm text-[#475569]">
              {lang === 'zh'
                ? '如需浏览 PGPA 官方 Instagram、小红书及微信社群，请访问联络与渠道页。'
                : 'For PGPA official social media accounts and community channels, visit our Contact page.'}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#0B1F3F] text-sm font-semibold text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'zh' ? '前往联络与官方渠道' : 'Contact & Social Channels'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
