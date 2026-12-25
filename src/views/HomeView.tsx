import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, ShieldCheck, Users } from 'lucide-react';
import { EXTERNAL_LINKS, t } from '../data/siteConfig';
import {
  HERO_IMAGES,
  INSTITUTIONAL_IDENTITY,
  NEWSROOM_DISPATCH_PREVIEWS,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';

interface HomeViewProps {
  lang: Language;
}

export function HomeView({ lang }: HomeViewProps) {
  const leadHero = HERO_IMAGES[0];

  return (
    <div className="bg-white">
      {/* =====================================================================
          SECTION 1 — EDITORIAL SPLIT HERO (Single authorized frame, no carousel)
          Desktop: Left copy on crisp slate paper · Right full-bleed photograph
          Mobile: Photograph first with caption below · Copy & CTAs underneath
         ===================================================================== */}
      <section
        aria-label={lang === 'zh' ? '协会主页首屏' : 'Point Grey Photography Association Hero'}
        className="bg-[#F4F7FA] border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Right on desktop / Top on mobile: Single Authorized Matchday Photograph */}
          <div className="order-first lg:order-last lg:col-span-7 flex flex-col bg-[#07152D]">
            <div className="relative flex-1 min-h-[230px] sm:min-h-[340px] lg:min-h-[450px] overflow-hidden">
              <img
                src={leadHero.imageUrl}
                alt={t(leadHero.alt, lang)}
                style={{ objectPosition: leadHero.objectPosition }}
                className="w-full h-full object-cover aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0"
              />

              {/* Desktop-only subtle bottom-right dark caption bar */}
              <div className="hidden lg:flex items-center justify-between gap-3 absolute bottom-0 right-0 bg-[#0B1F3F]/92 text-slate-100 px-4 py-2 text-xs">
                <span>
                  {lang === 'zh'
                    ? 'BC Lions 对阵 Ottawa REDBLACKS / BC Place · 摄影：Aaron Peng'
                    : 'BC Lions vs. Ottawa REDBLACKS / BC Place · Photo by Aaron Peng'}
                </span>
                <Link
                  to={leadHero.storyPath ?? '/coverage'}
                  className="text-[#7DD3FC] hover:text-white font-medium whitespace-nowrap transition-colors"
                >
                  {lang === 'zh' ? '拍摄说明 →' : 'Details →'}
                </Link>
              </div>
            </div>

            {/* Mobile-only clean caption directly below photograph */}
            <div className="lg:hidden bg-[#F4F7FA] px-4 sm:px-6 pt-3 pb-1 flex items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>
                {lang === 'zh'
                  ? 'BC Lions vs. Ottawa REDBLACKS · 摄影：Aaron Peng'
                  : 'BC Lions vs. Ottawa REDBLACKS · Photo by Aaron Peng'}
              </span>
              <Link
                to={leadHero.storyPath ?? '/coverage'}
                className="text-[#0B4F8C] font-medium whitespace-nowrap shrink-0"
              >
                {lang === 'zh' ? '详情 →' : 'Details →'}
              </Link>
            </div>
          </div>

          {/* Left on desktop / Bottom on mobile: Identity, 1-Sentence Intro & 2 CTAs */}
          <div className="lg:col-span-5 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-16 flex flex-col justify-center space-y-5 lg:pr-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B4F8C]">
              {lang === 'zh' ? '加拿大 · 不列颠哥伦比亚省温哥华' : 'VANCOUVER, BRITISH COLUMBIA'}
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#0B1F3F]">
              {lang === 'zh' ? 'Point Grey 青年摄影协会' : 'Point Grey Photography Association'}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-md">
              {lang === 'zh'
                ? '我们是扎根大温哥华的青年摄影与报道团队，记录体育赛事、校园生活和球迷文化。'
                : 'We’re a youth-led team covering sports, campus life and supporter culture across Metro Vancouver.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={EXTERNAL_LINKS.pgNewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-newsroom-cta"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#0B4F8C] hover:bg-[#083D6D] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <span>{lang === 'zh' ? '访问视觉新闻室' : 'Visit Visual Newsroom'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                to="/contact#join"
                data-testid="hero-join-cta"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#0B4F8C] hover:text-[#083D6D] transition-colors"
              >
                <span>{lang === 'zh' ? '加入 PGPA' : 'Join PGPA'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — DEEP NAVY ORGANIZER & PRESS STRIP
         ===================================================================== */}
      <section
        aria-label={lang === 'zh' ? '致球队与活动主办方' : 'For teams and event organizers'}
        className="bg-[#0B1F3F] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight">
              {lang === 'zh' ? '致球队、联赛与活动主办方' : 'For teams and event organizers'}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {lang === 'zh'
                ? '核实采访委派、邀请赛事或活动报道，或直接联系编辑部。'
                : 'Verify an assignment, request coverage or contact our editors.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href={EXTERNAL_LINKS.selectedCoverageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#7DD3FC] transition-colors"
            >
              <span>{lang === 'zh' ? '精选报道' : 'Selected coverage'}</span>
              <ArrowUpRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
            </a>

            <Link
              to="/press"
              data-keep-light="true"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white text-[#0B1F3F] text-sm font-semibold hover:bg-slate-100 transition-colors"
            >
              <span>{lang === 'zh' ? '媒体与公关' : 'Press & Media'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — FROM THE NEWSROOM (3 Verified Live Visual Newsroom Stories)
          Desktop: 3-column editorial cards
          Mobile: Compact horizontal list rows matching layout proposal
         ===================================================================== */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-7">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F] tracking-tight">
              {lang === 'zh' ? '来自视觉新闻室' : 'From the newsroom'}
            </h2>

            <a
              href={EXTERNAL_LINKS.selectedCoverageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F8C] hover:text-[#083D6D] transition-colors shrink-0"
            >
              <span>{lang === 'zh' ? '全部报道' : 'All stories'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Desktop & Tablet (md+): 3-Column Editorial Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-7">
            {NEWSROOM_DISPATCH_PREVIEWS.map((story) => (
              <a
                key={story.id}
                href={story.newsroomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-[#E2E8F0] rounded-sm bg-white hover:border-[#0B4F8C] transition-colors overflow-hidden"
              >
                <div>
                  {/* Honest Editorial Story Plate (zero mismatched or fabricated event photos) */}
                  <div className="aspect-[16/10] bg-[#0B1F3F] text-white p-5 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                      <span>{t(story.competitionLabel, lang)}</span>
                      <span>{story.date}</span>
                    </div>

                    <div className="flex items-center gap-3.5 my-2">
                      {story.crestUrl ? (
                        <span
                          data-keep-light="true"
                          className="w-12 h-12 rounded bg-white p-1.5 flex items-center justify-center shrink-0 border border-white/20"
                        >
                          <img
                            src={story.crestUrl}
                            alt={`${story.category.en} emblem`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </span>
                      ) : (
                        <span className="w-12 h-12 rounded border border-white/25 bg-white/10 flex items-center justify-center font-serif text-base font-bold text-white shrink-0">
                          SC
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="font-serif text-base font-bold text-white leading-snug truncate">
                          {t(story.category, lang)}
                        </p>
                        <p className="font-mono text-[11px] text-slate-300 truncate">
                          {t(story.venue, lang)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between font-mono text-[10px] text-[#7DD3FC] pt-2 border-t border-white/15">
                      <span>PGPA Visual Newsroom</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        <span>{lang === 'zh' ? '查看图集与原文' : 'Photos & story'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {/* Story Kicker + Headline */}
                  <div className="p-5 space-y-2.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4F8C]">
                      {t(story.category, lang)}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#0B1F3F] leading-snug group-hover:text-[#0B4F8C] transition-colors">
                      {t(story.headline, lang)}
                    </h3>
                    {story.captureContext && (
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        {t(story.captureContext, lang)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Credit + External Arrow */}
                <div className="px-5 py-3.5 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                  <span>
                    {lang === 'zh' ? `摄影：${story.credit}` : `Photo by ${story.credit}`}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#0B4F8C] group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Mobile (< md): Compact Horizontal List Rows Matching 390px Layout */}
          <div className="md:hidden divide-y divide-[#E2E8F0] border-b border-[#E2E8F0]">
            {NEWSROOM_DISPATCH_PREVIEWS.map((story) => (
              <a
                key={story.id}
                href={story.newsroomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-start justify-between gap-4 group"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B4F8C]">
                    {t(story.category, lang)}
                  </p>
                  <h3 className="font-serif text-base font-bold text-[#0B1F3F] leading-snug group-hover:text-[#0B4F8C] transition-colors">
                    {t(story.headline, lang)}
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    {story.credit}
                    {story.captureContext ? ` · ${t(story.competitionLabel, lang)}` : ''}
                  </p>
                </div>

                <div className="w-20 h-16 rounded-sm bg-[#0B1F3F] border border-[#E2E8F0] flex flex-col items-center justify-center p-2 shrink-0 text-white">
                  {story.crestUrl ? (
                    <span
                      data-keep-light="true"
                      className="w-9 h-9 rounded bg-white p-1 flex items-center justify-center"
                    >
                      <img
                        src={story.crestUrl}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-[#7DD3FC] text-center leading-tight">
                      {lang === 'zh' ? '场外街拍' : 'STREET'}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — COMPACT INSTITUTIONAL FOOTER STRIP (Activities, Join & Disclosures)
          Keeps homepage concise (~3 screens) while routing deeper inspection to inner pages.
         ===================================================================== */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Column 1: Youth Activities & Recruitment */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4F8C]">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'zh' ? '青年实践与成员加入' : 'Activities & Youth Membership'}</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F]">
              {lang === 'zh'
                ? '工作坊、外拍活动与青年招募'
                : 'Workshops, photowalks and student recruitment'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '浏览已归档与待确认排期的青年工作坊与外拍活动，或了解摄影、编辑与媒体联络方向如何加入团队。'
                : 'Check archived and upcoming tentative workshops on our Activities page, or learn how Metro Vancouver youth can join our photography and editorial team.'}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-semibold">
              <Link
                to="/activities"
                className="inline-flex items-center gap-1.5 text-[#0B1F3F] hover:text-[#0B4F8C] transition-colors"
              >
                <span>{lang === 'zh' ? '查看活动排期' : 'View Activities'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact#join"
                className="inline-flex items-center gap-1.5 text-[#0B4F8C] hover:text-[#083D6D] transition-colors"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'zh' ? '申请加入 PGPA' : 'Join PGPA'}</span>
              </Link>
            </div>
          </div>

          {/* Column 2: Independence, Non-Profit Status & Coverage Scope */}
          <div className="space-y-3 md:border-l md:border-[#E2E8F0] md:pl-8 lg:pl-12">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4F8C]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'zh' ? '独立定位与透明说明' : 'Independence & Governance'}</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F]">
              {lang === 'zh'
                ? '独立青年视觉媒体 · 非营利使命'
                : 'Independent youth-led organization'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {t(INSTITUTIONAL_IDENTITY.statusDisclosure, lang)}{' '}
              {lang === 'zh'
                ? 'PGPA 独立于 Point Grey Secondary School 运作。'
                : 'PGPA operates independently of Point Grey Secondary School.'}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-semibold">
              <Link
                to="/coverage"
                className="inline-flex items-center gap-1.5 text-[#0B1F3F] hover:text-[#0B4F8C] transition-colors"
              >
                <span>{lang === 'zh' ? '报道范围与已刊作品' : 'Coverage & Published Work'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-[#0B4F8C] hover:text-[#083D6D] transition-colors"
              >
                <span>{lang === 'zh' ? '关于与治理' : 'About & Governance'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
