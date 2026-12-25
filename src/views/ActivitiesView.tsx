import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, ExternalLink, MapPin, Mail, Users } from 'lucide-react';
import { PUBLIC_CONTACT_CONFIG, t } from '../data/siteConfig';
import {
  ACTIVITY_CATEGORY_LABELS,
  INSTITUTIONAL_ACTIVITIES,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';
import {
  filterInstitutionalActivities,
  resolveActivityState,
  type ActivityCategoryId,
  type ActivityStatus,
} from '../utils/institutional';

interface ActivitiesViewProps {
  lang: Language;
}

export function ActivitiesView({ lang }: ActivitiesViewProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | ActivityStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ActivityCategoryId>('all');

  const now = new Date();
  const filteredActivities = filterInstitutionalActivities(
    INSTITUTIONAL_ACTIVITIES,
    statusFilter,
    categoryFilter,
    now
  );

  const statusTabs: { id: 'all' | ActivityStatus; label: { en: string; zh: string } }[] = [
    { id: 'all', label: { en: 'All', zh: '全部活动' } },
    { id: 'upcoming', label: { en: 'Upcoming', zh: '即将举行 / 待确认' } },
    { id: 'past', label: { en: 'Past', zh: '已过日期' } },
    { id: 'completed', label: { en: 'Completed', zh: '已完成' } },
    { id: 'postponed', label: { en: 'Postponed', zh: '已延期' } },
    { id: 'cancelled', label: { en: 'Cancelled', zh: '已取消' } },
  ];

  const categoryOptions = Object.keys(ACTIVITY_CATEGORY_LABELS) as ActivityCategoryId[];

  const statusBadgeText = (status: ActivityStatus, isTentative: boolean) => {
    if (isTentative && status === 'upcoming') {
      return lang === 'zh' ? '排期待确认 · 暂未开放报名' : 'TENTATIVE · SCHEDULE PENDING';
    }
    switch (status) {
      case 'upcoming':
        return lang === 'zh' ? '即将举行' : 'UPCOMING';
      case 'ongoing':
        return lang === 'zh' ? '进行中' : 'ONGOING';
      case 'past':
        return lang === 'zh' ? '已过日期 · 报名已截止' : 'PAST · REGISTRATION CLOSED';
      case 'completed':
        return lang === 'zh' ? '已完成' : 'COMPLETED';
      case 'postponed':
        return lang === 'zh' ? '已延期' : 'POSTPONED';
      case 'cancelled':
        return lang === 'zh' ? '已取消' : 'CANCELLED';
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh' ? 'PGPA 协会活动 · 实践日程与归档' : 'PGPA ACTIVITIES · SCHEDULE & ARCHIVE'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            {lang === 'zh' ? '工作坊、外拍实践与赛事任务' : 'Workshops, Outings & Field Assignments'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {lang === 'zh'
              ? '按温哥华当地时间（America/Vancouver）自动更新活动报名截止与过期状态；未最终确认的排期清晰标注“待确认”，绝不将过往日期误标为开放报名或自动归类为已完成。'
              : 'Activity deadlines automatically update in America/Vancouver (Pacific) time. Past dates close RSVP without auto-claiming completion, and unconfirmed future schedules are clearly marked tentative.'}
          </p>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          {/* Status Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Activity status filters">
              {statusTabs.map((tab) => {
                const count =
                  tab.id === 'all'
                    ? INSTITUTIONAL_ACTIVITIES.length
                    : INSTITUTIONAL_ACTIVITIES.filter(
                        (a) => resolveActivityState(a, now).effectiveStatus === tab.id
                      ).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={statusFilter === tab.id}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                      statusFilter === tab.id
                        ? 'bg-[#0B1F3F] text-white font-semibold'
                        : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
                    }`}
                  >
                    {t(tab.label, lang)}{' '}
                    <span className="opacity-75 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#64748B]">
              <Clock className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
              <span>America/Vancouver (PT)</span>
            </span>
          </div>

          {/* 7 Category Filter Row */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-[#00B4D8]/15 text-[#0B1F3F] border border-[#00B4D8] font-semibold'
                  : 'text-[#64748B] hover:text-[#0B1F3F] border border-transparent'
              }`}
            >
              {lang === 'zh' ? '全部类别' : 'All Categories'}
            </button>
            {categoryOptions.map((catId) => (
              <button
                key={catId}
                type="button"
                onClick={() => setCategoryFilter(catId)}
                className={`px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                  categoryFilter === catId
                    ? 'bg-[#00B4D8]/15 text-[#0B1F3F] border border-[#00B4D8] font-semibold'
                    : 'text-[#64748B] hover:text-[#0B1F3F] border border-transparent'
                }`}
              >
                {t(ACTIVITY_CATEGORY_LABELS[catId], lang)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {filteredActivities.length === 0 ? (
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center space-y-3">
            <p className="font-serif text-xl font-bold text-[#0B1F3F]">
              {lang === 'zh'
                ? '当前筛选条件下暂无活动记录'
                : 'No activities currently listed in this filter'}
            </p>
            <p className="text-sm text-[#475569] max-w-xl mx-auto">
              {lang === 'zh'
                ? 'PGPA 严格按实际排期展示活动，绝不虚构活动或把过往日期标为开放报名。'
                : 'PGPA displays verified records and explicitly labeled tentative plans. Try clearing filters to view all entries.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setCategoryFilter('all');
              }}
              className="px-4 py-2 rounded bg-[#0B1F3F] text-white text-xs font-mono cursor-pointer"
            >
              {lang === 'zh' ? '查看全部活动' : 'Show All Activities'}
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredActivities.map((act) => {
              const resolved = resolveActivityState(act, now);
              const badgeClasses =
                resolved.isTentative && resolved.effectiveStatus === 'upcoming'
                  ? 'px-2.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-900 font-semibold'
                  : resolved.effectiveStatus === 'upcoming' || resolved.effectiveStatus === 'ongoing'
                    ? 'px-2.5 py-0.5 bg-[#0B1F3F] text-white font-semibold'
                    : resolved.effectiveStatus === 'past'
                      ? 'px-2.5 py-0.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#475569] font-semibold'
                      : 'px-2.5 py-0.5 border border-[#E2E8F0] text-[#64748B]';

              const displayRegistrationStatus =
                resolved.effectiveStatus === 'past'
                  ? lang === 'zh'
                    ? '活动日期已过 · 报名已截止'
                    : 'Date Passed · Registration Closed'
                  : resolved.isTentative
                    ? lang === 'zh'
                      ? '排期待确认 · 确认后开放预约'
                      : 'Tentative — Pending Schedule Confirmation'
                    : t(act.registrationStatus, lang);

              return (
                <article
                  key={act.id}
                  data-testid={`activity-card-${act.id}`}
                  data-effective-status={resolved.effectiveStatus}
                  className="border border-[#E2E8F0] bg-white grid grid-cols-1 lg:grid-cols-12 overflow-hidden hover:border-[#0B1F3F] transition-colors"
                >
                  {/* Cover Image (if available) */}
                  {act.coverImage ? (
                    <div className="lg:col-span-4 bg-[#07152D] overflow-hidden">
                      <img
                        src={act.coverImage}
                        alt={t(act.title, lang)}
                        loading="lazy"
                        className="w-full h-56 lg:h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="lg:col-span-4 bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-6 flex flex-col justify-between gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#0B4F8C] font-semibold">
                        {t(ACTIVITY_CATEGORY_LABELS[act.category], lang)}
                      </span>
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-[#0B1F3F] font-semibold">{act.date}</p>
                        <p className="text-xs text-[#64748B]">{t(act.location, lang)}</p>
                      </div>
                    </div>
                  )}

                  {/* Details */}
                  <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="uppercase tracking-wider text-[#0B4F8C] font-semibold">
                          {t(ACTIVITY_CATEGORY_LABELS[act.category], lang)}
                        </span>
                        <span className={badgeClasses}>
                          {statusBadgeText(resolved.effectiveStatus, resolved.isTentative)}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl font-bold text-[#0B1F3F] leading-snug">
                        {t(act.title, lang)}
                      </h2>

                      <p className="text-sm text-[#475569] leading-relaxed">
                        {t(act.description, lang)}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#475569]">
                        <div className="flex items-start gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#0B4F8C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong className="text-[#0B1F3F]">{lang === 'zh' ? '日期：' : 'Date: '}</strong>
                            {act.date}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#0B4F8C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong className="text-[#0B1F3F]">{lang === 'zh' ? '地点：' : 'Location: '}</strong>
                            {t(act.location, lang)}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Users className="w-3.5 h-3.5 text-[#0B4F8C] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong className="text-[#0B1F3F]">{lang === 'zh' ? '主办部门：' : 'Organizer: '}</strong>
                            {t(act.organizer, lang)}
                          </span>
                        </div>
                        <div>
                          <strong className="text-[#0B1F3F]">
                            {lang === 'zh' ? '报名状态：' : 'Registration: '}
                          </strong>
                          <span>{displayRegistrationStatus}</span>
                        </div>
                      </div>

                      <p className="text-xs text-[#64748B] bg-[#F8FAFC] border-l-2 border-[#CBD5E1] px-3 py-2">
                        <strong className="text-[#0B1F3F]">
                          {lang === 'zh' ? '参与要求：' : 'Requirements: '}
                        </strong>
                        {t(act.participationRequirements, lang)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                      {resolved.rsvpOpen ? (
                        <a
                          href={`mailto:${PUBLIC_CONTACT_CONFIG.primaryEmail}?subject=${encodeURIComponent(
                            `[PGPA Activity RSVP] ${act.title.en}`
                          )}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0B1F3F] text-white font-semibold hover:bg-[#132E5B] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                          <span>{lang === 'zh' ? '邮件预约报名' : 'RSVP via Email'}</span>
                        </a>
                      ) : resolved.effectiveStatus === 'past' ? (
                        <span className="text-[#64748B]">
                          {lang === 'zh'
                            ? '活动日期已过 · 报名通道已自动关闭'
                            : 'Event date passed · RSVP closed automatically'}
                        </span>
                      ) : resolved.isTentative ? (
                        <span className="text-amber-900">
                          {lang === 'zh'
                            ? '排期待最终确认 · 暂未开放报名'
                            : 'Tentative schedule · RSVP opens once confirmed'}
                        </span>
                      ) : (
                        <span className="text-[#64748B]">
                          {resolved.effectiveStatus === 'completed'
                            ? lang === 'zh'
                              ? '已完成实践归档'
                              : 'Completed Field Record'
                            : statusBadgeText(resolved.effectiveStatus, false)}
                        </span>
                      )}

                      <div className="flex flex-wrap items-center gap-4">
                        {act.storySlug && (
                          <Link
                            to={`/work/${act.storySlug}`}
                            className="inline-flex items-center gap-1 text-[#0B1F3F] font-semibold hover:text-[#0B4F8C]"
                          >
                            <span>{lang === 'zh' ? '查看拍摄说明' : 'View Story Details'}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        )}
                        {act.newsroomUrl && (
                          <a
                            href={act.newsroomUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#0B4F8C] hover:text-[#0B1F3F]"
                          >
                            <span>{lang === 'zh' ? '前往 Visual Newsroom' : 'Visual Newsroom'}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Join CTA */}
        <section className="border border-[#E2E8F0] bg-[#F8FAFC] p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-serif text-xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '希望成为 PGPA 成员并参与后续外拍与实践任务？' : 'Want to Join Future PGPA Assignments & Outings?'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '前往加入页面了解开放岗位与青年成员申请流程；未成年参与者均遵循家长知情同意机制。'
                : 'Explore open youth roles and onboarding guidelines on our Join PGPA page. All minor participants follow guardian-consent safeguarding protocols.'}
            </p>
          </div>
          <Link
            to="/contact#join"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{lang === 'zh' ? '申请加入 PGPA' : 'Join PGPA'}</span>
            <ArrowRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
          </Link>
        </section>
      </section>
    </div>
  );
}
