import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterCoverageOrganizations,
  filterEquipmentShowcase,
  filterInstitutionalActivities,
  formatJoinApplicationEmail,
  getActiveHeroImages,
  getNextHeroIndex,
  requiresGuardianConsent,
  resolveActivityState,
  validateJoinApplication,
  type CoverageOrganization,
  type EquipmentShowcaseItem,
  type HeroImageConfig,
  type InstitutionalActivity,
  type JoinApplicationInput,
} from './institutional';

test('getActiveHeroImages filters disabled or empty entries and getNextHeroIndex wraps', () => {
  const heroes: HeroImageConfig[] = [
    {
      id: 'h1',
      enabled: true,
      imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
      objectPosition: 'center 38%',
      alt: { en: 'BC Lions', zh: 'BC Lions' },
      title: { en: 'BC Lions', zh: 'BC Lions' },
      event: { en: 'CFL', zh: 'CFL' },
      date: '2026-10-09',
      venue: { en: 'BC Place', zh: 'BC Place' },
      credit: 'Aaron Peng',
      categoryLabel: { en: 'Sports', zh: '体育' },
    },
    {
      id: 'h2',
      enabled: false,
      imageUrl: '/assets/disabled.jpg',
      objectPosition: 'center',
      alt: { en: 'Disabled', zh: '禁用' },
      title: { en: 'Disabled', zh: '禁用' },
      event: { en: 'Event', zh: '活动' },
      date: '2026-01-01',
      venue: { en: 'Venue', zh: '场馆' },
      credit: 'Aaron Peng',
      categoryLabel: { en: 'Sports', zh: '体育' },
    },
  ];

  const active = getActiveHeroImages(heroes);
  assert.equal(active.length, 1);
  assert.equal(active[0].id, 'h1');
  assert.equal(getNextHeroIndex(0, 3, -1), 2);
  assert.equal(getNextHeroIndex(2, 3, 1), 0);
});

test('filterCoverageOrganizations excludes occasional coverage from default all view unless requested', () => {
  const orgs: CoverageOrganization[] = [
    {
      id: 'bc-lions',
      tier: 'major-pro',
      name: { en: 'BC Lions', zh: 'BC Lions' },
      leagueOrCategory: { en: 'CFL', zh: 'CFL' },
      sportOrEventType: { en: 'Canadian Football', zh: '加拿大橄榄球' },
      editorialFocus: { en: 'Sideline photojournalism', zh: '边线新闻摄影' },
      status: 'covered',
    },
    {
      id: 'vancouver-fc',
      tier: 'major-pro',
      name: { en: 'Vancouver FC', zh: 'Vancouver FC' },
      leagueOrCategory: { en: 'CPL', zh: 'CPL' },
      sportOrEventType: { en: 'Soccer', zh: '足球' },
      editorialFocus: { en: 'Matchday editorial coverage', zh: '比赛日纪实报道' },
      status: 'planned',
    },
    {
      id: 'community-rugby',
      tier: 'occasional',
      name: { en: 'Community Rugby', zh: '社区橄榄球' },
      leagueOrCategory: { en: 'Occasional', zh: '不定期报道' },
      sportOrEventType: { en: 'Rugby', zh: '英式橄榄球' },
      editorialFocus: { en: 'Occasional community coverage', zh: '不定期社区记录' },
      status: 'planned',
    },
  ];

  assert.equal(filterCoverageOrganizations(orgs, 'all', 'all', false).length, 2);
  assert.equal(filterCoverageOrganizations(orgs, 'all', 'all', true).length, 3);
  assert.equal(filterCoverageOrganizations(orgs, 'occasional', 'all').length, 1);
  assert.equal(filterCoverageOrganizations(orgs, 'major-pro', 'planned').length, 1);
});

test('filterEquipmentShowcase filters by category, ownershipStatus, and search query', () => {
  const items: EquipmentShowcaseItem[] = [
    {
      id: 'a7r6',
      code: 'CAM-01',
      name: { en: 'Sony A7R VI', zh: 'Sony A7R VI' },
      brand: 'Sony',
      model: 'A7R VI',
      category: 'camera-bodies',
      specs: [{ en: 'Full-Frame E-Mount', zh: '全画幅 E 卡口' }],
      primaryUse: { en: 'Sports stills', zh: '体育平面' },
      ownershipStatus: 'member-owned',
      mountOrSystem: { en: 'Sony Alpha', zh: 'Sony Alpha' },
    },
    {
      id: 'fx3-planned',
      code: 'CIN-01',
      name: { en: 'Cinema Line System', zh: '电影机系统' },
      brand: 'Sony',
      model: 'Cinema Line',
      category: 'cinema-cameras',
      specs: [{ en: 'Planned documentary acquisition', zh: '计划采购纪实电影机' }],
      primaryUse: { en: 'Documentaries', zh: '纪录片制作' },
      ownershipStatus: 'planned',
      mountOrSystem: { en: 'Sony Cinema Line', zh: 'Sony Cinema Line' },
    },
  ];

  assert.equal(filterEquipmentShowcase(items, 'all', 'member-owned', '').length, 1);
  assert.equal(filterEquipmentShowcase(items, 'cinema-cameras', 'planned', 'cinema').length, 1);
  assert.equal(filterEquipmentShowcase(items, 'lenses', 'all', '').length, 0);
});

