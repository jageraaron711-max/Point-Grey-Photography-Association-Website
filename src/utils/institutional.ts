import type { BilingualText, Language } from './archiveFilter';

export interface HeroImageConfig {
  id: string;
  enabled: boolean;
  imageUrl: string;
  objectPosition: string;
  alt: BilingualText;
  title: BilingualText;
  event: BilingualText;
  date: string;
  venue: BilingualText;
  credit: string;
  categoryLabel: BilingualText;
  priorMemberWork?: boolean;
  storyPath?: string;
  newsroomUrl?: string;
}

export type CoverageTierId =
  | 'major-pro'
  | 'local-pro-academy'
  | 'university'
  | 'school'
  | 'youth-events'
  | 'occasional';

export type CoverageStatus = 'covered' | 'planned';

export type AttributionType =
  | 'pgpa-assignment'
  | 'prior-member-work'
  | 'external-assignment'
  | 'street-outside-stadium';

export interface CoverageOrganization {
  id: string;
  tier: CoverageTierId;
  name: BilingualText;
  logoUrl?: string;
  leagueOrCategory: BilingualText;
  sportOrEventType: BilingualText;
  editorialFocus: BilingualText;
  status: CoverageStatus;
  hasPublishedStory?: boolean;
  priorMemberWork?: boolean;
  attributionType?: AttributionType;
  attributionNote?: BilingualText;
  coveragePreviewNote?: BilingualText;
  newsroomUrl?: string;
  newsroomStoryUrl?: string;
  newsroomStoryTitle?: BilingualText;
  localStorySlug?: string;
  subPrograms?: BilingualText[];
}

export type EquipmentCategoryId =
  | 'camera-bodies'
  | 'lenses'
  | 'cinema-cameras'
  | 'action-cameras'
  | 'stabilization'
  | 'audio'
  | 'lighting'
  | 'accessories'
  | 'post-production';

export type EquipmentOwnershipStatus =
  | 'association-owned'
  | 'member-owned'
  | 'partner-access'
  | 'planned';

export interface EquipmentShowcaseItem {
  id: string;
  code: string;
  name: BilingualText;
  brand: string;
  model: string;
  category: EquipmentCategoryId;
  imageUrl?: string;
  specs: BilingualText[];
  primaryUse: BilingualText;
  ownershipStatus: EquipmentOwnershipStatus;
  mountOrSystem: BilingualText;
  notes?: BilingualText;
}

export type ActivityStatus =
  | 'upcoming'
  | 'ongoing'
  | 'past'
  | 'completed'
  | 'postponed'
  | 'cancelled';

export type ManualActivityStatus = 'completed' | 'postponed' | 'cancelled';

export type ActivityCategoryId =
  | 'workshops'
  | 'outings'
  | 'sports-assignments'
  | 'film-production'
  | 'exhibitions'
  | 'youth-projects'
  | 'meetings';

export interface InstitutionalActivity {
  id: string;
  status: ActivityStatus;
  manualStatusOverride?: ManualActivityStatus;
  scheduleConfirmed?: boolean;
  startAtIso?: string;
  endAtIso?: string;
  rsvpCloseAtIso?: string;
  category: ActivityCategoryId;
  title: BilingualText;
  date: string;
  location: BilingualText;
  description: BilingualText;
  coverImage?: string;
  organizer: BilingualText;
  registrationStatus: BilingualText;
  participationRequirements: BilingualText;
  storySlug?: string;
  newsroomUrl?: string;
}

export interface ResolvedActivityState {
  effectiveStatus: ActivityStatus;
  rsvpOpen: boolean;
  isTentative: boolean;
  autoClosedByDeadline: boolean;
}

export type AgeRangeOption = 'under-16' | '16-18' | '19-22' | '23-plus';

export type DepartmentId =
  | 'editorial'
  | 'photography'
  | 'media-relations'
  | 'film-production'
  | 'youth-development'
  | 'technology-design';

export interface JoinApplicationInput {
  name: string;
  email: string;
  ageRange: AgeRangeOption;
  preferredDepartment: DepartmentId;
  preferredRole: string;
  experience: string;
  portfolio: string;
  availability: string;
  introduction: string;
  guardianConsentConfirmed: boolean;
  privacyConsent: boolean;
  credentialDisclaimerAccepted: boolean;
}

export interface JoinValidationResult {
  valid: boolean;
  errors: Partial<
    Record<
      | 'name'
      | 'email'
      | 'preferredRole'
      | 'experience'
      | 'availability'
      | 'introduction'
      | 'guardianConsentConfirmed'
      | 'privacyConsent'
      | 'credentialDisclaimerAccepted',
      BilingualText
    >
  >;
}

export function getActiveHeroImages(images: HeroImageConfig[]): HeroImageConfig[] {
  return images.filter((img) => img.enabled && Boolean(img.imageUrl.trim()));
}

