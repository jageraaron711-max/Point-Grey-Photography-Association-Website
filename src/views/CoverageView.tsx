import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, Info, Newspaper } from 'lucide-react';
import { EXTERNAL_LINKS, t } from '../data/siteConfig';
import { COVERAGE_ORGANIZATIONS, COVERAGE_TIERS } from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';
import {
  filterCoverageOrganizations,
  type AttributionType,
  type CoverageTierId,
} from '../utils/institutional';

interface CoverageViewProps {
  lang: Language;
}

export function CoverageView({ lang }: CoverageViewProps) {
  const [selectedTier, setSelectedTier] = useState<'all' | CoverageTierId>('all');

  const publishedCoverage = COVERAGE_ORGANIZATIONS.filter((org) => org.hasPublishedStory);
  const plannedCoverageAll = COVERAGE_ORGANIZATIONS.filter((org) => !org.hasPublishedStory);

  const filteredPlannedOrgs = filterCoverageOrganizations(
    plannedCoverageAll,
    selectedTier,
    'all',
    false
  );

  const activePlannedTiers = COVERAGE_TIERS.filter((tier) =>
    plannedCoverageAll.some((org) => org.tier === tier.id)
  );

  const visiblePlannedTiers =
    selectedTier === 'all'
      ? activePlannedTiers.filter((tier) => !tier.isOccasional)
      : activePlannedTiers.filter((tier) => tier.id === selectedTier);

  const attributionBadgeLabel = (type?: AttributionType) => {
    switch (type) {
      case 'pgpa-assignment':
        return lang === 'zh' ? 'PGPA 已刊报道' : 'PGPA Published Coverage';
      case 'street-outside-stadium':
        return lang === 'zh' ? '场外街头拍摄 · 非场内' : 'Street-Level · Outside Stadium';
      case 'prior-member-work':
        return lang === 'zh' ? '成员过往个人作品' : 'Prior Member Work';
      case 'external-assignment':
        return lang === 'zh' ? '其他机构委派作品' : 'Other Organization Assignment';
      default:
        return lang === 'zh' ? '计划报道方向' : 'Planned Editorial Beat';
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA 已刊报道与报道方向 · 大温哥华'
              : 'PGPA PUBLISHED COVERAGE & EDITORIAL BEATS · METRO VANCOUVER'}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {lang === 'zh' ? '已刊报道与报道范围' : 'Published Coverage & Editorial Beats'}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {lang === 'zh'
                  ? '本页严格区分“已在 PGPA Visual Newsroom 正式发表的报道”与“协会后续关注的计划报道方向”，并清晰标注场外街拍与成员过往个人作品边界。'
                  : 'This page separates stories already published on PGPA Visual Newsroom from planned editorial beats, with explicit attribution for street-level coverage and prior member work.'}
              </p>
            </div>

            <a
              href={EXTERNAL_LINKS.selectedCoverageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#00B4D8] text-[#07152D] text-sm font-semibold hover:bg-[#38C9E8] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>
                {lang === 'zh' ? '浏览 Visual Newsroom 精选报道' : 'Selected Coverage on Newsroom'}
              </span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Transparent Editorial Independence & Attribution Legend */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-3 text-xs sm:text-sm text-[#475569]">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-[#0B4F8C] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[#0B1F3F] font-semibold">
                {lang === 'zh' ? '编辑独立与署名边界声明：' : 'Editorial Independence & Attribution Notice: '}
              </strong>
              {lang === 'zh'
                ? '以下所列球队、联赛、院校及青年活动仅反映 PGPA 的已发表报道或计划关注方向，不代表官方合作伙伴关系或背书。我们严格区分 PGPA 委派报道、成员过往个人实拍、其他机构委派及场外街道拍摄。'
                : 'Teams, leagues, universities, and youth events listed below reflect PGPA’s published journalism or planned editorial beats and do not imply official partnerships or endorsement. PGPA assignments, prior personal work, external assignments, and street-level coverage captured outside venues are explicitly distinguished.'}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PART 1 — PUBLISHED COVERAGE (Prioritized First, Verified Live Links)
         ===================================================================== */}
      <section
        id="published-coverage"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E2E8F0] space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'zh' ? '第一部分 · 已正式发表报道' : 'PART 01 · PUBLISHED COVERAGE'}</span>
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh'
                ? 'PGPA Visual Newsroom 已刊发报道'
                : 'Published Stories on PGPA Visual Newsroom'}
            </h2>
            <p className="text-sm text-[#475569]">
              {lang === 'zh'
                ? '每一条目均一对一链接至视觉新闻室已上线的对应报道或球队专题页，不混链无关比赛。'
                : 'Each entry links directly 1:1 to its verified article and team archive on PGPA Visual Newsroom.'}
            </p>
          </div>
          <span className="font-mono text-xs text-[#64748B]">
            {publishedCoverage.length} {lang === 'zh' ? '项已发表条目' : 'published entries'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedCoverage.map((org) => {
            const isStreetOutside = org.attributionType === 'street-outside-stadium';
            const hasDistinctTeamHub =
              Boolean(org.newsroomUrl) && org.newsroomUrl !== org.newsroomStoryUrl;

            return (
              <article
                key={org.id}
                data-testid={`published-org-${org.id}`}
                className="bg-white border border-[#CBD5E1] p-6 flex flex-col justify-between space-y-5 hover:border-[#0B4F8C] transition-colors"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="text-[#64748B]">{t(org.leagueOrCategory, lang)}</span>
                    <span
                      className={
                        isStreetOutside
                          ? 'px-2 py-0.5 bg-amber-50 border border-amber-200 text-amber-900 font-semibold'
                          : 'px-2 py-0.5 bg-[#0B1F3F] text-white font-semibold'
                      }
                    >
                      {attributionBadgeLabel(org.attributionType)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    {org.logoUrl && (
                      <div
                        data-keep-light="true"
                        className="w-12 h-12 rounded bg-white border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0"
                      >
                        <img
                          src={org.logoUrl}
                          alt={`${org.name.en} logo`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-bold text-[#0B1F3F] leading-snug">
                        {t(org.name, lang)}
                      </h3>
                      <p className="font-mono text-[11px] text-[#0B4F8C] mt-0.5">
                        {t(org.sportOrEventType, lang)}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t(org.editorialFocus, lang)}
                  </p>

                  {org.newsroomStoryTitle && org.newsroomStoryUrl && (
                    <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        {lang === 'zh' ? '已刊代表报道' : 'PUBLISHED STORY'}
                      </p>
                      <a
                        href={org.newsroomStoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-start gap-1.5 font-serif text-sm font-bold text-[#0B1F3F] hover:text-[#0B4F8C] leading-snug transition-colors"
                      >
                        <span>{t(org.newsroomStoryTitle, lang)}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0B4F8C]" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  {org.attributionNote && (
                    <p className="text-[11px] text-[#64748B] leading-relaxed border-l-2 border-[#CBD5E1] pl-2.5">
                      {t(org.attributionNote, lang)}
                    </p>
                  )}
                </div>

                <div className="pt-3.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  {org.newsroomStoryUrl && (
                    <a
                      href={org.newsroomStoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0B4F8C] hover:text-[#083D6D]"
                    >
                      <span>{lang === 'zh' ? '阅读报道' : 'Read Story'}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}

                  {hasDistinctTeamHub && org.newsroomUrl && (
                    <a
                      href={org.newsroomUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#475569] hover:text-[#0B1F3F]"
                    >
                      <span>{lang === 'zh' ? '专题归档' : 'Topic Index'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {org.localStorySlug && (
                    <Link
                      to={`/work/${org.localStorySlug}`}
                      className="inline-flex items-center gap-1 text-[#0B1F3F] font-semibold hover:text-[#0B4F8C]"
                    >
                      <span>{lang === 'zh' ? '拍摄说明' : 'Frame Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          PART 2 — PLANNED COVERAGE & EDITORIAL BEATS (Cleanly Separated)
         ===================================================================== */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <div className="space-y-1.5 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B] font-semibold">
              {lang === 'zh' ? '第二部分 · 计划报道方向' : 'PART 02 · PLANNED COVERAGE & EDITORIAL BEATS'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '后续关注的联赛、校园与青年赛事方向' : 'Planned Coverage & Reporting Beats'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '以下方向为 PGPA 持续关注的赛事与青年活动领域，不构成已完成报道声明；涉及成员个人过往实拍的条目均已单独注明。待对应文章在视觉新闻室正式刊发后，将上移至“已正式发表报道”板块。'
                : 'The organizations and events below represent ongoing editorial beats rather than completed PGPA coverage. Prior individual member portfolio experience is explicitly labeled, and entries move into Published Coverage only once a story is live on Visual Newsroom.'}
            </p>
          </div>

          {/* Tier Filter Bar */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Planned coverage tier filters">
            <button
              type="button"
              onClick={() => setSelectedTier('all')}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                selectedTier === 'all'
                  ? 'bg-[#0B1F3F] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
              }`}
            >
              {lang === 'zh' ? '全部核心关注方向' : 'All Core Beats'}
            </button>
            {activePlannedTiers.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                  selectedTier === tier.id
                    ? 'bg-[#0B1F3F] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
                }`}
              >
                {t(tier.label, lang)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {visiblePlannedTiers.map((tier) => {
          const tierOrgs = filteredPlannedOrgs.filter((org) => org.tier === tier.id);
          if (tierOrgs.length === 0) return null;

          return (
            <div key={tier.id} className="space-y-6">
              <div className="pb-3 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#64748B]">
                    {lang === 'zh' ? `层级 ${tier.index}` : `TIER ${tier.index}`}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                    {t(tier.label, lang)}
                  </h3>
                  <p className="text-sm text-[#475569]">{t(tier.description, lang)}</p>
                </div>
                <span className="font-mono text-xs text-[#64748B]">
                  {tierOrgs.length} {lang === 'zh' ? '项关注方向' : 'planned beats'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tierOrgs.map((org) => (
                  <article
                    key={org.id}
                    className="bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                        <span className="text-[#64748B]">{t(org.leagueOrCategory, lang)}</span>
                        <span className="px-2 py-0.5 border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                          {org.priorMemberWork
                            ? lang === 'zh'
                              ? '计划方向 · 含成员过往经历'
                              : 'Planned · Prior Member Experience'
                            : lang === 'zh'
                              ? '计划报道方向'
                              : 'Planned Beat'}
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        {org.logoUrl && (
                          <div
                            data-keep-light="true"
                            className="w-12 h-12 rounded bg-white border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0"
                          >
                            <img
                              src={org.logoUrl}
                              alt={`${org.name.en} logo`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg font-bold text-[#0B1F3F] leading-snug">
                            {t(org.name, lang)}
                          </h4>
                          <p className="font-mono text-[11px] text-[#64748B] mt-0.5">
                            {t(org.sportOrEventType, lang)}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {t(org.editorialFocus, lang)}
                      </p>

                      {org.subPrograms && org.subPrograms.length > 0 && (
                        <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                            {lang === 'zh' ? '关注项目 / 赛事' : 'TRACKED PROGRAMS / EVENTS'}
                          </p>
                          <ul className="grid grid-cols-1 gap-1 text-xs text-[#0B1F3F]">
                            {org.subPrograms.map((sub, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#0B4F8C] font-mono">—</span>
                                <span>{t(sub, lang)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {org.localStorySlug && (
                      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono">
                        <Link
                          to={`/work/${org.localStorySlug}`}
                          className="inline-flex items-center gap-1 text-[#0B1F3F] font-semibold hover:text-[#0B4F8C]"
                        >
                          <span>
                            {lang === 'zh' ? '成员过往实拍档案' : 'Prior Member Archive Frame'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        {/* Invitation / Event Coverage CTA */}
        <div className="bg-[#0B1F3F] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DD3FC]">
              {lang === 'zh' ? '赛事主办方与青年活动邀约' : 'HOST ORGANIZERS & EVENT INVITATIONS'}
            </p>
            <h3 className="font-serif text-2xl font-bold text-white">
              {lang === 'zh'
                ? '欢迎大温体育机构与青年赛事主办方联系 PGPA 媒体关系专席'
                : 'Coordinate Coverage with PGPA Media Relations'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {lang === 'zh'
                ? '如需邀请 PGPA 团队进行非营利新闻摄影报道，或核验摄影师采访委派，请前往媒体与公关中心。'
                : 'To invite PGPA coverage for a youth conference, university fixture, or sports event, or to verify photographer assignments, reach our Press & Media desk.'}
            </p>
          </div>
          <Link
            to="/press#media-relations"
            data-keep-light="true"
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-white text-[#0B1F3F] text-sm font-semibold hover:bg-slate-100 transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'zh' ? '联系媒体关系专席' : 'Media Relations Desk'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
