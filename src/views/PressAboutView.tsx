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
  PUBLIC_CONTACT_CONFIG,
  SHOW_PREVIEW_DEMOS,
  t,
} from '../data/siteConfig';
import {
  ADDITIONAL_VERIFIED_NEWSROOM_STORIES,
  GOVERNANCE_OVERSIGHT,
  INSTITUTIONAL_IDENTITY,
  INSTITUTIONAL_POLICIES,
  NEWSROOM_DISPATCH_PREVIEWS,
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
  const visiblePartners = filterVisibleItems(MEDIA_PARTNERS, SHOW_PREVIEW_DEMOS);
  const editorialPolicy = INSTITUTIONAL_POLICIES.find((p) => p.id === 'editorial-standards');

  const pressSampleStories = [
    {
      id: ADDITIONAL_VERIFIED_NEWSROOM_STORIES.vancouverRiseSemifinal.id,
      kicker: ADDITIONAL_VERIFIED_NEWSROOM_STORIES.vancouverRiseSemifinal.category,
      title: ADDITIONAL_VERIFIED_NEWSROOM_STORIES.vancouverRiseSemifinal.headline,
      credit: ADDITIONAL_VERIFIED_NEWSROOM_STORIES.vancouverRiseSemifinal.credit,
      date: ADDITIONAL_VERIFIED_NEWSROOM_STORIES.vancouverRiseSemifinal.date,
      url: ADDITIONAL_VERIFIED_NEWSROOM_STORIES.vancouverRiseSemifinal.newsroomUrl,
    },
    {
      id: NEWSROOM_DISPATCH_PREVIEWS[0].id,
      kicker: NEWSROOM_DISPATCH_PREVIEWS[0].competitionLabel,
      title: NEWSROOM_DISPATCH_PREVIEWS[0].headline,
      credit: NEWSROOM_DISPATCH_PREVIEWS[0].credit,
      date: NEWSROOM_DISPATCH_PREVIEWS[0].date,
      url: NEWSROOM_DISPATCH_PREVIEWS[0].newsroomUrl,
    },
    {
      id: NEWSROOM_DISPATCH_PREVIEWS[1].id,
      kicker: NEWSROOM_DISPATCH_PREVIEWS[1].competitionLabel,
      title: NEWSROOM_DISPATCH_PREVIEWS[1].headline,
      credit: NEWSROOM_DISPATCH_PREVIEWS[1].credit,
      date: NEWSROOM_DISPATCH_PREVIEWS[1].date,
      url: NEWSROOM_DISPATCH_PREVIEWS[1].newsroomUrl,
    },
  ];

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
      await navigator.clipboard.writeText(PUBLIC_CONTACT_CONFIG.primaryEmail);
    } catch {
      // Fallback handled by toast
    }
    setCopiedEmail(true);
    onCopySuccess(
      lang === 'en'
        ? `Copied ${PUBLIC_CONTACT_CONFIG.primaryEmail}`
        : `已复制 ${PUBLIC_CONTACT_CONFIG.primaryEmail}`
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
    { id: 'media-kit', label: { en: 'Web Media Kit', zh: '网页版媒体资料' } },
    { id: 'editorial-standards', label: { en: 'Editorial Standards', zh: '编辑标准' } },
    { id: 'media-relations', label: { en: 'Media Relations', zh: '媒体关系与资质' } },
    { id: 'partnerships', label: { en: 'Partners & Licensing', zh: '合作与授权' } },
    { id: 'press-contact', label: { en: 'Press Contact', zh: '媒体联络' } },
  ];

  return (
    <div className="bg-white">
      {/* Header Band + First-Screen Verification Strip + 3 Sample Stories */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
              {lang === 'zh'
                ? 'PGPA 媒体与公关中心 · 面向球队、联赛与赛事主办方'
                : 'PGPA PRESS & MEDIA · FOR TEAMS, LEAGUES & EVENT ORGANIZERS'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
              {lang === 'zh' ? '媒体与公关中心' : 'Press & Media'}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {lang === 'zh'
                ? '一屏直达 PGPA 采访委派核验人、公开联络邮箱、已发表报道样本及网页版机构媒体资料。'
                : 'Verify a PGPA photographer assignment, review published sample stories, and access our Web Media Kit and editorial policies.'}
            </p>
          </div>

          {/* First-Screen Primary Verification Box */}
          <div
            data-testid="press-action-strip"
            className="bg-white/[0.06] border border-white/15 p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B89758] font-semibold">
                  {lang === 'zh'
                    ? '采访委派核验与媒体联络负责人'
                    : 'ASSIGNMENT VERIFICATION & PRESS DESK'}
                </p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-xl font-bold text-white">
                    {PUBLIC_CONTACT_CONFIG.primaryLeadName}
                  </span>
                  <span className="font-mono text-xs text-[#7DD3FC]">
                    {t(PUBLIC_CONTACT_CONFIG.primaryLeadRole, lang)}
                  </span>
                </div>
                <p className="font-mono text-xs text-slate-100">
                  {PUBLIC_CONTACT_CONFIG.primaryEmail}
                </p>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                  {lang === 'zh'
                    ? '核验方法：请致函上方邮箱并注明摄影师/记者姓名、赛事名称与日期，总编辑将直接确认该次采访委派是否由 PGPA 发出。'
                    : 'How to verify: Email the address above with the photographer’s name, fixture/event, and date to confirm whether an assignment was issued by PGPA.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildMailtoUrl({
                    to: PUBLIC_CONTACT_CONFIG.primaryEmail,
                    subject:
                      lang === 'zh'
                        ? '[PGPA 委派核验 / 媒体联络]'
                        : '[PGPA Assignment Verification / Press Inquiry]',
                  })}
                  data-keep-light="true"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-white text-[#0B1F3F] text-xs font-semibold hover:bg-slate-100 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
                  <span>{lang === 'zh' ? '发送核验 / 联络邮件' : 'Email Press Desk'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPressEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-white/25 text-xs font-mono text-white hover:border-[#7DD3FC] transition-colors cursor-pointer"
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

            {/* First-Screen 3 Live Published Sample Stories */}
            <div className="pt-4 border-t border-white/15 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DD3FC] font-semibold">
                  {lang === 'zh'
                    ? '已刊发报道样本（直连 PGPA Visual Newsroom）'
                    : 'PUBLISHED SAMPLE STORIES (LIVE ON PGPA VISUAL NEWSROOM)'}
                </p>
                <a
                  href={EXTERNAL_LINKS.selectedCoverageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-200 hover:text-white transition-colors"
                >
                  <span>{lang === 'zh' ? '精选报道总览' : 'All Selected Coverage'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {pressSampleStories.map((story) => (
                  <a
                    key={story.id}
                    href={story.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3.5 rounded bg-white/[0.05] border border-white/15 hover:border-[#7DD3FC] transition-colors flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-300">
                        <span className="text-[#7DD3FC]">{t(story.kicker, lang)}</span>
                        <span>{story.date}</span>
                      </div>
                      <p className="font-serif text-sm font-semibold text-white group-hover:text-[#7DD3FC] leading-snug transition-colors">
                        {t(story.title, lang)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                      <span>{story.credit}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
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
                  ? 'PGPA 采用双站分离架构：完整赛事报道、新闻文章与比赛图集均独立发布于 PGPA Visual Newsroom，便于联赛公关团队与读者直接查阅。'
                  : 'Under PGPA’s dual-website architecture, full match reports, editorial articles, and photo galleries publish on our dedicated PGPA Visual Newsroom.'}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-slate-300 pt-1">
                {hasNewsroom && <span>{EXTERNAL_LINKS.pgNewsUrl}</span>}
                <a
                  href={ADDITIONAL_VERIFIED_NEWSROOM_STORIES.bcLionsGallery.newsroomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#7DD3FC] hover:text-white"
                >
                  <span>{lang === 'zh' ? 'BC Lions 图集' : 'BC Lions Gallery'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-3 lg:items-end">
              {hasNewsroom && (
                <a
                  href={EXTERNAL_LINKS.selectedCoverageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="newsroom-direct-link"
                  data-keep-light="true"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#0B1F3F] rounded hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'zh' ? '浏览精选报道' : 'Open Selected Coverage'}</span>
                  <ExternalLink className="w-4 h-4 text-[#0B4F8C]" aria-hidden="true" />
                </a>
              )}
              <Link
                to="/coverage"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-mono text-slate-200 border border-white/25 rounded hover:border-white hover:text-white transition-colors whitespace-nowrap"
              >
                <span>{lang === 'zh' ? '查看已刊报道与报道方向' : 'View Published & Planned Coverage'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 02 / VERIFIED MASTHEAD */}
        <section id="masthead" className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh' ? '01 · 编辑与管理名录' : '01 · VERIFIED MASTHEAD'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '已确认核心负责人' : 'Confirmed Executive Leadership'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '为便于赛事主办方核验出勤记者与官方信函，本名录严格仅列出已确认的负责人信息。'
                : 'To give communications directors reliable verification, this masthead publishes only confirmed executive leadership.'}
            </p>
          </div>

          <div className="max-w-3xl">
            <article className="border border-[#0B1F3F] p-6 sm:p-7 bg-white space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-[#0B1F3F] text-white font-serif font-bold text-lg flex items-center justify-center shrink-0">
                  {GOVERNANCE_OVERSIGHT.executiveLead.initials}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                    {GOVERNANCE_OVERSIGHT.executiveLead.name}
                  </h3>
                  <p className="font-mono text-xs text-[#0B4F8C] font-medium">
                    {t(GOVERNANCE_OVERSIGHT.executiveLead.titles, lang)}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#0B1F3F] bg-[#F8FAFC] border border-[#CBD5E1] px-2.5 py-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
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

              <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
                <a
                  href={`mailto:${PUBLIC_CONTACT_CONFIG.primaryEmail}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#0B1F3F] hover:text-[#0B4F8C]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
                  <span>{PUBLIC_CONTACT_CONFIG.primaryEmail}</span>
                </a>
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  {t(PUBLIC_CONTACT_CONFIG.organizationEmailStatusNote, lang)}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* 03 / WEB MEDIA KIT (Direct web presentation; no "pending PDF upload" placeholder) */}
        <section id="media-kit" className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh' ? '02 · 网页版媒体资料（WEB MEDIA KIT）' : '02 · WEB MEDIA KIT'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '官方身份档案与快速核验资料' : 'Official Organization Fact Sheet & Web Media Kit'}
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
                  label: { en: 'Published Platform', zh: '新闻发布平台' },
                  value: 'PGPA Visual Newsroom — pgpavisualnewsroom.netlify.app',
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
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#0B4F8C] font-semibold uppercase tracking-wider">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'zh' ? '媒体包与委派函服务' : 'PRESS MATERIALS & ASSIGNMENT LETTERS'}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                  {lang === 'zh'
                    ? '在线查阅标准档案，或邮件索取定制介绍信'
                    : 'Use This Web Media Kit or Request Tailored Materials'}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? '本页已完整列出 PGPA 的机构定位、已刊代表作直链、负责人核验信息与采编准则，可直接用于媒体资质审核；如赛事主办方需要单场委派函、高分辨率协会徽标或定制资料，欢迎随时通过邮件索取。'
                    : 'Everything required for press verification—organization identity, published sample stories, assignment verifier, and editorial charter—is published directly on this page. Email us anytime for a match-specific assignment letter, high-resolution emblem, or tailored press package.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={buildMailtoUrl({
                    to: PUBLIC_CONTACT_CONFIG.primaryEmail,
                    subject:
                      lang === 'zh'
                        ? '[PGPA 媒体资料 / 委派函索取]'
                        : '[PGPA Press Materials / Assignment Letter Request]',
                  })}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-xs font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                  <span>{lang === 'zh' ? '邮件索取定制资料 / 委派函' : 'Request Materials via Email'}</span>
                </a>
                <a
                  href={EXTERNAL_LINKS.selectedCoverageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-[#CBD5E1] bg-white text-[#0B1F3F] text-xs font-mono font-semibold hover:border-[#0B1F3F] transition-colors"
                >
                  <span>{lang === 'zh' ? '查看已刊精选报道' : 'View Selected Coverage'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
                </a>
              </div>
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
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
                {lang === 'zh' ? '03 · 编辑与采编标准（工作草案框架）' : '03 · EDITORIAL STANDARDS (DRAFT FRAMEWORK)'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '新闻独立性、零 AI 篡改与透明署名' : 'Editorial Ethics & Photojournalism Charter'}
              </h2>
            </div>

            <Link
              to="/policies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3F] hover:text-[#0B4F8C]"
            >
              <span>{lang === 'zh' ? '阅读全部 8 项制度草案' : 'Read All 8 Policy Drafts'}</span>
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
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh' ? '04 · 媒体关系与赛事资质' : '04 · MEDIA RELATIONS & ACCREDITATION'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '赛事媒体证申请与任务核验机制' : 'Accreditation Verification & Host Venue Compliance'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-2">
              <p className="font-mono text-[11px] text-[#0B4F8C] font-semibold">STEP 01</p>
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
              <p className="font-mono text-[11px] text-[#0B4F8C] font-semibold">STEP 02</p>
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
              <p className="font-mono text-[11px] text-[#0B4F8C] font-semibold">STEP 03</p>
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

        {/* 06 / MEDIA PARTNER & LICENSING INQUIRY */}
        <section
          id="partnerships"
          className="scroll-mt-32 pt-12 border-t border-[#E2E8F0] space-y-8"
        >
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh' ? '05 · 媒体协作与图片授权咨询' : '05 · MEDIA PARTNER & LICENSING'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '媒体合作方与合规授权说明' : 'Media Partner & Licensing Guidelines'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                {lang === 'zh' ? '媒体合作方' : 'MEDIA PARTNER'}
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
                  className="text-xs font-mono text-[#0B4F8C] hover:text-[#0B1F3F]"
                >
                  {lang === 'zh' ? '阅读版权与授权政策 →' : 'Read Copyright Policy →'}
                </Link>
                <a
                  href={buildMailtoUrl({
                    to: PUBLIC_CONTACT_CONFIG.primaryEmail,
                    subject: '[PGPA Licensing / Partnership Inquiry]',
                  })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0B1F3F] text-white text-xs font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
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
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh' ? '06 · 官方媒体联络专席' : '06 · PRESS CONTACT'}
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3F]">
              {PUBLIC_CONTACT_CONFIG.primaryLeadName} · {PUBLIC_CONTACT_CONFIG.primaryEmail}
            </h2>
            <p className="text-sm text-[#475569]">
              {lang === 'zh'
                ? '如需反馈事实勘误、查看官方社交渠道或了解成员群加入说明，请访问联络与渠道页。'
                : 'For factual corrections, official social media accounts, or member community details, visit our Contact page.'}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#0B1F3F] text-sm font-semibold text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'zh' ? '前往联络与官方渠道' : 'Contact & Official Channels'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
