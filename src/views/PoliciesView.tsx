import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertCircle, Mail, ShieldCheck } from 'lucide-react';
import { t } from '../data/siteConfig';
import {
  INSTITUTIONAL_IDENTITY,
  INSTITUTIONAL_POLICIES,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';

interface PoliciesViewProps {
  lang: Language;
}

export function PoliciesView({ lang }: PoliciesViewProps) {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [location.hash]);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA 制度规范与合规治理中心'
              : 'PGPA INSTITUTIONAL POLICIES, ETHICS & GOVERNANCE'}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            {lang === 'zh' ? '协会制度与治理政策框架' : 'Policies, Ethics & Governance'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {lang === 'zh'
              ? '全面公开 Point Grey 青年摄影协会（PGPA）的编辑标准、隐私保护、使用条款、版权授权、勘误机制、成员行为准则、未成年人保护及组织治理框架。'
              : 'Public institutional frameworks governing Point Grey Photography Association (PGPA) across editorial standards, privacy, terms of use, copyright, corrections, conduct, youth safeguarding, and governance.'}
          </p>
        </div>
      </section>

      {/* Draft Framework Disclosure */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#475569]">
          <AlertCircle className="w-4 h-4 text-[#B89758] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#0B1F3F]">
              {lang === 'zh' ? '制度草案与审定说明：' : 'Working Draft Notice: '}
            </strong>
            {lang === 'zh'
              ? '以下 8 项制度文本为 PGPA 机构升级期间建立的工作政策草案，须经协会管理层与筹建中的理事会正式审定批准；同时 PGPA 正在筹备 BC 省非营利组织注册，正式注册完成前不声称已具备注册非营利或注册慈善机构法律身份。'
              : 'These eight policies serve as PGPA’s operational draft framework and remain subject to formal review and ratification by PGPA Executive Leadership and the Board of Directors as BC non-profit society registration is prepared.'}
          </p>
        </div>
      </section>

      {/* Main Content with Sticky Sidebar Index */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#0B1F3F] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
            <span>{lang === 'zh' ? '制度目录（共 8 项）' : 'POLICY DIRECTORY (8)'}</span>
          </div>
          <nav aria-label="Institutional policy anchors" className="flex flex-col space-y-1.5">
            {INSTITUTIONAL_POLICIES.map((policy) => (
              <a
                key={policy.id}
                href={`#${policy.anchor}`}
                className="flex items-baseline gap-2 px-2.5 py-1.5 rounded text-xs text-[#475569] hover:text-[#0B1F3F] hover:bg-white transition-colors"
              >
                <span className="font-mono text-[10px] text-[#00B4D8] shrink-0">
                  {policy.code.replace('POLICY ', '')}
                </span>
                <span className="font-medium">{t(policy.title, lang)}</span>
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#E2E8F0] space-y-2 text-xs text-[#64748B]">
            <p>
              {lang === 'zh'
                ? '如需就政策条款、勘误更正或未成年人保护事宜联系协会：'
                : 'For policy questions, corrections, or youth safeguarding inquiries:'}
            </p>
            <a
              href={`mailto:${INSTITUTIONAL_IDENTITY.primaryContactEmail}`}
              className="inline-flex items-center gap-1.5 font-mono text-[#0B1F3F] hover:text-[#00B4D8]"
            >
              <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
              <span>{INSTITUTIONAL_IDENTITY.primaryContactEmail}</span>
            </a>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-12">
          {INSTITUTIONAL_POLICIES.map((policy) => (
            <article
              key={policy.id}
              id={policy.anchor}
              className="scroll-mt-24 border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-2 pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[#00B4D8] font-semibold">{policy.code}</span>
                  <span className="text-[#64748B]">
                    {lang === 'zh' ? '工作草案 · 待理事会审定' : 'DRAFT FRAMEWORK'}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F]">
                  {t(policy.title, lang)}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {t(policy.summary, lang)}
                </p>
              </div>

              <div className="space-y-5">
                {policy.clauses.map((clause, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                      {t(clause.heading, lang)}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {t(clause.body, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] text-xs font-mono">
            <Link to="/about" className="text-[#0B1F3F] hover:text-[#00B4D8]">
              ← {lang === 'zh' ? '返回关于 PGPA' : 'Back to About PGPA'}
            </Link>
            <Link to="/press" className="text-[#0B1F3F] hover:text-[#00B4D8]">
              {lang === 'zh' ? '前往媒体与公关中心' : 'Go to Press & Media'} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
