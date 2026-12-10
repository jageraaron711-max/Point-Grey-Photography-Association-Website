import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Info } from 'lucide-react';
import { EXTERNAL_LINKS, t } from '../data/siteConfig';
import { COVERAGE_ORGANIZATIONS, COVERAGE_TIERS } from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';
import {
  filterCoverageOrganizations,
  type CoverageTierId,
} from '../utils/institutional';

interface CoverageViewProps {
  lang: Language;
}

export function CoverageView({ lang }: CoverageViewProps) {
  const [selectedTier, setSelectedTier] = useState<'all' | CoverageTierId>('all');

  const filteredOrgs = filterCoverageOrganizations(
    COVERAGE_ORGANIZATIONS,
    selectedTier,
    'all',
    false
  );

  const visibleTiers =
    selectedTier === 'all'
      ? COVERAGE_TIERS.filter((tier) => !tier.isOccasional)
      : COVERAGE_TIERS.filter((tier) => tier.id === selectedTier);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA 报道范围 · 大温哥华体育与大型青年活动'
              : 'PGPA COVERAGE SCOPE · METRO VANCOUVER SPORTS & YOUTH EVENTS'}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {lang === 'zh' ? '多层级体育与青年赛事报道体系' : 'Coverage Scope & Editorial Beats'}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {lang === 'zh'
                  ? 'PGPA 核心报道范围覆盖大温哥华五大层级：顶级职业体育、本土职业联赛与青训学院、高校竞技体育、中学体育赛事及大型青年活动。所有完整新闻文章与图集均发布于 PGPA Visual Newsroom。'
                  : 'PGPA structures its editorial reporting across five core tiers spanning professional franchises, local academies, U SPORTS university athletics, secondary school championships, and major Vancouver youth conferences.'}
              </p>
            </div>

            <a
              href={EXTERNAL_LINKS.pgNewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#00B4D8] text-[#07152D] text-sm font-semibold hover:bg-[#38C9E8] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>
                {lang === 'zh' ? '在 Visual Newsroom 查看完整报道' : 'View Coverage in Visual Newsroom'}
              </span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Transparent Editorial Disclaimer Banner */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#475569]">
          <Info className="w-4 h-4 text-[#00B4D8] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#0B1F3F] font-semibold">
              {lang === 'zh' ? '编辑独立声明：' : 'Editorial Independence Notice: '}
            </strong>
            {lang === 'zh'
              ? '以下所列球队、联赛、院校及青年活动代表 PGPA 的核心报道范围与新闻关注方向，不代表官方合作伙伴关系或背书。'
              : 'Teams, leagues, universities, and conferences listed on this page represent PGPA’s editorial coverage scope and reporting beats, and do not imply official partnership or endorsement.'}
          </p>
        </div>
      </section>

      {/* Tier Filter Bar */}
      <section className="bg-white border-b border-[#E2E8F0] sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Coverage tier filters">
            <button
              type="button"
              onClick={() => setSelectedTier('all')}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                selectedTier === 'all'
                  ? 'bg-[#0B1F3F] text-white'
                  : 'border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
              }`}
            >
              {lang === 'zh' ? '全部核心报道' : 'All Core Tiers'}
            </button>
            {COVERAGE_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                  selectedTier === tier.id
                    ? 'bg-[#0B1F3F] text-white'
                    : 'border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
                }`}
              >
                {t(tier.label, lang)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tier Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {visibleTiers.map((tier) => {
          const tierOrgs = filteredOrgs.filter((org) => org.tier === tier.id);
          if (tierOrgs.length === 0) return null;

          return (
            <div key={tier.id} className="space-y-6">
              <div className="pb-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#00B4D8]">
                    {lang === 'zh' ? `层级 ${tier.index}` : `TIER ${tier.index}`}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F]">
                    {t(tier.label, lang)}
                  </h2>
                  <p className="text-sm text-[#475569]">{t(tier.description, lang)}</p>
                </div>
                <span className="font-mono text-xs text-[#64748B]">
                  {tierOrgs.length} {lang === 'zh' ? '项报道范围' : 'beats'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tierOrgs.map((org) => (
                  <article
                    key={org.id}
                    className="bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between space-y-4 hover:border-[#0B1F3F] transition-colors"
                  >
                    <div className="space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        {t(org.leagueOrCategory, lang)}
                      </p>

                      <div className="flex items-center gap-3.5">
                        {org.logoUrl && (
                          <div
                            data-keep-light="true"
                            className="w-14 h-14 rounded bg-white border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0"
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
                          <p className="font-mono text-[11px] text-[#00B4D8] mt-0.5">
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
                            {lang === 'zh' ? '重点覆盖项目 / 赛事' : 'COVERED PROGRAMS / EVENTS'}
                          </p>
                          <ul className="grid grid-cols-1 gap-1 text-xs text-[#0B1F3F]">
                            {org.subPrograms.map((sub, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#00B4D8] font-mono">—</span>
                                <span>{t(sub, lang)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {(org.localStorySlug || org.newsroomUrl) && (
                      <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        {org.localStorySlug && (
                          <Link
                            to={`/work/${org.localStorySlug}`}
                            className="inline-flex items-center gap-1 text-[#0B1F3F] font-semibold hover:text-[#00B4D8]"
                          >
                            <span>{lang === 'zh' ? '精选画面' : 'Featured Frame'}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )}

                        {org.newsroomUrl && (
                          <a
                            href={org.newsroomUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#00B4D8] hover:text-[#0B1F3F] ml-auto"
                          >
                            <span>{lang === 'zh' ? '新闻室' : 'Newsroom'}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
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
                ? '如需邀请 PGPA 团队进行非营利新闻摄影或纪录短片报道，或核验记者媒体资质，请前往媒体与公关中心。'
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
