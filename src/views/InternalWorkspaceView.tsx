import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import type { Language } from '../utils/archiveFilter';
import { EditorialAssistant } from '../components/EditorialAssistant';

interface InternalWorkspaceViewProps {
  lang: Language;
}

/**
 * Dedicated internal staff route housing PGPA's Editorial Research Assistant.
 * Public pages remain completely free of floating AI chat widgets.
 */
export function InternalWorkspaceView({ lang }: InternalWorkspaceViewProps) {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <div className="bg-[#F8FAFC] min-h-[70vh] py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white border border-[#E2E8F0] p-8 space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00B4D8] font-semibold">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'zh' ? 'PGPA 内部编辑工作台' : 'PGPA INTERNAL EDITORIAL WORKSPACE'}</span>
          </div>

          <h1 className="font-serif text-3xl font-bold text-[#0B1F3F]">
            {lang === 'zh'
              ? '内部编辑资料检索与辅助工具'
              : 'Internal Editorial Research & Reference Workspace'}
          </h1>

          <p className="text-sm text-[#475569] leading-relaxed">
            {lang === 'zh'
              ? '为保持协会官方网站的权威媒体与机构质感，所有浮动式 AI 助手组件已从公开页面移除，仅保留于本内部路径供编辑部成员进行赛程与资料查询参考。'
              : 'To preserve a clean, institutional reading experience on public pages, PGPA’s editorial research tool is hosted exclusively on this non-indexed internal workspace route.'}
          </p>

          {!acknowledged ? (
            <div className="pt-2 space-y-4">
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0B1F3F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'zh'
                    ? '内部使用提示：AI 辅助查询结果仅供背景研究参考，任何事实、日期、姓名与赛事规则发布前均须由 PGPA 编辑部人工二次核验。'
                    : 'Editorial Notice: Research responses are strictly for internal background reference. All facts, dates, athlete names, and league rules must be verified manually by PGPA editors before publication.'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAcknowledged(true)}
                className="px-5 py-2.5 rounded bg-[#0B1F3F] text-white text-sm font-semibold hover:bg-[#132E5B] transition-colors cursor-pointer"
              >
                {lang === 'zh' ? '进入内部编辑研究助手' : 'Launch Internal Research Assistant'}
              </button>
            </div>
          ) : (
            <div className="pt-2 space-y-3">
              <p className="text-xs font-mono text-emerald-700">
                {lang === 'zh'
                  ? '内部编辑助手已于右下角启用（仅限本内部路由可见）。'
                  : 'Internal assistant enabled in bottom-right corner (scoped to this internal route only).'}
              </p>
              <EditorialAssistant lang={lang} />
            </div>
          )}

          <div className="pt-4 border-t border-[#E2E8F0]">
            <Link to="/" className="text-xs font-mono text-[#00B4D8] hover:text-[#0B1F3F]">
              ← {lang === 'zh' ? '返回 PGPA 官方网站首页' : 'Return to PGPA Official Website'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
