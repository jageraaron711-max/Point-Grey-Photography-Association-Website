import { useEffect } from 'react';
import { ArrowUpRight, Mail, X } from 'lucide-react';
import { CONTACT_DESKS, EXTERNAL_LINKS, UI_COPY, t, type AcademyModule } from '../data/siteConfig';
import { isValidExternalUrl, type Language } from '../utils/archiveFilter';
import { buildMailtoUrl } from '../utils/emailLinks';

interface SyllabusModalProps {
  module: AcademyModule | null;
  lang: Language;
  onClose: () => void;
}

export function SyllabusModal({ module, lang, onClose }: SyllabusModalProps) {
  useEffect(() => {
    if (!module) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [module, onClose]);

  if (!module) return null;

  const copy = UI_COPY.academy.syllabusModal;
  const hasWorkshopForm = isValidExternalUrl(EXTERNAL_LINKS.workshopFormUrl);
  const opsDesk = CONTACT_DESKS[2];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3F]/80 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E2E8F0] rounded-lg overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="font-mono text-xs text-[#475569]">
            <span className="text-[#0B1F3F] font-semibold">MODULE {module.index}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{t(module.level, lang)}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{t(module.duration, lang)}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(copy.close, lang)}
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 id="syllabus-modal-title" className="font-serif text-2xl font-semibold text-[#0B1F3F]">
              {t(module.title, lang)}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed mt-2">
              {t(module.summary, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded p-4 text-xs">
            <div>
              <span className="font-mono uppercase tracking-wider text-[#64748B] block">
                {t(copy.instructor, lang)}
              </span>
              <span className="text-[#0B1F3F] font-medium block mt-1">{module.instructor}</span>
            </div>
            <div>
              <span className="font-mono uppercase tracking-wider text-[#64748B] block">
                {t(copy.prerequisites, lang)}
              </span>
              <span className="text-[#475569] block mt-1">{t(module.prerequisites, lang)}</span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#64748B] mb-3">
              {t(copy.outline, lang)}
            </h3>
            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {module.syllabusOutline.map((item) => (
                <div key={item.session} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-3 font-mono text-xs text-[#00B4D8] font-medium">
                    {item.session}
                  </span>
                  <div className="sm:col-span-9">
                    <p className="text-sm font-semibold text-[#0B1F3F]">{t(item.topic, lang)}</p>
                    <p className="text-xs text-[#475569] leading-relaxed mt-1">
                      {t(item.detail, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#475569] border border-[#E2E8F0] rounded hover:border-[#0B1F3F] hover:text-[#0B1F3F] transition-colors cursor-pointer"
            >
              {t(copy.close, lang)}
            </button>

            {hasWorkshopForm ? (
              <a
                href={EXTERNAL_LINKS.workshopFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#0B1F3F] text-white rounded hover:bg-[#163464] transition-colors"
              >
                <span>{t(UI_COPY.academy.registerWorkshop, lang)}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={buildMailtoUrl({
                  to: opsDesk.email,
                  subject: `[PGPA Academy] ${module.title.en}`,
                })}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#0B1F3F] text-white rounded hover:bg-[#163464] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span>{t(UI_COPY.academy.inquireWorkshop, lang)}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
