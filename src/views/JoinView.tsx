import { Link } from 'react-router-dom';
import { Mail, ShieldAlert } from 'lucide-react';
import { t } from '../data/siteConfig';
import {
  DEPARTMENTS_DATA,
  INSTITUTIONAL_IDENTITY,
  RECRUITMENT_ROLES,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';

interface JoinViewProps {
  lang: Language;
}

export function JoinView({ lang }: JoinViewProps) {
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
              ? '我们面向大温哥华招募具备热情与责任感的青年记者、体育与活动摄影师、影视摄像师及平面视觉设计师。如需加入，欢迎直接发送简介与意向方向至官方联系邮箱。'
              : 'PGPA welcomes motivated youth creators across Metro Vancouver in journalism, sports and event photography, videography, and graphic design. Explore our open roles below and reach out directly by email.'}
          </p>
        </div>
      </section>

      {/* Open Roles Grid */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {lang === 'zh'
                ? `01 · 开放招募岗位（${RECRUITMENT_ROLES.length} 个方向）`
                : `01 · OPEN ROLES (${RECRUITMENT_ROLES.length} POSITIONS)`}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '开放招募方向' : 'Explore Open Roles'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RECRUITMENT_ROLES.map((role) => {
              const dept = DEPARTMENTS_DATA.find((d) => d.id === role.departmentId);
              return (
                <article
                  key={role.id}
                  className="p-5 bg-white border border-[#E2E8F0] hover:border-[#0B1F3F] transition-colors space-y-2"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#00B4D8] font-semibold">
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
        </div>
      </section>

      {/* Direct Contact & Youth Safeguarding Info Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-[#0B1F3F] text-white space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DD3FC]">
                {lang === 'zh' ? '直接邮件申请' : 'DIRECT EMAIL INQUIRY'}
              </p>
              <h2 className="font-serif text-2xl font-bold text-white">
                {lang === 'zh' ? '发送自我介绍与意向岗位' : 'Reach PGPA Leadership Directly'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {lang === 'zh'
                  ? '请将您的姓名、意向岗位、作品集链接（如有）与大温地区可参与时间发送至协会官方邮箱，我们将尽快与您联系。'
                  : 'Send your name, preferred role, portfolio link (if any), and availability in Metro Vancouver directly to PGPA leadership.'}
              </p>
            </div>
            <div className="pt-2">
              <a
                href={`mailto:${INSTITUTIONAL_IDENTITY.primaryContactEmail}?subject=${encodeURIComponent(
                  lang === 'zh' ? '[PGPA 加入咨询]' : '[PGPA Membership Inquiry]'
                )}`}
                data-keep-light="true"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white text-[#0B1F3F] text-xs font-mono font-semibold hover:bg-slate-100 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                <span>{INSTITUTIONAL_IDENTITY.primaryContactEmail}</span>
              </a>
            </div>
          </div>

          <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-[#0B1F3F]">
              <ShieldAlert className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
              <h3 className="font-serif text-lg font-bold">
                {lang === 'zh' ? '未成年人保护与专业规范' : 'Youth Safeguarding & Ethics'}
              </h3>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {lang === 'zh'
                ? 'PGPA 重视每一位青年成员的安全与成长。所有未满 19 岁参与者参与线下拍摄均需监护人知情同意；全体成员须遵守协会行为准则、场馆合规纪律与零 AI 篡改新闻伦理。成为协会成员并不自动授予职业赛事媒体证。'
                : 'PGPA prioritizes youth safety and responsible journalism. All members under 19 follow guardian-consent procedures for in-person shoots, and every contributor agrees to our Code of Conduct and Editorial Standards. Membership does not automatically confer professional media credentials.'}
            </p>
            <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-mono">
              <Link to="/policies#safeguarding" className="text-[#00B4D8] hover:text-[#0B1F3F]">
                {lang === 'zh' ? '未成年人保护政策 →' : 'Youth Safeguarding Policy →'}
              </Link>
              <Link to="/policies#conduct" className="text-[#00B4D8] hover:text-[#0B1F3F]">
                {lang === 'zh' ? '成员行为准则 →' : 'Code of Conduct →'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