test('resolveActivityState handles America/Vancouver auto-expiry, tentative schedules, and manual overrides', () => {
  const referenceNow = new Date('2026-12-21T12:00:00-08:00');
  const pastUnconfirmedOuting: InstitutionalActivity = {
    id: 'a-past',
    status: 'upcoming',
    startAtIso: '2026-12-14T07:30:00-08:00',
    endAtIso: '2026-12-14T11:30:00-08:00',
    category: 'outings',
    title: { en: 'Winter Outing', zh: '冬日外拍' },
    date: '2026-12-14 · 07:30 PST',
    location: { en: 'Vancouver', zh: '温哥华' },
    description: { en: 'Outing', zh: '外拍' },
    organizer: { en: 'PGPA', zh: 'PGPA' },
    registrationStatus: { en: 'Open', zh: '开放报名' },
    participationRequirements: { en: 'Members', zh: '成员' },
  };

  const tentativeFuture: InstitutionalActivity = {
    id: 'a-tentative',
    status: 'upcoming',
    scheduleConfirmed: false,
    startAtIso: '2027-01-18T14:00:00-08:00',
    endAtIso: '2027-01-18T17:00:00-08:00',
    category: 'workshops',
    title: { en: 'Sideline Workshop', zh: '赛场工作坊' },
    date: '2027-01-18 (Tentative)',
    location: { en: 'Vancouver', zh: '温哥华' },
    description: { en: 'Workshop', zh: '工作坊' },
    organizer: { en: 'PGPA', zh: 'PGPA' },
    registrationStatus: { en: 'Tentative', zh: '待确认' },
    participationRequirements: { en: 'Open to youth', zh: '面向青年开放' },
  };

  const confirmedFuture: InstitutionalActivity = {
    ...tentativeFuture,
    id: 'a-confirmed',
    scheduleConfirmed: true,
  };

  const cancelledOverride: InstitutionalActivity = {
    ...confirmedFuture,
    id: 'a-cancelled',
    manualStatusOverride: 'cancelled',
  };

  const completedManual: InstitutionalActivity = {
    id: 'a-completed',
    status: 'completed',
    category: 'outings',
    title: { en: 'Autumn Outing', zh: '秋季外拍' },
    date: '2026-11-02',
    location: { en: 'Vancouver', zh: '温哥华' },
    description: { en: 'Completed outing', zh: '已完成外拍' },
    organizer: { en: 'PGPA', zh: 'PGPA' },
    registrationStatus: { en: 'Completed', zh: '已结束' },
    participationRequirements: { en: 'Members', zh: '协会成员' },
  };

  // Past event transitions to 'past' (NOT 'completed') and closes RSVP
  const pastState = resolveActivityState(pastUnconfirmedOuting, referenceNow);
  assert.equal(pastState.effectiveStatus, 'past');
  assert.equal(pastState.rsvpOpen, false);
  assert.equal(pastState.autoClosedByDeadline, true);

  // Tentative future stays 'upcoming' with isTentative=true and RSVP held
  const tentativeState = resolveActivityState(tentativeFuture, referenceNow);
  assert.equal(tentativeState.effectiveStatus, 'upcoming');
  assert.equal(tentativeState.isTentative, true);
  assert.equal(tentativeState.rsvpOpen, false);

  // Confirmed future opens RSVP
  const confirmedState = resolveActivityState(confirmedFuture, referenceNow);
  assert.equal(confirmedState.effectiveStatus, 'upcoming');
  assert.equal(confirmedState.rsvpOpen, true);

  // Manual override takes priority over time logic
  const cancelledState = resolveActivityState(cancelledOverride, referenceNow);
  assert.equal(cancelledState.effectiveStatus, 'cancelled');
  assert.equal(cancelledState.rsvpOpen, false);

  const acts = [pastUnconfirmedOuting, tentativeFuture, completedManual, cancelledOverride];
  assert.equal(filterInstitutionalActivities(acts, 'past', 'all', referenceNow).length, 1);
  assert.equal(filterInstitutionalActivities(acts, 'upcoming', 'all', referenceNow).length, 1);
  assert.equal(filterInstitutionalActivities(acts, 'completed', 'outings', referenceNow).length, 1);
  assert.equal(filterInstitutionalActivities(acts, 'cancelled', 'all', referenceNow).length, 1);
});

test('validateJoinApplication enforces guardian consent for minors and credential disclaimer', () => {
  assert.equal(requiresGuardianConsent('under-16'), true);
  assert.equal(requiresGuardianConsent('16-18'), true);
  assert.equal(requiresGuardianConsent('19-22'), false);

  const minorInvalid: JoinApplicationInput = {
    name: 'Alex Chen',
    email: 'alex@example.com',
    ageRange: '16-18',
    preferredDepartment: 'photography',
    preferredRole: 'Sports Photographer',
    experience: 'Two seasons photographing high school soccer and basketball.',
    portfolio: 'https://example.com/alex',
    availability: 'Weekends in Vancouver',
    introduction: 'I want to grow my sports photojournalism skills with PGPA.',
    guardianConsentConfirmed: false,
    privacyConsent: true,
    credentialDisclaimerAccepted: false,
  };

  const invalidResult = validateJoinApplication(minorInvalid);
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.guardianConsentConfirmed);
  assert.ok(invalidResult.errors.credentialDisclaimerAccepted);

  const validInput: JoinApplicationInput = {
    ...minorInvalid,
    guardianConsentConfirmed: true,
    credentialDisclaimerAccepted: true,
  };
  const validResult = validateJoinApplication(validInput);
  assert.equal(validResult.valid, true);

  const emailBody = formatJoinApplicationEmail(validInput, 'Photography Department', 'en');
  assert.match(emailBody, /Alex Chen/);
  assert.match(emailBody, /Sports Photographer/);
  assert.match(emailBody, /does not automatically confer professional sports media credentials/);
});
