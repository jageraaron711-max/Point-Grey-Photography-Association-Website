import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/siteConfig';
import type { Language } from '../utils/archiveFilter';

interface NotFoundViewProps {
  lang: Language;
}

export function NotFoundView({ lang }: NotFoundViewProps) {
  const location = useLocation();

  return (
    <section
      aria-labelledby="not-found-heading"
      data-testid="not-found-view"
      className="bg-white min-h-[65vh] flex items-center justify-center px-4 sm:px-6 py-20"
    >
      <div className="max-w-xl w-full space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B4F8C] font-semibold">
          404 · {lang === 'zh' ? '页面未找到' : 'PAGE NOT FOUND'}
        </p>

        <h1
          id="not-found-heading"
          className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3F] leading-tight"
        >
          {lang === 'zh'
            ? '我们无法找到您访问的页面'
            : 'We couldn’t find the page you requested'}
        </h1>

        <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
          {lang === 'zh'
            ? '该链接可能已失效、拼写有误，或对应内容尚未公开发表。请从以下入口继续浏览 PGPA 官方主站或前往独立视觉新闻室。'
            : 'This link may be outdated, mistyped, or unpublished. Use the links below to navigate the PGPA official website or visit PGPA Visual Newsroom.'}
        </p>

        <p className="font-mono text-xs text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2 rounded break-all">
          {location.pathname}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B4F8C] text-white text-sm font-semibold hover:bg-[#093E6E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'zh' ? '返回协会首页' : 'Back to Home'}</span>
          </Link>

          <Link
            to="/press"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#E2E8F0] text-sm font-medium text-[#0B1F3F] hover:border-[#0B1F3F] transition-colors"
          >
            <span>{lang === 'zh' ? '媒体与公关中心' : 'Press & Media'}</span>
          </Link>

          <Link
            to="/coverage"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[#E2E8F0] text-sm font-medium text-[#0B1F3F] hover:border-[#0B1F3F] transition-colors"
          >
            <span>{lang === 'zh' ? '报道范围' : 'Coverage'}</span>
          </Link>

          <a
            href={EXTERNAL_LINKS.pgNewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#0B4F8C] hover:text-[#0B1F3F] transition-colors"
          >
            <span>{lang === 'zh' ? '访问视觉新闻室' : 'Visit Visual Newsroom'}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
