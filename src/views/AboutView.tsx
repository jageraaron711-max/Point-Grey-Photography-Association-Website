import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { EXTERNAL_LINKS, t } from '../data/siteConfig';
import {
  DEPARTMENTS_DATA,
  GOVERNANCE_OVERSIGHT,
  INSTITUTIONAL_IDENTITY,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';

interface AboutViewProps {
  lang: Language;
}

export function AboutView({ lang }: AboutViewProps) {
  const sectionAnchors = [
    { id: 'overview', label: { en: 'About PGPA', zh: '关于协会' } },
    { id: 'mission', label: { en: 'Mission & History', zh: '使命与历程' } },
    { id: 'leadership', label: { en: 'Leadership & Team', zh: '领导与团队' } },
    { id: 'governance', label: { en: 'Governance', zh: '治理架构' } },
    { id: 'departments', label: { en: 'Departments', zh: '六大部门' } },
    { id: 'standards', label: { en: 'Editorial Standards', zh: '编辑标准' } },
  ];

  return (
    <div className="bg-white">
      {/* Page Masthead */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? '关于 POINT GREY 青年摄影协会 · 机构简介与治理架构'
              : 'ABOUT POINT GREY PHOTOGRAPHY ASSOCIATION · INSTITUTIONAL PROFILE'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl leading-tight">
            {lang === 'zh'
              ? '独立、非营利使命的温哥华青年视觉新闻媒体机构'
              : 'Independent, Youth-Led Visual Media in Vancouver, British Columbia'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph1, lang)}{' '}
            {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph2, lang)}
          </p>

          {/* On-page Jump Navigation */}
          <nav
            aria-label="About page sections"
            className="pt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 font-mono text-xs text-slate-200"
          >
            {sectionAnchors.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[#7DD3FC] transition-colors"
              >
                {t(item.label, lang)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 1. Official Introduction & Institutional Independence */}
      <section id="overview" className="scroll-mt-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '01 · 官方机构介绍' : '01 · OFFICIAL INTRODUCTION'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '关于 PGPA' : 'About PGPA'}
            </h2>
            <p className="font-mono text-xs text-[#64748B]">
              {INSTITUTIONAL_IDENTITY.officialName} ({INSTITUTIONAL_IDENTITY.abbreviation})
              <br />
              {INSTITUTIONAL_IDENTITY.chineseName}
              <br />
              {t(INSTITUTIONAL_IDENTITY.headquarters, lang)}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-[#475569] leading-relaxed">
            <p className="text-[#0B1F3F] font-medium">
              {t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph1, lang)}
            </p>
            <p>{t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph2, lang)}</p>
            <p>{t(INSTITUTIONAL_IDENTITY.officialIntro.paragraph3, lang)}</p>

            {/* Dual-Website Architecture Explanation */}
            <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#0B1F3F] font-semibold">
                {lang === 'zh' ? '双网站机构架构' : 'DUAL-WEBSITE ARCHITECTURE'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <p className="font-semibold text-[#0B1F3F]">
                    {lang === 'zh' ? 'PGPA 官方网站（本平台）' : 'PGPA Official Website (This Site)'}
                  </p>
                  <p className="text-[#475569]">
                    {lang === 'zh'
                      ? '承载机构介绍、组织治理、报道方向、专业设备展示、协会活动、PGPA Academy、媒体合作与青年招募。'
                      : 'Institutional identity, governance structure, coverage scope, equipment capabilities, activities, Academy, media relations, and recruitment.'}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-[#0B1F3F]">
                    {lang === 'zh' ? 'PGPA Visual Newsroom（独立新闻平台）' : 'PGPA Visual Newsroom (Standalone Platform)'}
                  </p>
                  <p className="text-[#475569]">
                    {lang === 'zh'
                      ? '独立发布完整体育赛事新闻报道、现场照片图集、人物采访与纪实影视作品。'
                      : 'Dedicated journalism platform publishing full articles, match reports, photo galleries, interviews, and documentary visual stories.'}
                  </p>
                  <a
                    href={EXTERNAL_LINKS.pgNewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#00B4D8] hover:text-[#0B1F3F] pt-1"
                  >
                    <span>pgpavisualnewsroom.netlify.app</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission & History + Legal Standing Disclosures */}
      <section id="mission" className="scroll-mt-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '02 · 协会使命' : '02 · OUR MISSION'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '记录本地体育，赋能新一代视觉记者' : 'Document Local Sports & Empower Youth Journalists'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '我们致力于以专业新闻标准记录大温哥华职业、大学及中学体育赛事与大型青年公共活动，同时为热爱摄影、新闻采写与影视制作的青年提供系统化培训、伦理规范引导与真实一线实践平台。'
                : 'PGPA bridges the gap between student passion and professional visual journalism. By upholding strict documentary ethics, venue discipline, and peer-driven education, we give young creators structured pathways into sports photojournalism, editorial storytelling, and filmmaking.'}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B89758] font-semibold">
              {lang === 'zh' ? '03 · 发展历程与独立声明' : '03 · OUR HISTORY & INDEPENDENCE'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '从社区青年摄影实践升级为独立视觉媒体' : 'Truthful Roots, Independent Institutional Future'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {t(INSTITUTIONAL_IDENTITY.schoolIndependenceDisclosure, lang)}
            </p>
            <div className="p-4 bg-white border border-[#E2E8F0] space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#0B1F3F] font-semibold">
                {lang === 'zh' ? 'BC 省非营利注册筹备说明' : 'BC NON-PROFIT REGISTRATION STATUS'}
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                {t(INSTITUTIONAL_IDENTITY.statusDisclosure, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership & Team */}
      <section id="leadership" className="scroll-mt-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '04 · 核心领导与团队' : '04 · LEADERSHIP & OUR TEAM'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '已确认管理层与精简组建现状' : 'Verified Executive Leadership & Transparent Team Structure'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? 'PGPA 坚持严格的信息透明原则：本页仅列出已正式确认的核心管理成员。其余部门负责人及理事席位正处于筹备任命阶段，绝不虚构任何未确认人员名单或虚拟简介。'
                : 'PGPA maintains strict transparency in institutional reporting: only verified executive leadership is listed publicly. Remaining department heads and Board appointments are transparently marked as pending confirmation.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Confirmed Executive Card */}
            <div className="lg:col-span-6 border border-[#0B1F3F] bg-white p-7 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded bg-[#0B1F3F] text-white font-serif font-bold text-xl flex items-center justify-center shrink-0">
                  {GOVERNANCE_OVERSIGHT.executiveLead.initials}
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#00B4D8] font-semibold">
                    {lang === 'zh' ? '已确认核心负责人 · CONFIRMED' : 'CONFIRMED EXECUTIVE LEADERSHIP'}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                    {GOVERNANCE_OVERSIGHT.executiveLead.name}
                  </h3>
                  <p className="font-mono text-xs text-[#475569]">
                    {t(GOVERNANCE_OVERSIGHT.executiveLead.titles, lang)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">
                {t(GOVERNANCE_OVERSIGHT.executiveLead.bio, lang)}
              </p>

              <div className="pt-4 border-t border-[#E2E8F0] space-y-2 text-xs">
                <p className="font-semibold text-[#0B1F3F]">
                  {t(GOVERNANCE_OVERSIGHT.executiveLead.directDepartments, lang)}
                </p>
                <a
                  href={`mailto:${GOVERNANCE_OVERSIGHT.executiveLead.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[#0B1F3F] hover:text-[#00B4D8]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                  <span>{GOVERNANCE_OVERSIGHT.executiveLead.email}</span>
                </a>
              </div>
            </div>

            {/* Lean Founding Stage & Pending Appointments */}
            <div className="lg:col-span-6 border border-[#E2E8F0] bg-[#F8FAFC] p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B89758] font-semibold">
                  {lang === 'zh' ? '团队扩充与岗位开放' : 'EXPANDING TEAM · OPEN APPOINTMENTS'}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                  {lang === 'zh' ? '正在招募大温哥华青年骨干' : 'Recruiting Youth Contributors & Department Leads'}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? '随着协会向独立非营利视觉媒体机构升级，我们正在面向大温哥华招募影视制作部、青年发展部、技术与设计部的核心骨干以及各方向青年摄影师、记者与剪辑师。'
                    : 'As PGPA formalizes its institutional operations in Vancouver, we are actively welcoming applications across journalism, sports and event photography, filmmaking, design, web engineering, and future departmental leadership.'}
                </p>
              </div>
              <div>
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors"
                >
                  <span>{lang === 'zh' ? '查看开放岗位并申请加入' : 'View Open Roles & Apply'}</span>
                  <ArrowRight className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Governance & 6-Department Organizational Structure */}
      <section id="governance" className="scroll-mt-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {/* Governance Tier */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '05 · 组织治理结构' : '05 · GOVERNANCE OVERSIGHT'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '理事会监督与执行体系' : 'Board Oversight & Executive Accountability'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E2E8F0] p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B89758] font-semibold">
                    {lang === 'zh' ? '治理层 · TIER 1' : 'GOVERNANCE TIER'}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 border border-[#E2E8F0] text-[#64748B]">
                    {lang === 'zh' ? '筹建中' : 'IN FORMATION'}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                  {t(GOVERNANCE_OVERSIGHT.boardTitle, lang)}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {t(GOVERNANCE_OVERSIGHT.boardMandate, lang)}
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#00B4D8] font-semibold">
                    {lang === 'zh' ? '执行与总编层 · TIER 2' : 'EXECUTIVE & EDITORIAL TIER'}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 bg-[#0B1F3F] text-white">
                    {lang === 'zh' ? '已确认' : 'ACTIVE'}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                  {GOVERNANCE_OVERSIGHT.executiveLead.name} —{' '}
                  {t(GOVERNANCE_OVERSIGHT.executiveLead.titles, lang)}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? '主持协会日常运营、新闻编辑终审与对外机构关系，目前直接分管编辑部、摄影部与媒体关系部，并筹备各职能部门建设。'
                    : 'Directs daily operations, newsroom publication standards, and official external communications, directly overseeing Editorial, Photography, and Media Relations.'}
                </p>
              </div>
            </div>
          </div>

          {/* 6 Departments */}
          <div id="departments" className="scroll-mt-20 space-y-6">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '06 · 六大核心职能部门' : '06 · ORGANIZATIONAL DEPARTMENTS'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '部门职责与分工体系' : 'Six Operational Departments'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEPARTMENTS_DATA.map((dept) => (
                <div
                  key={dept.id}
                  className="bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-[#00B4D8] font-semibold">{dept.code}</span>
                      <span className={dept.isExecutiveManaged ? 'text-[#0B1F3F] font-semibold' : 'text-[#64748B]'}>
                        {dept.leadName
                          ? dept.leadName
                          : lang === 'zh'
                            ? '待确认任命'
                            : 'Pending Confirmation'}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                      {t(dept.name, lang)}
                    </h3>
                    <p className="font-mono text-[11px] text-[#64748B]">
                      {t(dept.leadTitle, lang)}
                    </p>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {t(dept.mandate, lang)}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-[#E2E8F0] space-y-1.5 text-xs text-[#475569]">
                    {dept.responsibilities.map((r, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#00B4D8] font-mono">·</span>
                        <span>{t(r, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Editorial Standards Summary + Contact Links */}
      <section id="standards" className="scroll-mt-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '07 · 采编准则与政策框架' : '07 · EDITORIAL STANDARDS & POLICIES'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '新闻公信力、真实性与未成年人保护' : 'Journalistic Integrity, Ethics & Youth Safeguarding'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? 'PGPA 的所有采编与制作工作均遵循编辑独立、新闻影像零 AI 篡改、透明署名、及时勘误以及未成年人安全保护八大核心制度框架。'
                : 'Every PGPA assignment adheres to strict editorial independence, zero generative-AI manipulation in news photography, transparent attribution, prompt corrections, and youth safeguarding protocols.'}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/policies"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                <span>{lang === 'zh' ? '阅读全部 8 项制度政策' : 'Read All 8 Institutional Policies'}</span>
              </Link>
              <Link
                to="/press"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#E2E8F0] text-sm font-semibold text-[#0B1F3F] hover:border-[#0B1F3F] transition-colors"
              >
                <span>{lang === 'zh' ? '前往媒体与公关中心' : 'Press & Media Desk'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] p-6 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#0B1F3F] font-semibold">
              {lang === 'zh' ? '直接联络协会' : 'INSTITUTIONAL CONTACT'}
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '如需就赛事报道、机构合作、媒体资质或青年事务联系 PGPA，请直接致函或访问官方联络页。'
                : 'For institutional inquiries, accreditation verification, event invitations, or community partnerships, reach us directly.'}
            </p>
            <a
              href={`mailto:${INSTITUTIONAL_IDENTITY.primaryContactEmail}`}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#0B1F3F] hover:text-[#00B4D8]"
            >
              <Mail className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
              <span>{INSTITUTIONAL_IDENTITY.primaryContactEmail}</span>
            </a>
            <div className="pt-2">
              <Link
                to="/contact"
                className="text-xs font-mono text-[#00B4D8] hover:text-[#0B1F3F] transition-colors"
              >
                {lang === 'zh' ? '查看官方社交渠道与微信社群 →' : 'Official Social Channels & Contact Page →'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