export function getNextHeroIndex(current: number, total: number, delta: 1 | -1): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

export function filterCoverageOrganizations(
  items: CoverageOrganization[],
  tier: 'all' | CoverageTierId,
  status: 'all' | CoverageStatus,
  includeOccasionalInAll = false
): CoverageOrganization[] {
  return items.filter((item) => {
    if (tier === 'all' && !includeOccasionalInAll && item.tier === 'occasional') {
      return false;
    }
    if (tier !== 'all' && item.tier !== tier) {
      return false;
    }
    if (status !== 'all' && item.status !== status) {
      return false;
    }
    return true;
  });
}

export function filterEquipmentShowcase(
  items: EquipmentShowcaseItem[],
  category: 'all' | EquipmentCategoryId,
  ownership: 'all' | EquipmentOwnershipStatus,
  query: string
): EquipmentShowcaseItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (ownership !== 'all' && item.ownershipStatus !== ownership) return false;
    if (!q) return true;
    const haystack = [
      item.code,
      item.brand,
      item.model,
      item.name.en,
      item.name.zh,
      item.primaryUse.en,
      item.primaryUse.zh,
      item.mountOrSystem.en,
      item.mountOrSystem.zh,
      ...item.specs.flatMap((s) => [s.en, s.zh]),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getVancouverDateString(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Vancouver',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(now);
}

function parseTimestampMs(iso?: string): number | null {
  if (!iso) return null;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? null : ms;
}

function extractLeadingIsoDate(dateLabel: string): string | null {
  const match = dateLabel.match(/^(\d{4})[-.](\d{2})[-.](\d{2})/);
  if (!match) return null;
  return `${match[1]}-${match[2]}-${match[3]}`;
}

/**
 * Resolves live activity status and RSVP availability using America/Vancouver time.
 * Priority:
 * 1. Explicit manual status override or terminal manual status (cancelled, postponed, completed).
 * 2. Automatic deadline transition in America/Vancouver time: past cutoff moves upcoming/ongoing
 *    to `past` (registration closed) without auto-assuming `completed`.
 * 3. Unconfirmed future dates (`scheduleConfirmed === false`) remain marked tentative with RSVP closed.
 */
export function resolveActivityState(
  activity: InstitutionalActivity,
  now: Date = new Date()
): ResolvedActivityState {
  const manualStatus =
    activity.manualStatusOverride ??
    (activity.status === 'cancelled' ||
    activity.status === 'postponed' ||
    activity.status === 'completed'
      ? activity.status
      : undefined);

  if (manualStatus) {
    return {
      effectiveStatus: manualStatus,
      rsvpOpen: false,
      isTentative: false,
      autoClosedByDeadline: false,
    };
  }

  const nowMs = now.getTime();
  const startMs = parseTimestampMs(activity.startAtIso);
  const endMs = parseTimestampMs(activity.endAtIso) ?? startMs;
  const rsvpCloseMs = parseTimestampMs(activity.rsvpCloseAtIso) ?? startMs ?? endMs;
  const isTentative = activity.scheduleConfirmed === false;

  if (endMs !== null) {
    if (nowMs >= endMs) {
      return {
        effectiveStatus: 'past',
        rsvpOpen: false,
        isTentative: false,
        autoClosedByDeadline: true,
      };
    }
    if (startMs !== null && nowMs >= startMs && nowMs < endMs) {
      return {
        effectiveStatus: 'ongoing',
        rsvpOpen: !isTentative && (rsvpCloseMs === null || nowMs < rsvpCloseMs),
        isTentative,
        autoClosedByDeadline: rsvpCloseMs !== null && nowMs >= rsvpCloseMs,
      };
    }
    const deadlinePassed = rsvpCloseMs !== null && nowMs >= rsvpCloseMs;
    return {
      effectiveStatus: 'upcoming',
      rsvpOpen: !isTentative && !deadlinePassed,
      isTentative,
      autoClosedByDeadline: deadlinePassed,
    };
  }

  // Fallback to calendar-date comparison in America/Vancouver timezone
  const leadingDate = extractLeadingIsoDate(activity.date);
  if (leadingDate) {
    const todayVancouver = getVancouverDateString(now);
    if (leadingDate < todayVancouver) {
      return {
        effectiveStatus: 'past',
        rsvpOpen: false,
        isTentative: false,
        autoClosedByDeadline: true,
      };
    }
  }

  return {
    effectiveStatus: activity.status,
    rsvpOpen: !isTentative && (activity.status === 'upcoming' || activity.status === 'ongoing'),
    isTentative,
    autoClosedByDeadline: false,
  };
}

export function filterInstitutionalActivities(
  items: InstitutionalActivity[],
  status: 'all' | ActivityStatus,
  category: 'all' | ActivityCategoryId,
  now: Date = new Date()
): InstitutionalActivity[] {
  return items.filter((item) => {
    const resolved = resolveActivityState(item, now);
    if (status !== 'all' && resolved.effectiveStatus !== status) return false;
    if (category !== 'all' && item.category !== category) return false;
    return true;
  });
}

export function requiresGuardianConsent(ageRange: AgeRangeOption): boolean {
  return ageRange === 'under-16' || ageRange === '16-18';
}

export function validateJoinApplication(input: JoinApplicationInput): JoinValidationResult {
  const errors: JoinValidationResult['errors'] = {};

  if (input.name.trim().length < 2) {
    errors.name = {
      en: 'Please enter your full name.',
      zh: '请填写您的姓名。',
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = {
      en: 'Please enter a valid email address.',
      zh: '请填写有效的电子邮箱地址。',
    };
  }

  if (!input.preferredRole.trim()) {
    errors.preferredRole = {
      en: 'Please select a preferred role.',
      zh: '请选择意向岗位。',
    };
  }

  if (input.experience.trim().length < 10) {
    errors.experience = {
      en: 'Please briefly describe your background or relevant experience (at least 10 characters).',
      zh: '请简要介绍您的摄影、新闻或制作背景（至少 10 个字符）。',
    };
  }

  if (input.availability.trim().length < 4) {
    errors.availability = {
      en: 'Please indicate your general availability in Metro Vancouver.',
      zh: '请说明您在大温哥华地区的可参与时间。',
    };
  }

  if (input.introduction.trim().length < 15) {
    errors.introduction = {
      en: 'Please share a short introduction and why you want to join PGPA (at least 15 characters).',
      zh: '请简短自我介绍并说明希望加入 PGPA 的原因（至少 15 个字符）。',
    };
  }

  if (requiresGuardianConsent(input.ageRange) && !input.guardianConsentConfirmed) {
    errors.guardianConsentConfirmed = {
      en: 'Applicants under 19 must confirm parental/guardian awareness and consent for in-person activities.',
      zh: '未满 19 岁申请人须确认家长或监护人知情并同意参与线下实践活动。',
    };
  }

  if (!input.privacyConsent) {
    errors.privacyConsent = {
      en: 'Please confirm privacy consent to prepare your application email.',
      zh: '请勾选隐私条款同意以生成申请邮件内容。',
    };
  }

  if (!input.credentialDisclaimerAccepted) {
    errors.credentialDisclaimerAccepted = {
      en: 'Please acknowledge that PGPA membership does not automatically grant professional sports media credentials.',
      zh: '请确认知悉：成为协会成员并不代表自动获得职业体育赛事媒体证。',
    };
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatJoinApplicationEmail(
  input: JoinApplicationInput,
  departmentLabel: string,
  lang: Language
): string {
  const ageMap: Record<AgeRangeOption, BilingualText> = {
    'under-16': { en: 'Under 16', zh: '16 岁以下' },
    '16-18': { en: '16–18', zh: '16–18 岁' },
    '19-22': { en: '19–22', zh: '19–22 岁' },
    '23-plus': { en: '23+', zh: '23 岁及以上' },
  };

  if (lang === 'zh') {
    return [
      '【PGPA 成员加入申请】',
      `姓名：${input.name.trim()}`,
      `邮箱：${input.email.trim()}`,
      `年龄段：${ageMap[input.ageRange].zh}`,
      `意向部门：${departmentLabel}`,
      `意向岗位：${input.preferredRole}`,
      `作品集 / 链接：${input.portfolio.trim() || '暂无提供'}`,
      `可参与时间：${input.availability.trim()}`,
      `相关经验：${input.experience.trim()}`,
      `个人简介与加入动机：${input.introduction.trim()}`,
      requiresGuardianConsent(input.ageRange)
        ? '监护人同意确认：已确认家长/监护人知情并将按要求配合线下活动监护人同意流程。'
        : '年龄与监护确认：不适用（成年申请人）',
      '隐私与资质声明：已同意隐私保护条款，并知悉协会成员身份不代表自动获得职业赛事媒体证。',
    ].join('\n');
  }

  return [
    '[PGPA Membership Application]',
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Age Range: ${ageMap[input.ageRange].en}`,
    `Preferred Department: ${departmentLabel}`,
    `Preferred Role: ${input.preferredRole}`,
    `Portfolio / Links: ${input.portfolio.trim() || 'Not provided'}`,
    `Availability: ${input.availability.trim()}`,
    `Relevant Experience: ${input.experience.trim()}`,
    `Introduction: ${input.introduction.trim()}`,
    requiresGuardianConsent(input.ageRange)
      ? 'Guardian Consent: Confirmed parental/guardian awareness and consent workflow for in-person youth activities.'
      : 'Guardian Consent: N/A (Adult applicant)',
    'Acknowledgements: Privacy consent confirmed; acknowledged that PGPA membership does not automatically confer professional sports media credentials.',
  ].join('\n');
}
