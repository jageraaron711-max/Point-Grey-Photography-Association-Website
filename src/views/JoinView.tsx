import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Mail, ShieldAlert } from 'lucide-react';
import { t } from '../data/siteConfig';
import {
  DEPARTMENTS_DATA,
  INSTITUTIONAL_IDENTITY,
  RECRUITMENT_ROLES,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';
import {
  formatJoinApplicationEmail,
  requiresGuardianConsent,
  validateJoinApplication,
  type AgeRangeOption,
  type DepartmentId,
  type JoinApplicationInput,
  type JoinValidationResult,
} from '../utils/institutional';

interface JoinViewProps {
  lang: Language;
}

export function JoinView({ lang }: JoinViewProps) {
  const [form, setForm] = useState<JoinApplicationInput>({
    name: '',
    email: '',
    ageRange: '16-18',
    preferredDepartment: 'photography',
    preferredRole: RECRUITMENT_ROLES[2]?.title.en ?? 'Sports Photographer',
    experience: '',
    portfolio: '',
    availability: '',
    introduction: '',
    guardianConsentConfirmed: false,
    privacyConsent: false,
    credentialDisclaimerAccepted: false,
  });

  const [errors, setErrors] = useState<JoinValidationResult['errors']>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isMinor = requiresGuardianConsent(form.ageRange);

  const handleSelectRoleCard = (roleTitle: string, departmentId: DepartmentId) => {
    setForm((prev) => ({
      ...prev,
      preferredRole: roleTitle,
      preferredDepartment: departmentId,
    }));
    const formEl = document.getElementById('join-application-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateJoinApplication(form);
    setErrors(result.errors);
    if (!result.valid) {
      setPreparedSummary(null);
      return;
    }

    const dept = DEPARTMENTS_DATA.find((d) => d.id === form.preferredDepartment);
    const deptLabel = dept ? t(dept.name, lang) : form.preferredDepartment;
    const summary = formatJoinApplicationEmail(form, deptLabel, lang);
    setPreparedSummary(summary);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = preparedSummary
    ? `mailto:${INSTITUTIONAL_IDENTITY.primaryContactEmail}?subject=${encodeURIComponent(
        lang === 'zh'
          ? `[PGPA 加入申请] ${form.name.trim()} — ${form.preferredRole}`
          : `[PGPA Membership Application] ${form.name.trim()} — ${form.preferredRole}`
      )}&body=${encodeURIComponent(preparedSummary)}`
    : '';

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? '加入 POINT GREY 青年摄影协会 · 青年招募'
              : 'JOIN POINT GREY PHOTOGRAPHY ASSOCIATION · YOUTH RECRUITMENT'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl">
            {lang === 'zh'
              ? '加入温哥华新一代青年视觉新闻团队'
              : 'Join the Next Generation of Visual Journalists'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {lang === 'zh'
              ? '我们面向大温哥华招募具备热情与责任感的青年记者、体育与活动摄影师、图片编辑、影视摄像、剪辑师、平面设计师、社媒运营及网站开发者。点击下方意向岗位即可快速填入申请表单。'
              : 'PGPA welcomes motivated youth creators across Metro Vancouver in journalism, sports and event photography, filmmaking, editing, design, social media, and web development. Select any role below to begin your application.'}
          </p>
        </div>
      </section>

      {/* Open Roles Grid (All 11 Roles from Section 14) */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh' ? '01 · 开放招募岗位（11 个方向）' : '01 · OPEN ROLES (11 POSITIONS)'}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '选择您的专业兴趣与意向部门' : 'Explore Roles Across Six Departments'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECRUITMENT_ROLES.map((role) => {
              const dept = DEPARTMENTS_DATA.find((d) => d.id === role.departmentId);
              const isSelected = form.preferredRole === role.title.en;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleSelectRoleCard(role.title.en, role.departmentId)}
                  className={`text-left p-5 bg-white border transition-colors flex flex-col justify-between space-y-3 cursor-pointer ${
                    isSelected
                      ? 'border-[#0B1F3F] ring-1 ring-[#0B1F3F]'
                      : 'border-[#E2E8F0] hover:border-[#0B1F3F]'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#00B4D8] font-semibold">
                      {dept ? t(dept.name, lang) : role.departmentId}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                      {t(role.title, lang)}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {t(role.summary, lang)}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#0B1F3F] font-semibold pt-2 border-t border-[#E2E8F0]">
                    {isSelected
                      ? lang === 'zh'
                        ? '已选定为意向岗位 ✓'
                        : 'Selected in Application ✓'
                      : lang === 'zh'
                        ? '选择此岗位申请 →'
                        : 'Apply for this role →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Validated Application Form */}
      <section id="join-application-form" className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
                {lang === 'zh' ? '02 · 在线申请表单' : '02 · APPLICATION FORM'}
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '填写您的加入申请资料' : 'Prepare Your PGPA Application'}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? '本表单在本地校验填写内容后，为您生成标准化申请邮件草稿，直接发送至协会审核专席（jageraaron711@gmail.com），避免在公开网页存储未成年人个人敏感信息。'
                  : 'To protect youth applicant privacy, this form validates your details locally and generates a structured application email ready to dispatch directly to PGPA leadership (jageraaron711@gmail.com).'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="join-name" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '姓名 *' : 'Full Name *'}
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder={lang === 'zh' ? '您的真实姓名或常用署名' : 'Your full name'}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{t(errors.name, lang)}</p>}
                </div>

                <div>
                  <label htmlFor="join-email" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '电子邮箱 *' : 'Email Address *'}
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{t(errors.email, lang)}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="join-age" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '年龄段 *' : 'Age Range *'}
                  </label>
                  <select
                    id="join-age"
                    value={form.ageRange}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, ageRange: e.target.value as AgeRangeOption }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  >
                    <option value="under-16">{lang === 'zh' ? '16 岁以下' : 'Under 16'}</option>
                    <option value="16-18">{lang === 'zh' ? '16–18 岁' : '16–18'}</option>
                    <option value="19-22">{lang === 'zh' ? '19–22 岁' : '19–22'}</option>
                    <option value="23-plus">{lang === 'zh' ? '23 岁及以上' : '23+'}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="join-dept" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '意向部门 *' : 'Preferred Department *'}
                  </label>
                  <select
                    id="join-dept"
                    value={form.preferredDepartment}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        preferredDepartment: e.target.value as DepartmentId,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  >
                    {DEPARTMENTS_DATA.map((d) => (
                      <option key={d.id} value={d.id}>
                        {t(d.name, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="join-role" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '意向岗位 *' : 'Preferred Role *'}
                  </label>
                  <select
                    id="join-role"
                    value={form.preferredRole}
                    onChange={(e) => setForm((p) => ({ ...p, preferredRole: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  >
                    {RECRUITMENT_ROLES.map((r) => (
                      <option key={r.id} value={r.title.en}>
                        {t(r.title, lang)}
                      </option>
                    ))}
                  </select>
                  {errors.preferredRole && (
                    <p className="text-xs text-red-600 mt-1">{t(errors.preferredRole, lang)}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="join-portfolio" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '作品集 / 个人主页 / 社媒链接（选填）' : 'Portfolio / Links (Optional)'}
                  </label>
                  <input
                    id="join-portfolio"
                    type="text"
                    value={form.portfolio}
                    onChange={(e) => setForm((p) => ({ ...p, portfolio: e.target.value }))}
                    placeholder="https://... or @handle"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  />
                </div>

                <div>
                  <label htmlFor="join-availability" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                    {lang === 'zh' ? '大温哥华可参与时间 *' : 'Availability in Metro Vancouver *'}
                  </label>
                  <input
                    id="join-availability"
                    type="text"
                    value={form.availability}
                    onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value }))}
                    placeholder={
                      lang === 'zh'
                        ? '例如：周末全天及周五晚间'
                        : 'e.g., Weekends & Friday evenings'
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                  />
                  {errors.availability && (
                    <p className="text-xs text-red-600 mt-1">{t(errors.availability, lang)}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="join-experience" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                  {lang === 'zh' ? '相关摄影 / 新闻 / 制作经验与自备器材（如有）*' : 'Experience & Equipment Background *'}
                </label>
                <textarea
                  id="join-experience"
                  rows={3}
                  value={form.experience}
                  onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                  placeholder={
                    lang === 'zh'
                      ? '请简述您的拍摄、写作、剪辑或设计经历（零基础青年亦欢迎说明学习意愿）'
                      : 'Briefly describe your photography, writing, video, or design background (motivated beginners are welcome).'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                />
                {errors.experience && (
                  <p className="text-xs text-red-600 mt-1">{t(errors.experience, lang)}</p>
                )}
              </div>

              <div>
                <label htmlFor="join-intro" className="block text-xs font-mono uppercase tracking-wider text-[#0B1F3F] font-semibold mb-1.5">
                  {lang === 'zh' ? '简短自我介绍与希望加入 PGPA 的原因 *' : 'Short Introduction & Motivation *'}
                </label>
                <textarea
                  id="join-intro"
                  rows={3}
                  value={form.introduction}
                  onChange={(e) => setForm((p) => ({ ...p, introduction: e.target.value }))}
                  placeholder={
                    lang === 'zh'
                      ? '告诉我们您最希望记录哪些体育或青年活动，以及希望在 PGPA 获得什么成长'
                      : 'Tell us what stories you want to cover and how you hope to contribute to PGPA.'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded bg-white text-[#0B1F3F] focus:outline-none focus:border-[#0B1F3F]"
                />
                {errors.introduction && (
                  <p className="text-xs text-red-600 mt-1">{t(errors.introduction, lang)}</p>
                )}
              </div>

              {/* Mandatory Consents & Safeguards */}
              <div className="space-y-3 p-5 bg-[#F8FAFC] border border-[#E2E8F0]">
                {isMinor && (
                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-[#0B1F3F] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.guardianConsentConfirmed}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, guardianConsentConfirmed: e.target.checked }))
                        }
                        className="mt-0.5 accent-[#0B1F3F]"
                      />
                      <span>
                        <strong>{lang === 'zh' ? '未成年人监护人同意（未满 19 岁必选）：' : 'Parental / Guardian Consent (Required Under 19): '}</strong>
                        {lang === 'zh'
                          ? '本人确认家长或法定监护人知晓本次申请，并将配合 PGPA 未成年人保护政策完成线下外拍与晚间活动的监护人确认。'
                          : 'I confirm my parent or legal guardian is aware of this application and will complete PGPA’s guardian consent workflow prior to in-person assignments.'}
                      </span>
                    </label>
                    {errors.guardianConsentConfirmed && (
                      <p className="text-xs text-red-600 mt-1 pl-6">
                        {t(errors.guardianConsentConfirmed, lang)}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.privacyConsent}
                      onChange={(e) => setForm((p) => ({ ...p, privacyConsent: e.target.checked }))}
                      className="mt-0.5 accent-[#0B1F3F]"
                    />
                    <span>
                      {lang === 'zh'
                        ? '我同意上述信息仅用于 PGPA 成员招募审核，并已阅知协会隐私保护政策。'
                        : 'I consent to PGPA reviewing these details solely for membership onboarding in accordance with the PGPA Privacy Policy.'}
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p className="text-xs text-red-600 mt-1 pl-6">{t(errors.privacyConsent, lang)}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.credentialDisclaimerAccepted}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, credentialDisclaimerAccepted: e.target.checked }))
                      }
                      className="mt-0.5 accent-[#0B1F3F]"
                    />
                    <span>
                      {lang === 'zh'
                        ? '我知悉并理解：成为 PGPA 成员并不自动授予职业体育联赛媒体证；所有赛事媒体资质均由各主办方独立审批并按编辑任务指派。'
                        : 'I understand that PGPA membership does not automatically grant professional sports media credentials; all venue credentials remain subject to host approval and editorial assignment.'}
                    </span>
                  </label>
                  {errors.credentialDisclaimerAccepted && (
                    <p className="text-xs text-red-600 mt-1 pl-6">
                      {t(errors.credentialDisclaimerAccepted, lang)}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                data-testid="join-prepare-submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                <span>
                  {lang === 'zh' ? '校验并生成申请邮件' : 'Validate & Prepare Application Email'}
                </span>
              </button>
            </form>

            {/* Prepared Email Dispatch Box */}
            {preparedSummary && (
              <div
                data-testid="join-prepared-summary"
                className="p-6 bg-[#F8FAFC] border border-[#0B1F3F] space-y-4"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#00B4D8] font-semibold">
                    {lang === 'zh' ? '申请内容已就绪 — 请通过邮件发送' : 'APPLICATION READY TO SEND VIA EMAIL'}
                  </p>
                  <p className="text-xs text-[#475569]">
                    {lang === 'zh'
                      ? '点击下方按钮直接调起您的邮件客户端发送至 jageraaron711@gmail.com，或复制下方文本手动发送。'
                      : 'Open your email client below to send directly to jageraaron711@gmail.com, or copy the formatted summary.'}
                  </p>
                </div>

                <pre className="p-4 bg-white border border-[#E2E8F0] text-xs font-mono text-[#0B1F3F] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {preparedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-xs font-semibold hover:bg-[#132E5B] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                    <span>{lang === 'zh' ? '打开邮件客户端发送' : 'Open Email Client to Send'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#E2E8F0] bg-white text-xs font-mono text-[#0B1F3F] hover:border-[#0B1F3F] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{lang === 'zh' ? '已复制申请正文' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === 'zh' ? '复制申请文本' : 'Copy Application Text'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Safeguarding & Onboarding Expectations */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <div className="flex items-center gap-2 text-[#0B1F3F]">
                <ShieldAlert className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                <h3 className="font-serif text-lg font-bold">
                  {lang === 'zh' ? '未成年人保护与专业规范' : 'Youth Safeguarding & Ethics'}
                </h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {lang === 'zh'
                  ? 'PGPA 重视每一位青年成员的安全与成长。所有未满 19 岁参与者参与线下拍摄均需监护人知情同意；全体成员须遵守协会行为准则、场馆合规纪律与零 AI 篡改新闻伦理。'
                  : 'PGPA prioritizes youth safety and responsible journalism. All members under 19 follow guardian-consent procedures for in-person shoots, and every contributor agrees to our Code of Conduct and Editorial Standards.'}
              </p>
              <div className="pt-2 flex flex-col gap-1.5 text-xs font-mono">
                <Link to="/policies#safeguarding" className="text-[#00B4D8] hover:text-[#0B1F3F]">
                  {lang === 'zh' ? '阅读未成年人保护政策 →' : 'Youth Safeguarding Policy →'}
                </Link>
                <Link to="/policies#conduct" className="text-[#00B4D8] hover:text-[#0B1F3F]">
                  {lang === 'zh' ? '阅读成员行为准则 →' : 'Code of Conduct →'}
                </Link>
                <Link to="/academy" className="text-[#00B4D8] hover:text-[#0B1F3F]">
                  {lang === 'zh' ? '了解 PGPA Academy 培训 →' : 'Explore PGPA Academy →'}
                </Link>
              </div>
            </div>

            <div className="p-6 bg-white border border-[#E2E8F0] space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#B89758] font-semibold">
                {lang === 'zh' ? '加入流程说明' : 'ONBOARDING PROCESS'}
              </p>
              <ol className="space-y-2.5 text-xs text-[#475569] list-decimal list-inside leading-relaxed">
                <li>
                  {lang === 'zh'
                    ? '填写表单并通过邮件发送至总编辑专席审核。'
                    : 'Submit your application email to the PGPA editorial review desk.'}
                </li>
                <li>
                  {lang === 'zh'
                    ? '进行简短线上交流，了解您的兴趣方向与技能起点。'
                    : 'Brief introductory conversation covering your goals and department fit.'}
                </li>
                <li>
                  {lang === 'zh'
                    ? '参加 PGPA Academy 基础与采编伦理导学，逐步参与外拍与新闻室实践。'
                    : 'Complete orientation on editorial ethics and begin participating in workshops and assignments.'}
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
