import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Camera,
  Mail,
} from 'lucide-react';
import { EXTERNAL_LINKS, t } from '../data/siteConfig';
import {
  ACADEMY_TRAINING_TRACKS,
  CORE_FOCUS_PILLARS,
  COVERAGE_ORGANIZATIONS,
  COVERAGE_TIERS,
  DEPARTMENTS_DATA,
  EQUIPMENT_SHOWCASE_ITEMS,
  FEATURED_MEDIA_FRAMES,
  GOVERNANCE_OVERSIGHT,
  HERO_IMAGES,
  INSTITUTIONAL_ACTIVITIES,
  INSTITUTIONAL_IDENTITY,
  NEWSROOM_DISPATCH_PREVIEWS,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';
import { getActiveHeroImages, getNextHeroIndex } from '../utils/institutional';

interface HomeViewProps {
  lang: Language;
}

export function HomeView({ lang }: HomeViewProps) {
  const activeHeroSlides = getActiveHeroImages(HERO_IMAGES);
  const [heroIndex, setHeroIndex] = useState(0);
  const currentSlide = activeHeroSlides[heroIndex] ?? activeHeroSlides[0];

  const handleStepHero = (delta: 1 | -1) => {
    setHeroIndex((prev) => getNextHeroIndex(prev, activeHeroSlides.length, delta));
  };

  const coreTiers = COVERAGE_TIERS.filter((tier) => !tier.isOccasional);
  const upcomingActivities = INSTITUTIONAL_ACTIVITIES.filter((a) => a.status === 'upcoming').slice(
    0,
    2
  );
  const completedActivities = INSTITUTIONAL_ACTIVITIES.filter((a) => a.status === 'completed').slice(
    0,
    2
  );

  const previewEquipment = [
    EQUIPMENT_SHOWCASE_ITEMS.find((i) => i.id === 'eq-a7r6'),
    EQUIPMENT_SHOWCASE_ITEMS.find((i) => i.id === 'eq-200-600'),
    EQUIPMENT_SHOWCASE_ITEMS.find((i) => i.id === 'eq-rs4pro'),
    EQUIPMENT_SHOWCASE_ITEMS.find((i) => i.id === 'eq-mavic3pro'),
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  const whoWeAreAttributes = [
    {
      code: '01',
      title: { en: 'Youth-Led Organization', zh: '青年主导机构' },
      desc: {
        en: 'Founded and operated by Vancouver youth journalists, photographers, and filmmakers.',
        zh: '由温哥华青年视觉新闻记者、摄影师与影视创作者主导运作。',
      },
    },
    {
      code: '02',
      title: { en: 'Independent Visual Media', zh: '独立视觉媒体' },
      desc: {
        en: 'Editorial independence with zero commercial influence or implied school endorsement.',
        zh: '坚持独立采编立场，独立于中学与商业赞助机构运作。',
      },
    },
    {
      code: '03',
      title: { en: 'Sports Journalism', zh: '体育新闻报道' },
      desc: {
        en: 'Sideline photojournalism and reporting spanning pro, university, and school athletics.',
        zh: '覆盖职业、高校与中学多层级体育赛事的边线摄影与深度报道。',
      },
    },
    {
      code: '04',
      title: { en: 'Editorial Photography', zh: '编辑与纪实摄影' },
      desc: {
        en: 'Zero generative-AI news ethics, authentic natural color, and verified RAW archives.',
        zh: '恪守零 AI 篡改新闻伦理、自然色彩还原与原始 RAW 档案留存。',
      },
    },
    {
      code: '05',
      title: { en: 'Filmmaking', zh: '影视与纪录短片' },
      desc: {
        en: 'Stabilized documentary visuals, event highlight reels, and observational sports film.',
        zh: '打造稳定运镜的体育纪录短片与大型青年赛事高光影像。',
      },
    },
    {
      code: '06',
      title: { en: 'Youth Development', zh: '青年培养与实践' },
      desc: {
        en: 'Workshops, accreditation literacy, and real field mentorship through PGPA Academy.',
        zh: '通过 PGPA Academy 工作坊、资质合规培训与一线带教培养新人。',
      },
    },
  ];

  const capabilityCategories = [
    { en: 'Photography Systems', zh: '全画幅摄影系统' },
    { en: 'Cinema & Hybrid Video', zh: '影视与双修摄制' },
    { en: 'Super-Telephoto Optics', zh: '超长焦与定焦光学' },
    { en: 'Stabilization & Aerial', zh: '三轴稳定与航拍' },
    { en: 'Field Audio & Lighting', zh: '同期收音与布光规划' },
    { en: 'Editorial Post Workflow', zh: '新闻选片与 4K 后期' },
  ];

  const pressHubItems = [
    {
      label: { en: 'Media Kit', zh: '机构媒体资料' },
      desc: { en: 'Official profile & press overview', zh: '协会简介与官方媒体档案' },
      to: '/press#media-kit',
    },
    {
      label: { en: 'Masthead', zh: '编辑与管理名录' },
      desc: { en: 'Confirmed leadership & roles', zh: '已确认负责人与组织结构' },
      to: '/press#masthead',
    },
    {
      label: { en: 'Editorial Standards', zh: '编辑与新闻伦理' },
      desc: { en: 'Authenticity & zero-AI rules', zh: '真实性原则与零 AI 规范' },
      to: '/policies#editorial-standards',
    },
    {
      label: { en: 'Media Relations', zh: '赛事媒体联络' },
      desc: { en: 'Accreditation & host requests', zh: '单场/赛季媒体资质与对接' },
      to: '/press#media-relations',
    },
    {
      label: { en: 'Partnerships & Licensing', zh: '合作与授权咨询' },
      desc: { en: 'Confirmed partners & rights', zh: '合作伙伴及合规图片授权' },
      to: '/press#partnerships',
    },
  ];

  return (
    <div className="bg-white">
      {/* =====================================================================
          SECTION 1 — HERO (Maintainable Multi-Image Architecture + Localized Scrims)
         ===================================================================== */}
      {currentSlide && (
        <section
          aria-label={lang === 'zh' ? '协会主页首屏' : 'Institutional Hero'}
          className="relative w-full min-h-[600px] h-[78vh] max-h-[840px] bg-[#07152D] overflow-hidden border-b border-[#0B1F3F]"
        >
          {/* Full-bleed authentic photograph preserving natural colors & highlights */}
          <img
            key={currentSlide.id}
            src={currentSlide.imageUrl}
            alt={t(currentSlide.alt, lang)}
            style={{ objectPosition: currentSlide.objectPosition }}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          />

          {/* Localized scrims ONLY behind bottom-left text & bottom caption strip — preserves photo clarity */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 68% 72% at 14% 88%, rgba(7,21,45,0.88) 0%, rgba(7,21,45,0.52) 48%, rgba(7,21,45,0.0) 82%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44 pointer-events-none bg-gradient-to-t from-[#07152D]/88 via-[#07152D]/36 to-transparent"
            aria-hidden="true"
          />

          {/* Foreground Content Layer */}
          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 flex flex-col justify-end">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              {/* Bottom-Left: Official Headline, Subtitle, Primary & Secondary CTAs */}
              <div className="lg:col-span-7 xl:col-span-7 text-white space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                  {lang === 'zh'
                    ? 'POINT GREY 青年摄影协会 · 加拿大温哥华'
                    : 'POINT GREY PHOTOGRAPHY ASSOCIATION · VANCOUVER, BC'}
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                  {t(INSTITUTIONAL_IDENTITY.slogan, lang)}
                </h1>

                <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-2xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                  {lang === 'zh'
                    ? 'Point Grey 青年摄影协会（PGPA）是一家立足温哥华的独立青年主导视觉媒体机构，专注体育新闻报道、纪实与编辑摄影、影视制作以及大型青年赛事与活动记录。'
                    : 'Point Grey Photography Association is an independent, youth-led visual media organization based in Vancouver, dedicated to sports journalism, editorial photography, filmmaking, and major youth events.'}
                </p>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/coverage"
                    data-keep-light="true"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded bg-white text-[#0B1F3F] text-sm font-semibold hover:bg-slate-100 transition-colors shadow-sm"
                  >
                    <span>{lang === 'zh' ? '探索报道范围' : 'Explore Our Coverage'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <a
                    href={EXTERNAL_LINKS.pgNewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#00B4D8] text-[#07152D] text-sm font-semibold hover:bg-[#38C9E8] transition-colors shadow-sm"
                  >
                    <span>{lang === 'zh' ? '访问视觉新闻室' : 'Visual Newsroom'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Secondary Institutional Links */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-mono uppercase tracking-wider text-slate-200">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 hover:text-white border-b border-transparent hover:border-[#00B4D8] pb-0.5 transition-colors"
                  >
                    <span>{lang === 'zh' ? '关于 PGPA' : 'About PGPA'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/press"
                    className="inline-flex items-center gap-1.5 hover:text-white border-b border-transparent hover:border-[#00B4D8] pb-0.5 transition-colors"
                  >
                    <span>{lang === 'zh' ? '媒体与公关' : 'Press & Media'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Bottom-Right: Authentic Photographer Credit, Event Metadata & Hero Image Switcher */}
              <div className="lg:col-span-5 xl:col-span-5 flex flex-col lg:items-end justify-end gap-2.5 text-white">
                <div className="w-full sm:max-w-sm lg:text-right bg-[#07152D]/72 backdrop-blur-sm border border-white/15 rounded px-3.5 py-2.5 space-y-1">
                  <div className="flex items-center lg:justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                    <span>{t(currentSlide.categoryLabel, lang)}</span>
                    <span className="text-white/40">·</span>
                    <span>{currentSlide.date}</span>
                  </div>

                  <p className="font-serif text-sm font-semibold text-white leading-snug">
                    {t(currentSlide.event, lang)}
                  </p>

                  <p className="font-mono text-[10.5px] text-slate-200">
                    {lang === 'zh' ? '摄影：' : 'Photo: '}
                    <span className="text-white font-medium">{currentSlide.credit}</span>
                    <span className="mx-1.5 text-white/40">|</span>
                    <span>{t(currentSlide.venue, lang)}</span>
                  </p>

                  <div className="pt-0.5 flex flex-wrap items-center lg:justify-end gap-x-3.5 gap-y-1 text-[10.5px] font-mono">
                    {currentSlide.storyPath && (
                      <Link
                        to={currentSlide.storyPath}
                        className="text-[#7DD3FC] hover:text-white transition-colors"
                      >
                        {lang === 'zh' ? '查看拍摄说明 →' : 'Frame Details →'}
                      </Link>
                    )}
                    {currentSlide.newsroomUrl && (
                      <a
                        href={currentSlide.newsroomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
                      >
                        <span>{lang === 'zh' ? '前往视觉新闻室' : 'Visual Newsroom'}</span>
                        <ExternalLink className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Hero Multi-Image Controls */}
                {activeHeroSlides.length > 1 && (
                  <div
                    className="flex items-center gap-2 font-mono text-[11px] text-slate-200"
                    data-testid="hero-slide-controls"
                  >
                    <button
                      type="button"
                      onClick={() => handleStepHero(-1)}
                      aria-label={lang === 'zh' ? '上一张首屏照片' : 'Previous hero photograph'}
                      className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#07152D]/70 border border-white/20 text-white hover:border-[#00B4D8] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1.5 px-2">
                      {activeHeroSlides.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setHeroIndex(idx)}
                          aria-label={`${lang === 'zh' ? '切换首屏照片' : 'Select hero photograph'} ${idx + 1}`}
                          aria-pressed={idx === heroIndex}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === heroIndex
                              ? 'w-7 bg-[#00B4D8]'
                              : 'w-2 bg-white/45 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStepHero(1)}
                      aria-label={lang === 'zh' ? '下一张首屏照片' : 'Next hero photograph'}
                      className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#07152D]/70 border border-white/20 text-white hover:border-[#00B4D8] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <span className="ml-1 text-white/85 tabular-nums">
                      0{heroIndex + 1} / 0{activeHeroSlides.length}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 2 — WHO WE ARE
         ===================================================================== */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '01 · 我们是谁' : '01 · WHO WE ARE'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight leading-tight">
                {lang === 'zh'
                  ? '立足温哥华的独立青年视觉新闻媒体机构'
                  : 'An Independent, Youth-Led Visual Media Institution in Vancouver'}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph1, lang)}{' '}
                {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph3, lang)}
              </p>

              <div className="pt-2 border-t border-[#E2E8F0] space-y-2 text-xs text-[#64748B] leading-relaxed">
                <p>{t(INSTITUTIONAL_IDENTITY.statusDisclosure, lang)}</p>
                <p>{t(INSTITUTIONAL_IDENTITY.schoolIndependenceDisclosure, lang)}</p>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
                >
                  <span>{lang === 'zh' ? '深入了解关于 PGPA 与治理架构' : 'About PGPA & Governance'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E2E8F0]">
              {whoWeAreAttributes.map((item) => (
                <div
                  key={item.code}
                  className="p-6 border-r border-b border-[#E2E8F0] bg-white space-y-2"
                >
                  <span className="font-mono text-[11px] text-[#00B4D8] font-semibold">
                    {item.code}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                    {t(item.title, lang)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t(item.desc, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — OUR CORE FOCUS (Coverage Verticals × Production Media)
         ===================================================================== */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '02 · 核心业务方向' : '02 · OUR CORE FOCUS'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight">
              {lang === 'zh'
                ? '两大核心报道方向与两大专业制作媒介'
                : 'Two Editorial Coverage Verticals Powered by Two Production Media'}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? 'PGPA 将全部核心资源聚焦于大温哥华的体育新闻报道与大型青年赛事活动，以专业平面摄影与纪实影视制作双轨交付。'
                : 'PGPA concentrates its institutional reporting on Sports Journalism and Major Youth Events, executed across high-standard editorial photography and documentary filmmaking.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Editorial Verticals */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#475569] font-semibold pb-2 border-b border-[#E2E8F0]">
                {lang === 'zh' ? '核心报道方向 · EDITORIAL COVERAGE' : 'PRIMARY COVERAGE VERTICALS'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CORE_FOCUS_PILLARS.coverageVerticals.map((vertical) => (
                  <div
                    key={vertical.id}
                    className="bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <span className="font-mono text-xs font-semibold text-[#00B4D8]">
                        {vertical.number}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                        {t(vertical.title, lang)}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {t(vertical.lead, lang)}
                      </p>
                    </div>
                    <ul className="pt-4 border-t border-[#E2E8F0] space-y-2 text-xs text-[#475569]">
                      {vertical.disciplines.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#00B4D8] font-mono mt-0.5">—</span>
                          <span>{t(d, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Production Media */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#475569] font-semibold pb-2 border-b border-[#E2E8F0]">
                {lang === 'zh' ? '核心制作媒介 · PRODUCTION MEDIA' : 'PRIMARY PRODUCTION MEDIA'}
              </p>
              <div className="space-y-6">
                {CORE_FOCUS_PILLARS.productionMedia.map((media) => (
                  <div
                    key={media.id}
                    className="bg-white border border-[#E2E8F0] p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#B89758]">
                        {lang === 'zh' ? `媒介 ${media.number}` : `MEDIUM ${media.number}`}
                      </span>
                      {media.id === 'photography' ? (
                        <Camera className="w-4 h-4 text-[#0B1F3F]" aria-hidden="true" />
                      ) : (
                        <Film className="w-4 h-4 text-[#0B1F3F]" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                      {t(media.title, lang)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {t(media.lead, lang)}
                    </p>
                    <ul className="pt-3 border-t border-[#E2E8F0] space-y-1.5 text-xs text-[#475569]">
                      {media.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#00B4D8] font-mono">·</span>
                          <span>{t(h, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs text-[#64748B] border-l-2 border-[#CBD5E1] pl-3.5 leading-relaxed">
            {t(CORE_FOCUS_PILLARS.occasionalNote, lang)}
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — OUR COVERAGE
         ===================================================================== */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '03 · 报道范围' : '03 · OUR COVERAGE'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight">
                {lang === 'zh'
                  ? '大温哥华体育与青年赛事报道体系'
                  : 'Planned & Active Coverage Across Metro Vancouver'}
              </h2>
            </div>

            <Link
              to="/coverage"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#0B1F3F] text-sm font-semibold text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white transition-colors self-start md:self-auto"
            >
              <span>{lang === 'zh' ? '查看全部报道范围' : 'Explore All Coverage'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {coreTiers.map((tier) => {
              const orgs = COVERAGE_ORGANIZATIONS.filter((o) => o.tier === tier.id);
              return (
                <div
                  key={tier.id}
                  className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <span className="font-mono text-[11px] text-[#00B4D8] font-semibold">
                      {tier.index}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                      {t(tier.label, lang)}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {t(tier.description, lang)}
                    </p>
                  </div>
                  <div className="lg:col-span-8 flex flex-wrap gap-x-6 gap-y-2.5 items-center pt-1">
                    {orgs.map((org) => (
                      <div key={org.id} className="inline-flex items-baseline gap-1.5">
                        <span className="text-sm font-medium text-[#0B1F3F]">
                          {t(org.name, lang)}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-[#64748B]">
                          ({org.leagueOrCategory.en.split('/')[0].trim()})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#64748B]">
            {lang === 'zh'
              ? '透明声明：上述联赛、俱乐部与青年活动列表反映 PGPA 的编辑报道范围与计划报道对象，不代表官方合作伙伴关系或已自动获得所有赛事媒体资质。'
              : 'Transparency Notice: Organizations listed above represent PGPA’s editorial coverage scope and planned targets, and do not imply official partnerships or automatic league accreditation.'}
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — FROM THE VISUAL NEWSROOM (External Dispatch Previews)
         ===================================================================== */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '04 · 来自视觉新闻室' : '04 · FROM THE VISUAL NEWSROOM'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight">
                {lang === 'zh' ? '精选视觉新闻室报道预览' : 'Selected Dispatches from PGPA Visual Newsroom'}
              </h2>
              <p className="text-sm text-[#475569]">
                {lang === 'zh'
                  ? '完整新闻文章、比赛图集与人物采访均独立发布于 PGPA Visual Newsroom，点击以下预览将跳转至新闻平台阅读全文。'
                  : 'Full match reports, complete photo galleries, and interviews publish on our standalone PGPA Visual Newsroom platform.'}
              </p>
            </div>

            <a
              href={EXTERNAL_LINKS.pgNewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors self-start md:self-auto"
            >
              <span>{lang === 'zh' ? '前往 Visual Newsroom' : 'Visit Visual Newsroom'}</span>
              <ExternalLink className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {NEWSROOM_DISPATCH_PREVIEWS.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-[#E2E8F0] flex flex-col justify-between overflow-hidden hover:border-[#0B1F3F] transition-colors"
              >
                <div>
                  <a
                    href={item.newsroomUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden bg-[#07152D]"
                  >
                    <img
                      src={item.imageUrl}
                      alt={t(item.headline, lang)}
                      loading="lazy"
                      className="w-full h-56 object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </a>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      <span className="text-[#00B4D8] font-semibold">
                        {t(item.category, lang)}
                      </span>
                      <span>{item.date}</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#0B1F3F] leading-snug group-hover:text-[#00B4D8] transition-colors">
                      <a
                        href={item.newsroomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t(item.headline, lang)}
                      </a>
                    </h3>

                    <p className="text-xs text-[#475569] leading-relaxed">
                      {t(item.summary, lang)}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {lang === 'zh' ? '摄影：' : 'Credit: '}
                    {item.credit}
                  </span>
                  <a
                    href={item.newsroomUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
                  >
                    <span>{lang === 'zh' ? '阅读全文' : 'Read on Newsroom'}</span>
                    <ExternalLink className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 — FEATURED PHOTOGRAPHY & FILMS (Preserving Natural Ratios)
         ===================================================================== */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '05 · 精选摄影与影视' : '05 · FEATURED PHOTOGRAPHY & FILMS'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight">
                {lang === 'zh' ? '原画幅视觉策展精选' : 'Selected Frames in Natural Proportions'}
              </h2>
            </div>

            <a
              href={EXTERNAL_LINKS.pgNewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
            >
              <span>{lang === 'zh' ? '在 Visual Newsroom 浏览完整图集' : 'Full Galleries on Visual Newsroom'}</span>
              <ExternalLink className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
            </a>
          </div>

          {/* Asymmetric editorial showcase preserving original natural photo aspect ratios */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-8">
              {FEATURED_MEDIA_FRAMES.slice(0, 2).map((frame) => (
                <figure key={frame.id} className="space-y-3">
                  <div className="overflow-hidden border border-[#E2E8F0] bg-[#07152D]">
                    {frame.storyPath ? (
                      <Link to={frame.storyPath} className="block">
                        <img
                          src={frame.imageUrl}
                          alt={t(frame.title, lang)}
                          loading="lazy"
                          className="w-full h-auto block hover:opacity-95 transition-opacity"
                        />
                      </Link>
                    ) : (
                      <img
                        src={frame.imageUrl}
                        alt={t(frame.title, lang)}
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    )}
                  </div>
                  <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                    <div>
                      <span className="font-serif font-bold text-sm text-[#0B1F3F]">
                        {t(frame.title, lang)}
                      </span>
                      <span className="mx-2 text-[#CBD5E1]">·</span>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        {t(frame.venue, lang)}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#64748B] shrink-0">
                      {frame.credit} · {frame.date}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-8">
              {FEATURED_MEDIA_FRAMES.slice(2).map((frame) => (
                <figure key={frame.id} className="space-y-3">
                  <div className="overflow-hidden border border-[#E2E8F0] bg-[#07152D]">
                    <img
                      src={frame.imageUrl}
                      alt={t(frame.title, lang)}
                      loading="lazy"
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption className="space-y-1 text-xs">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#00B4D8]">
                      <span>{t(frame.category, lang)}</span>
                      <span className="text-[#64748B]">{frame.date}</span>
                    </div>
                    <p className="font-serif font-bold text-sm text-[#0B1F3F]">
                      {t(frame.title, lang)}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B]">
                      {frame.credit} · {t(frame.venue, lang)}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7 — LEADERSHIP & TEAM
         ===================================================================== */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '06 · 领导架构与团队' : '06 · LEADERSHIP & TEAM'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight">
                {lang === 'zh' ? '透明的治理架构与核心管理' : 'Transparent Governance & Verified Leadership'}
              </h2>
            </div>

            <Link
              to="/about#leadership"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
            >
              <span>{lang === 'zh' ? '查看完整组织架构' : 'Meet Our Team & Structure'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Confirmed Executive Leadership Card */}
            <div className="lg:col-span-5 bg-white border border-[#E2E8F0] p-7 space-y-4">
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

              <p className="text-sm text-[#475569] leading-relaxed">
                {t(GOVERNANCE_OVERSIGHT.executiveLead.bio, lang)}
              </p>

              <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5 text-xs">
                <p className="font-medium text-[#0B1F3F]">
                  {t(GOVERNANCE_OVERSIGHT.executiveLead.directDepartments, lang)}
                </p>
                <a
                  href={`mailto:${GOVERNANCE_OVERSIGHT.executiveLead.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[#475569] hover:text-[#0B1F3F]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  <span>{GOVERNANCE_OVERSIGHT.executiveLead.email}</span>
                </a>
              </div>
            </div>

            {/* Governance Oversight & Departmental Status */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B89758] font-semibold">
                  {t(GOVERNANCE_OVERSIGHT.boardTitle, lang)} ·{' '}
                  {lang === 'zh' ? '筹建中' : 'In Formation'}
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {t(GOVERNANCE_OVERSIGHT.boardMandate, lang)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E2E8F0]">
                {DEPARTMENTS_DATA.map((dept) => (
                  <div
                    key={dept.id}
                    className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1"
                  >
                    <p className="font-serif text-sm font-bold text-[#0B1F3F]">
                      {t(dept.name, lang)}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B]">
                      {dept.leadName
                        ? `${dept.leadName} · ${lang === 'zh' ? '直接分管' : 'Direct Oversight'}`
                        : t(dept.leadTitle, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8 — EQUIPMENT & PRODUCTION (Sony Alpha / Cinema Line Inspired)
         ===================================================================== */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '07 · 设备与影视制作能力' : '07 · EQUIPMENT & PRODUCTION'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {lang === 'zh'
                  ? '专业影像系统与制作能力体系'
                  : 'Field-Proven Imaging & Production Systems'}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {lang === 'zh'
                  ? '基于 Sony Alpha 全画幅机身、G 大师超长焦光学与 DJI 影视稳定系统，支撑大温体育赛场与大型青年活动的多机位平面及纪录短片交付。'
                  : 'Built around Sony Alpha full-frame imaging, super-telephoto sports optics, and DJI cinema stabilization to deliver reliable multi-angle coverage.'}
              </p>
            </div>

            <Link
              to="/equipment"
              data-keep-light="true"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white text-[#0B1F3F] text-sm font-semibold hover:bg-slate-100 transition-colors self-start md:self-auto"
            >
              <span>{lang === 'zh' ? '探索全部设备与能力' : 'Explore Our Equipment'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 6 Capability Pillars Strip */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {capabilityCategories.map((cap, idx) => (
              <div
                key={idx}
                className="px-4 py-3 border border-white/15 bg-white/[0.03] text-xs font-mono text-slate-200"
              >
                <span className="text-[#00B4D8] block text-[10px] mb-1">0{idx + 1}</span>
                <span>{t(cap, lang)}</span>
              </div>
            ))}
          </div>

          {/* 4 Featured Equipment Systems on Clean White Studio Trays */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewEquipment.map((item) => (
              <Link
                key={item.id}
                to="/equipment"
                className="group border border-white/15 bg-[#0B1F3F]/75 hover:border-[#00B4D8] transition-colors flex flex-col"
              >
                <div
                  data-keep-light="true"
                  className="bg-white h-44 p-5 flex items-center justify-center overflow-hidden"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={t(item.name, lang)}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#7DD3FC]">
                    {item.brand} · {item.code}
                  </p>
                  <h3 className="font-serif text-base font-bold text-white leading-snug">
                    {t(item.name, lang)}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {t(item.primaryUse, lang)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9 — ACTIVITIES & ACADEMY
         ===================================================================== */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Activities Summary */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                  {lang === 'zh' ? '08 · 协会活动与实践' : '08 · ACTIVITIES'}
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                  {lang === 'zh' ? '工作坊、成员外拍与赛事实践' : 'Workshops, Outings & Field Assignments'}
                </h2>
              </div>

              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                  {lang === 'zh' ? '近期计划活动 · UPCOMING' : 'UPCOMING ACTIVITIES'}
                </p>
                <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                  {upcomingActivities.map((act) => (
                    <div key={act.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div className="space-y-1">
                        <h3 className="font-serif text-base font-bold text-[#0B1F3F]">
                          {t(act.title, lang)}
                        </h3>
                        <p className="text-xs text-[#475569]">{t(act.location, lang)}</p>
                      </div>
                      <span className="font-mono text-[11px] text-[#00B4D8] shrink-0">
                        {act.date}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] pt-2">
                  {lang === 'zh' ? '已完成实践记录 · COMPLETED' : 'COMPLETED RECORD'}
                </p>
                <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                  {completedActivities.map((act) => (
                    <div key={act.id} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#0B1F3F]">
                        {t(act.title, lang)}
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B] shrink-0">
                        {act.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  to="/activities"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
                >
                  <span>{lang === 'zh' ? '浏览全部协会活动' : 'Explore Activities'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* PGPA Academy Summary */}
            <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B89758] font-semibold">
                  PGPA ACADEMY
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F]">
                  {lang === 'zh'
                    ? '新一代青年视觉记者培养体系'
                    : 'Youth Journalism & Filmmaking Training'}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? '面向大温哥华青年创作者，系统覆盖摄影基础、体育摄影、新闻摄影、影视制作、后期编辑、媒体资质合规、职业素养与导师带教八大方向。'
                    : 'Structured youth development spanning eight practical tracks from camera fundamentals and sports photojournalism to accreditation literacy and mentorship.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#E2E8F0]">
                {ACADEMY_TRAINING_TRACKS.map((track) => (
                  <div key={track.id} className="text-xs text-[#0B1F3F] flex items-baseline gap-2">
                    <span className="font-mono text-[10px] text-[#00B4D8]">{track.code}</span>
                    <span className="font-medium">{t(track.title, lang)}</span>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/academy"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <span>{lang === 'zh' ? '进入 PGPA Academy' : 'PGPA Academy'}</span>
                  <ArrowRight className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — PRESS & MEDIA
         ===================================================================== */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '09 · 媒体与公关中心' : '09 · PRESS & MEDIA'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] tracking-tight">
                {lang === 'zh'
                  ? '面向体育组织、赛事主办方与媒体合作伙伴'
                  : 'For Sports Organizations, Event Organizers & Media Partners'}
              </h2>
            </div>

            <a
              href={`mailto:${INSTITUTIONAL_IDENTITY.primaryContactEmail}`}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
              <span>{INSTITUTIONAL_IDENTITY.primaryContactEmail}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E2E8F0]">
            {pressHubItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group p-5 bg-white border-r border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <h3 className="font-serif text-base font-bold text-[#0B1F3F] group-hover:text-[#00B4D8] transition-colors">
                    {t(item.label, lang)}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {t(item.desc, lang)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#0B1F3F] font-medium">
                  <span>{lang === 'zh' ? '查看详情' : 'Open'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 — JOIN PGPA
         ===================================================================== */}
      <section className="bg-[#0B1F3F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC] font-semibold">
                {lang === 'zh' ? '10 · 加入 PGPA' : '10 · JOIN PGPA'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {lang === 'zh'
                  ? '与新一代青年视觉新闻创作者同行'
                  : 'Build Real Visual Journalism Experience in Vancouver'}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {lang === 'zh'
                  ? '我们欢迎温哥华热爱体育摄影、新闻采写、影视制作、平面设计、社交媒体运营与网站开发的青年加入。所有岗位均注重真实实践、职业规范与安全合规培养。'
                  : 'We welcome dedicated youth photographers, journalists, filmmakers, designers, developers, and media coordinators across Metro Vancouver to contribute, learn, and grow within an ethical newsroom environment.'}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/join"
                data-keep-light="true"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-white text-[#0B1F3F] text-sm font-semibold hover:bg-slate-100 transition-colors"
              >
                <span>{lang === 'zh' ? '申请加入 PGPA' : 'Join PGPA'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/policies#safeguarding"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded border border-white/25 text-white text-sm font-medium hover:border-[#00B4D8] transition-colors"
              >
                <span>{lang === 'zh' ? '未成年人保护政策' : 'Youth Safeguarding'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
