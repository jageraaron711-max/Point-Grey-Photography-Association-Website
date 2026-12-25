import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CONTACT_DESKS,
  EXTERNAL_LINKS,
  MEDIA_PARTNERS,
  PUBLIC_CONTACT_CONFIG,
  SHOW_PREVIEW_DEMOS,
  UI_COPY,
  t,
} from '../data/siteConfig';
import { DEPARTMENTS_DATA, RECRUITMENT_ROLES } from '../data/institutionalData';
import {
  filterVisibleItems,
  isValidExternalUrl,
  type Language,
} from '../utils/archiveFilter';
import { buildMailtoUrl } from '../utils/emailLinks';

interface ContactViewProps {
  lang: Language;
  onCopySuccess: (message: string) => void;
}

export function ContactView({ lang, onCopySuccess }: ContactViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = UI_COPY.contact;

  const hasRedNotes = isValidExternalUrl(EXTERNAL_LINKS.redNotesUrl);
  const hasInstagram = isValidExternalUrl(EXTERNAL_LINKS.instagramUrl);
  const hasVideo = isValidExternalUrl(EXTERNAL_LINKS.videoChannelUrl);

  const confirmedPartners = filterVisibleItems(MEDIA_PARTNERS, SHOW_PREVIEW_DEMOS).filter((p) =>
    isValidExternalUrl(p.url)
  );

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback handled by state feedback
    }
    setCopiedKey(key);
    onCopySuccess(lang === 'en' ? `Copied ${value}` : `已复制 ${value}`);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-[calc(100vh-140px)]">
      {/* Unified Header Band */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
              {lang === 'zh'
                ? '加入 POINT GREY 青年摄影协会 · 联络与官方渠道'
                : 'POINT GREY PHOTOGRAPHY ASSOCIATION · JOIN & CONTACT'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
              {t(copy.title, lang)}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {t(copy.subtitle, lang)}
            </p>
          </div>

          {/* Quick Section Jump Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => scrollToSection('join')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-white transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>{lang === 'zh' ? '01 · 加入 PGPA 与开放岗位' : '01 · Join PGPA & Open Roles'}</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('desks')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-white transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>{lang === 'zh' ? '02 · 统一联络专席' : '02 · Contact Desks'}</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('channels')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-white transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>{lang === 'zh' ? '03 · 官方渠道与社群' : '03 · Official Channels'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01 / JOIN PGPA — OPEN ROLES, DIRECT EMAIL APPLICATION & SAFEGUARDING
         ===================================================================== */}
      <section
        id="join"
        data-testid="join-section"
        className="scroll-mt-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh'
                ? `01 · 加入 PGPA · 开放招募方向（${RECRUITMENT_ROLES.length} 个岗位）`
                : `01 · JOIN PGPA · OPEN ROLES (${RECRUITMENT_ROLES.length} POSITIONS)`}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh'
                ? '加入温哥华新一代青年视觉新闻团队'
                : 'Join the Next Generation of Visual Journalists'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? '面向大温哥华招募具备热情与责任感的青年记者、体育与活动摄影师、影视摄像师及视觉设计师。成员审核通过后将受邀加入内部工作联络群组。'
                : 'We welcome motivated youth creators across Metro Vancouver in journalism, sports and event photography, videography, and visual design. Approved members receive an invite to our private member group.'}
            </p>
          </div>

          {/* Open Roles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECRUITMENT_ROLES.map((role) => {
              const dept = DEPARTMENTS_DATA.find((d) => d.id === role.departmentId);
              return (
                <article
                  key={role.id}
                  className="p-5 bg-white border border-[#E2E8F0] hover:border-[#0B4F8C] transition-colors space-y-2"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#0B4F8C] font-semibold">
                    {dept ? t(dept.name, lang) : role.departmentId}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                    {t(role.title, lang)}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {t(role.summary, lang)}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Direct Email Application + Youth Safeguarding Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-[#0B1F3F] text-white space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DD3FC]">
                  {lang === 'zh' ? '统一收件邮箱 · 直接邮件申请' : 'UNIFIED INTAKE · DIRECT EMAIL APPLICATION'}
                </p>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {lang === 'zh' ? '发送自我介绍与意向岗位' : 'Apply Directly via Email'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {lang === 'zh'
                    ? '请将您的姓名、意向岗位、作品集链接（如有）与大温地区可参与时间发送至协会统一公开联系邮箱，审核通过后我们将发放入群邀请。'
                    : 'Send your name, preferred role, portfolio link (if any), and availability in Metro Vancouver to our unified public contact address. Approved members are invited into the private member group.'}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoUrl({
                    to: PUBLIC_CONTACT_CONFIG.primaryEmail,
                    subject: lang === 'zh' ? '[PGPA 加入咨询]' : '[PGPA Membership Inquiry]',
                  })}
                  data-keep-light="true"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white text-[#0B1F3F] text-xs font-mono font-semibold hover:bg-slate-100 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0B4F8C]" aria-hidden="true" />
                  <span>{PUBLIC_CONTACT_CONFIG.primaryEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('join-email', PUBLIC_CONTACT_CONFIG.primaryEmail)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-white/25 text-xs font-mono text-white hover:border-[#7DD3FC] transition-colors cursor-pointer"
                >
                  {copiedKey === 'join-email' ? (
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

            <div className="p-6 bg-white border border-[#E2E8F0] space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#0B1F3F]">
                  <ShieldAlert className="w-4 h-4 text-[#0B4F8C]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold">
                    {lang === 'zh' ? '未成年人保护与专业规范' : 'Youth Safeguarding & Ethics'}
                  </h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? 'PGPA 重视每一位青年成员的安全与成长。所有未满 19 岁参与者参与线下拍摄均需监护人知情同意；全体成员须遵守协会行为准则、场馆合规纪律与零 AI 篡改新闻伦理。成为协会成员并不自动授予职业赛事媒体证。'
                    : 'PGPA prioritizes youth safety and responsible journalism. All members under 19 follow guardian-consent procedures for in-person shoots, and every contributor agrees to our Code of Conduct and Editorial Standards. Membership does not automatically confer professional media credentials.'}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-mono">
                <Link to="/policies#safeguarding" className="text-[#0B4F8C] hover:text-[#0B1F3F]">
                  {lang === 'zh' ? '未成年人保护政策 →' : 'Youth Safeguarding Policy →'}
                </Link>
                <Link to="/policies#conduct" className="text-[#0B4F8C] hover:text-[#0B1F3F]">
                  {lang === 'zh' ? '成员行为准则 →' : 'Code of Conduct →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* =====================================================================
            02 / UNIFIED PUBLIC CONTACT DESKS
           ===================================================================== */}
        <section
          id="desks"
          data-testid="contact-desks-section"
          className="scroll-mt-24 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="pb-4 border-b border-[#E2E8F0] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
                {lang === 'zh' ? '02 · 公开联络专席' : `02 · ${copy.emails.kicker}`}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '编辑部、媒体联络与综合事务' : 'Press, Editorial & General Inquiries'}
              </h2>
              <p className="text-sm text-[#475569]">{t(copy.emails.subtitle, lang)}</p>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {t(PUBLIC_CONTACT_CONFIG.organizationEmailStatusNote, lang)}
              </p>
            </div>
            <Link
              to="/policies#corrections"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0B4F8C] hover:text-[#083D6D] shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'zh' ? '事实与署名勘误政策' : 'Corrections Policy'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {CONTACT_DESKS.map((desk) => {
              const copyId = `${desk.id}-${desk.email}`;
              const isCopied = copiedKey === copyId;
              return (
                <div
                  key={desk.id}
                  data-testid={`contact-desk-${desk.id}`}
                  className="border border-[#E2E8F0] rounded-lg p-5 bg-[#F8FAFC] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#0B4F8C] font-semibold">
                      {desk.code}
                      {desk.contactName ? ` · ${desk.contactName}` : ''}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#0B1F3F]">
                      {t(desk.role, lang)}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {t(desk.description, lang)}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-white border border-[#E2E8F0] rounded">
                      <span className="font-mono text-xs text-[#0B1F3F] truncate">
                        {desk.email}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(copyId, desk.email)}
                        aria-label={`Copy ${desk.email}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] hover:text-[#0B1F3F] shrink-0 transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
                            <span className="text-[#0B4F8C] font-medium">
                              {t(copy.emails.copied, lang)}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t(copy.emails.copy, lang)}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={buildMailtoUrl({
                        to: desk.email,
                        subject: t(desk.subjectPreset, lang),
                      })}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono font-medium text-[#0B1F3F] bg-white border border-[#CBD5E1] rounded hover:border-[#0B1F3F] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
                      <span>{t(copy.emails.openMail, lang)}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            03 / OFFICIAL CHANNELS & INVITE-ONLY MEMBER COMMUNITY
           ===================================================================== */}
        <section id="channels" className="scroll-mt-24 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B4F8C] font-semibold">
              {lang === 'zh' ? '03 · 公开渠道与成员社群说明' : `03 · ${copy.channelsHeading.en}`}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '社交平台与内部成员群组' : 'Official Social Channels & Community'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {hasInstagram && (
              <article
                data-testid="club-instagram-card"
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div
                  className="h-1.5 w-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]"
                  aria-hidden="true"
                />

                <div className="p-6 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shrink-0">
                          <Instagram className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <p className="font-mono text-xs font-semibold tracking-wider text-[#C13584]">
                          {copy.instagram.kicker}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('instagram', EXTERNAL_LINKS.instagramHandle)}
                        aria-label={`Copy ${EXTERNAL_LINKS.instagramHandle}`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#64748B] hover:text-[#0B1F3F] cursor-pointer"
                      >
                        {copiedKey === 'instagram' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0B4F8C]" aria-hidden="true" />
                            <span className="text-[#0B4F8C]">{t(copy.emails.copied, lang)}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t(copy.emails.copy, lang)}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F] truncate">
                        {EXTERNAL_LINKS.instagramHandle}
                      </h3>
                      <p className="font-mono text-[11px] text-[#64748B]">
                        instagram.com/pg_photography_club
                      </p>
                    </div>

                    <p className="text-sm text-[#475569] leading-relaxed">
                      {t(copy.instagram.desc, lang)}
                    </p>

                    <p className="text-[11px] text-[#64748B] bg-[#F8FAFC] border-l-2 border-[#CBD5E1] pl-2.5 py-1.5 leading-relaxed">
                      {lang === 'zh'
                        ? '账号沿用说明：该账号保留早期社区/学生摄影社时期注册的 handle，现为独立运作的 PGPA 官方账号，不代表 Point Grey Secondary School 校方。'
                        : 'Handle note: Retains the historical student-club handle from PGPA’s early roots; operated independently of Point Grey Secondary School administration.'}
                    </p>
                  </div>

                  <a
                    href={EXTERNAL_LINKS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-mono font-medium bg-gradient-to-r from-[#E1306C] via-[#C13584] to-[#833AB4] text-white rounded-md hover:opacity-95 transition-opacity"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t(copy.instagram.cta, lang)}</span>
                    </span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}

            {hasRedNotes && (
              <article
                data-testid="club-rednotes-card"
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div className="h-1.5 w-full bg-[#FF2442]" aria-hidden="true" />

                <div className="p-6 flex flex-col justify-between flex-1 space-y-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center px-2 h-8 rounded-lg bg-[#FF2442] text-white font-sans text-xs font-bold tracking-tight shrink-0">
                        小红书
                      </span>
                      <p className="font-mono text-xs font-semibold tracking-wider text-[#FF2442]">
                        {copy.redNotes.kicker}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F]">
                        {t(copy.redNotes.title, lang)}
                      </h3>
                      <p className="font-mono text-[11px] text-[#64748B] truncate">
                        xhslink.cn/m/7B1bQ9fJgbH
                      </p>
                    </div>

                    <p className="text-sm text-[#475569] leading-relaxed">
                      {t(copy.redNotes.desc, lang)}
                    </p>
                  </div>

                  <a
                    href={EXTERNAL_LINKS.redNotesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-mono font-medium bg-[#FF2442] text-white rounded-md hover:bg-[#E01E3A] transition-colors"
                  >
                    <span>{t(copy.redNotes.cta, lang)}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}

            {/* Invite-Only WeChat Community Card (Zero public QR code exposure for youth privacy) */}
            <article
              data-testid="wechat-invite-only-card"
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="h-1.5 w-full bg-emerald-600" aria-hidden="true" />

              <div className="p-6 flex flex-col justify-between flex-1 space-y-5">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                      <Lock className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <p className="font-mono text-xs font-semibold tracking-wider text-emerald-700">
                      {lang === 'zh' ? '成员微信群 · 审核后邀请' : 'WECHAT · INVITE-ONLY'}
                    </p>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F]">
                    {t(copy.wechat.title, lang)}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(copy.wechat.desc, lang)}
                  </p>

                  <p className="text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] rounded p-3 leading-relaxed">
                    {t(copy.wechat.note, lang)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('join')}
                  className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-mono font-semibold bg-[#0B1F3F] text-white rounded-md hover:bg-[#132E5B] transition-colors cursor-pointer"
                >
                  <span>{lang === 'zh' ? '查看上方加入申请方式' : 'View Application Steps Above'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                </button>
              </div>
            </article>

            {hasVideo && (
              <article className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#B89758]">
                    {copy.video.kicker}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                    {t(copy.video.title, lang)}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(copy.video.desc, lang)}
                  </p>
                </div>
                <a
                  href={EXTERNAL_LINKS.videoChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-mono font-medium bg-[#F8FAFC] text-[#0B1F3F] border border-[#CBD5E1] rounded-md hover:border-[#0B1F3F] transition-colors"
                >
                  <span>{t(copy.video.cta, lang)}</span>
                  <ExternalLink className="w-4 h-4 shrink-0 text-[#0B4F8C]" aria-hidden="true" />
                </a>
              </article>
            )}
          </div>
        </section>

        {/* MEDIA PARTNER BANNER */}
        {confirmedPartners.map((partner) => (
          <section
            key={partner.id}
            data-testid={`contact-partner-${partner.id}`}
            className="bg-[#07152D] text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            <div className="flex items-center gap-4 sm:gap-5">
              {partner.logoUrl && (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-black border border-white/15 shrink-0 flex items-center justify-center">
                  <img
                    src={partner.logoUrl}
                    alt={`${partner.name} Logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div className="space-y-1 min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B89758]">
                  {t(partner.role, lang)} · {partner.handle}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                  {partner.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">{t(partner.description, lang)}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {partner.websiteUrl && isValidExternalUrl(partner.websiteUrl) && (
                <a
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-keep-light="true"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono font-semibold bg-white text-[#0B1F3F] rounded-md hover:bg-slate-100 whitespace-nowrap transition-colors"
                >
                  <span>{partner.websiteLabel || partner.websiteUrl}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-semibold bg-white/10 text-white border border-white/25 rounded-md hover:bg-white/20 whitespace-nowrap transition-colors"
              >
                <span>{partner.handle}</span>
                <ArrowUpRight className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
