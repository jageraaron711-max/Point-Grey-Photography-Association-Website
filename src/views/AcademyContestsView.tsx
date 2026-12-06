import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarClock, Mail } from 'lucide-react';
import {
  ACADEMY_MODULES,
  CONTEST_CONFIG,
  EXTERNAL_LINKS,
  UI_COPY,
  t,
  type AcademyModule,
} from '../data/siteConfig';
import {
  ACADEMY_TRAINING_TRACKS,
  INSTITUTIONAL_IDENTITY,
} from '../data/institutionalData';
import { isValidExternalUrl, type Language } from '../utils/archiveFilter';
import { buildMailtoUrl } from '../utils/emailLinks';
import { SyllabusModal } from '../components/SyllabusModal';

interface AcademyContestsViewProps {
  lang: Language;
}

export function AcademyContestsView({ lang }: AcademyContestsViewProps) {
  const [activeTab, setActiveTab] = useState<'academy' | 'contests'>('academy');
  const [selectedModule, setSelectedModule] = useState<AcademyModule | null>(null);

  const copy = UI_COPY.academy;
  const contestCopy = copy.contest;
  const hasWorkshopForm = isValidExternalUrl(EXTERNAL_LINKS.workshopFormUrl);
  const hasContestForm = isValidExternalUrl(EXTERNAL_LINKS.contestFormUrl);

  const trackStatusBadge = (status: 'active-workshop' | 'planned' | 'coming-soon') => {
    if (status === 'active-workshop') {
      return {
        label: lang === 'zh' ? '已开设工作坊' : 'ACTIVE WORKSHOP',
        cls: 'bg-[#0B1F3F] text-white',
      };
    }
    if (status === 'planned') {
      return {
        label: lang === 'zh' ? '规划开发阶段' : 'PLANNED',
        cls: 'border border-[#00B4D8] text-[#0B1F3F] bg-[#00B4D8]/10',
      };
    }
    return {
      label: lang === 'zh' ? '即将推出' : 'COMING SOON',
      cls: 'border border-[#E2E8F0] text-[#64748B] bg-[#F8FAFC]',
    };
  };

  return (
    <div className="bg-white">
      {/* Header Band + 2-Tab Switcher */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-18 pb-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA ACADEMY · 青年视觉新闻与影视培养体系'
              : 'PGPA ACADEMY · YOUTH VISUAL JOURNALISM & FILMMAKING EDUCATION'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            {lang === 'zh' ? 'PGPA Academy 与公开征稿' : 'PGPA Academy & Open Calls'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl mt-3">
            {lang === 'zh'
              ? '系统化培养温哥华新一代青年摄影师、体育记者与纪实影视创作者，涵盖八大核心能力模块、实战工作坊教学大纲及年度非营利青年征稿计划。'
              : 'Developing the next generation of Vancouver youth photographers, sports journalists, and documentary filmmakers through eight structured training tracks, hands-on workshops, and non-profit open calls.'}
          </p>

          {/* 2-Tab Switcher */}
          <div role="tablist" aria-label="Academy and Contests" className="flex items-center gap-8 mt-8">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'academy'}
              onClick={() => setActiveTab('academy')}
              className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'academy'
                  ? 'border-[#00B4D8] text-white font-semibold'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              {lang === 'zh' ? 'PGPA Academy 课程与培养体系' : 'PGPA Academy Curriculum'}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'contests'}
              onClick={() => setActiveTab('contests')}
              className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'contests'
                  ? 'border-[#00B4D8] text-white font-semibold'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              {t(copy.tabContests, lang)}
            </button>
          </div>
        </div>
      </section>

      {/* TAB A: ACADEMY CURRICULUM & 8 INSTITUTIONAL TRACKS */}
      {activeTab === 'academy' && (
        <section
          role="tabpanel"
          aria-label="PGPA Academy Curriculum"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16"
        >
          {/* 8 Core Training Tracks (Section 12) */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '01 · 八大培养方向' : '01 · EIGHT TRAINING TRACKS'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '透明分阶段建设的专业课程框架' : 'Structured Training Pathways'}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? '以下清楚标明当前已开设实战大纲的工作坊模块，以及规划中与即将推出的进阶课程，确保所有课程信息真实透明。'
                  : 'Each track transparently distinguishes active hands-on workshops with downloadable syllabi from upcoming modules currently in curriculum development.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E8F0]">
              {ACADEMY_TRAINING_TRACKS.map((track) => {
                const badge = trackStatusBadge(track.status);
                const linkedMod = track.linkedModuleId
                  ? ACADEMY_MODULES.find((m) => m.id === track.linkedModuleId)
                  : undefined;

                return (
                  <div
                    key={track.id}
                    className="p-5 bg-white border-r border-b border-[#E2E8F0] flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="text-[#00B4D8] font-semibold">{track.code}</span>
                        <span className={`px-2 py-0.5 uppercase tracking-wider ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                        {t(track.title, lang)}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {t(track.summary, lang)}
                      </p>
                    </div>

                    {linkedMod ? (
                      <button
                        type="button"
                        onClick={() => setSelectedModule(linkedMod)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0B1F3F] hover:text-[#00B4D8] transition-colors cursor-pointer pt-2 border-t border-[#E2E8F0]"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                        <span>{t(copy.viewSyllabus, lang)}</span>
                      </button>
                    ) : (
                      <span className="font-mono text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                        {lang === 'zh' ? '课程大纲筹备中' : 'Syllabus in preparation'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Workshop Modules (with Full Syllabus Modal) */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B89758] font-semibold">
                {lang === 'zh' ? '02 · 现有实战工作坊大纲' : '02 · ACTIVE WORKSHOP SYLLABI'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '可查阅完整教学大纲的实践课程' : 'Hands-On Workshop Modules'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {ACADEMY_MODULES.map((mod) => (
                <article
                  key={mod.id}
                  className="border border-[#E2E8F0] p-6 sm:p-7 bg-white flex flex-col justify-between space-y-6 hover:border-[#0B1F3F] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#0B1F3F] font-semibold">
                        {mod.index} / {t(mod.level, lang)}
                      </span>
                      <span className="text-[#64748B] tabular-nums">{t(mod.duration, lang)}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#0B1F3F] leading-snug">
                      {t(mod.title, lang)}
                    </h3>

                    <p className="text-sm text-[#475569] leading-relaxed">{t(mod.summary, lang)}</p>

                    <div className="pt-3 border-t border-[#E2E8F0]">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-2.5">
                        {t(copy.takeawaysHeading, lang)}
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#0B1F3F]">
                        {mod.takeaways.map((point) => (
                          <li key={point.en} className="flex items-start gap-2">
                            <span className="font-mono text-xs text-[#00B4D8] mt-0.5" aria-hidden="true">
                              —
                            </span>
                            <span>{t(point, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedModule(mod)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3F] bg-[#F8FAFC] border border-[#CBD5E1] rounded hover:border-[#0B1F3F] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                      <span>{t(copy.viewSyllabus, lang)}</span>
                    </button>

                    {hasWorkshopForm ? (
                      <a
                        href={EXTERNAL_LINKS.workshopFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#0B1F3F] text-white rounded hover:bg-[#163464] transition-colors"
                      >
                        <span>{t(copy.registerWorkshop, lang)}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={buildMailtoUrl({
                          to: INSTITUTIONAL_IDENTITY.primaryContactEmail,
                          subject: `[PGPA Academy] ${mod.title.en}`,
                        })}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t(copy.inquireWorkshop, lang)}</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Mentorship & Join Banner */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '加入 PGPA，系统参与 Academy 培训与实战带教' : 'Join PGPA to Participate in Academy Sessions & Mentorship'}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? '无需高阶器材起点即可申请加入，我们将结合工作坊、作品集复盘与一线观摩帮助青年成员稳步成长。'
                  : 'Motivated beginners and experienced student creators alike are welcome to apply for membership and structured workshops.'}
              </p>
            </div>
            <Link
              to="/join"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>{lang === 'zh' ? '申请加入 PGPA' : 'Apply to Join PGPA'}</span>
              <ArrowRight className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* TAB B: HONEST CONTESTS & OPEN CALLS */}
      {activeTab === 'contests' && (
        <section
          role="tabpanel"
          aria-label={t(copy.tabContests, lang)}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12"
        >
          <div className="bg-[#0B1F3F] text-white p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B89758]">
                  {hasContestForm
                    ? t(contestCopy.statusOpenKicker, lang)
                    : t(contestCopy.statusUpcomingKicker, lang)}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-white">
                  {t(CONTEST_CONFIG.title, lang)}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {t(CONTEST_CONFIG.subtitle, lang)}
                </p>
              </div>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-5 lg:pt-0 lg:pl-7 space-y-3 font-mono text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    {t(contestCopy.nextWindowLabel, lang)}
                  </span>
                  <span className="block text-white font-semibold mt-1">
                    {t(CONTEST_CONFIG.nextOpeningWindow, lang)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    {t(contestCopy.feeLabel, lang)}
                  </span>
                  <span className="block text-[#00B4D8] mt-1">
                    {t(CONTEST_CONFIG.entryFee, lang)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-8">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#64748B] mb-4">
                  {t(contestCopy.tracksHeading, lang)}
                </h3>
                <div className="space-y-4">
                  {CONTEST_CONFIG.tracks.map((track) => (
                    <div
                      key={track.id}
                      className="border border-[#E2E8F0] p-5 bg-[#F8FAFC]"
                    >
                      <p className="font-mono text-[11px] text-[#00B4D8] font-semibold">
                        {track.code}
                      </p>
                      <h4 className="font-serif text-lg font-semibold text-[#0B1F3F] mt-1">
                        {t(track.name, lang)}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-1.5">
                        {t(track.detail, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#64748B] mb-4">
                  {t(contestCopy.rulesHeading, lang)}
                </h3>
                <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                  {CONTEST_CONFIG.technicalRules.map((item) => (
                    <div key={item.label.en} className="py-4">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold">
                        {t(item.label, lang)}
                      </p>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-1">
                        {t(item.rule, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {hasContestForm ? (
                <div
                  data-testid="contest-external-portal"
                  className="border border-[#E2E8F0] p-7 sm:p-9 bg-white space-y-5"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-[#00B4D8] font-semibold">
                    {t(contestCopy.statusOpenKicker, lang)}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1F3F]">
                    {t(contestCopy.externalSubmitTitle, lang)}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(contestCopy.externalSubmitDesc, lang)}
                  </p>
                  <div className="pt-2">
                    <a
                      href={EXTERNAL_LINKS.contestFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#0B1F3F] text-white rounded hover:bg-[#163464] transition-colors"
                    >
                      <span>{t(contestCopy.externalFormCta, lang)}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <div
                  data-testid="contest-upcoming-notice"
                  className="border border-[#E2E8F0] p-7 sm:p-9 bg-[#F8FAFC] space-y-5"
                >
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B89758] font-semibold">
                    <CalendarClock className="w-4 h-4" aria-hidden="true" />
                    <span>{t(contestCopy.statusUpcomingKicker, lang)}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B1F3F]">
                    {t(contestCopy.upcomingNoticeTitle, lang)}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(contestCopy.upcomingNoticeBody, lang)}
                  </p>
                  <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#0B1F3F]">
                      {INSTITUTIONAL_IDENTITY.primaryContactEmail}
                    </span>
                    <a
                      href={buildMailtoUrl({
                        to: INSTITUTIONAL_IDENTITY.primaryContactEmail,
                        subject: '[PGPA Open Call] Spring 2027 Inquiry',
                      })}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#0B1F3F] text-white rounded hover:bg-[#163464] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                      <span>{t(contestCopy.upcomingContactCta, lang)}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Syllabus Modal */}
      <SyllabusModal
        module={selectedModule}
        lang={lang}
        onClose={() => setSelectedModule(null)}
      />
    </div>
  );
}
