import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { UI_COPY, t } from '../data/siteConfig';
import {
  getNextLightboxIndex,
  isValidExternalUrl,
  type ArchiveItem,
  type Language,
} from '../utils/archiveFilter';

interface ArchiveLightboxProps {
  item: ArchiveItem | null;
  items: ArchiveItem[];
  lang: Language;
  onClose: () => void;
  onSelect: (item: ArchiveItem) => void;
}

export function ArchiveLightbox({
  item,
  items,
  lang,
  onClose,
  onSelect,
}: ArchiveLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Focus close button on open for immediate keyboard accessibility
  useEffect(() => {
    if (item && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [item?.id]);

  // Global keyboard navigation: Escape closes, Left/Right Arrows cycle through current list
  useEffect(() => {
    if (!item) return;

    const currentIndex = items.findIndex((i) => i.id === item.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      // Never hijack keyboard events inside form inputs
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        event.preventDefault();
        const nextIdx = getNextLightboxIndex(currentIndex, items.length, 'next');
        if (nextIdx >= 0) onSelect(items[nextIdx]);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        event.preventDefault();
        const prevIdx = getNextLightboxIndex(currentIndex, items.length, 'prev');
        if (prevIdx >= 0) onSelect(items[prevIdx]);
      } else if (event.key === 'Home' && items.length > 1) {
        event.preventDefault();
        onSelect(items[0]);
      } else if (event.key === 'End' && items.length > 1) {
        event.preventDefault();
        onSelect(items[items.length - 1]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = Math.max(
    0,
    items.findIndex((i) => i.id === item.id)
  );
  const hasSiblings = items.length > 1;
  const copy = UI_COPY.archive.lightbox;

  const handlePrev = () => {
    const prevIdx = getNextLightboxIndex(currentIndex, items.length, 'prev');
    if (prevIdx >= 0) onSelect(items[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = getNextLightboxIndex(currentIndex, items.length, 'next');
    if (nextIdx >= 0) onSelect(items[nextIdx]);
  };

  const verticalLabel =
    item.vertical === 'sports' ? t(UI_COPY.archive.sports, lang) : t(UI_COPY.archive.urban, lang);
  const mediumLabel =
    item.medium === 'photo' ? t(UI_COPY.archive.stillTag, lang) : t(UI_COPY.archive.filmTag, lang);
  const hasEmbed = item.medium === 'film' && isValidExternalUrl(item.videoEmbedUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3F]/85 p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white border border-[#E2E8F0] rounded-lg overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with Index Counter & Keyboard Controls */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-3 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569] min-w-0">
            <span className="text-[#0B1F3F] font-semibold tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="uppercase">{verticalLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="uppercase text-[#00B4D8] font-medium">
              {mediumLabel}
              {item.duration ? ` (${item.duration})` : ''}
            </span>
            {hasSiblings && (
              <span className="hidden md:inline text-[11px] text-[#94A3B8] ml-2">
                {t(copy.keyboardHint, lang)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {hasSiblings && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t(copy.prev, lang)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:border-[#0B1F3F] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t(copy.next, lang)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:border-[#0B1F3F] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t(copy.close, lang)}
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Region */}
        <div className="overflow-y-auto flex-1">
          {/* Media Viewport */}
          <div className="bg-[#07152D] relative">
            {hasEmbed && item.videoEmbedUrl ? (
              <div className="aspect-video max-h-[48vh] w-full bg-black mx-auto">
                <iframe
                  src={item.videoEmbedUrl}
                  title={t(item.title, lang)}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative h-[42vh] sm:h-[46vh] max-h-[440px] w-full overflow-hidden bg-[#07152D]">
                <img
                  src={item.imageUrl}
                  alt={t(item.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#07152D]"
                />
              </div>
            )}
          </div>

          {/* Editorial Details + Specs */}
          <div className="p-6 sm:p-7 space-y-5">
            {item.priorMemberWork && (
              <p className="font-mono text-[11px] text-[#B89758] font-medium">
                {t(UI_COPY.priorMemberLabel, lang)}
              </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-2.5">
                <h2
                  id="lightbox-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3F] tracking-tight"
                >
                  {t(item.title, lang)}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {t(item.caption, lang)}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/work/${item.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#0B1F3F] hover:text-[#00B4D8] transition-colors"
                  >
                    <span>{t(copy.openFullStory, lang)}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <dl className="lg:col-span-4 space-y-2.5 text-xs border-t lg:border-t-0 lg:border-l border-[#E2E8F0] pt-4 lg:pt-0 lg:pl-6">
                <div>
                  <dt className="font-mono uppercase tracking-wider text-[#64748B]">
                    {t(copy.event, lang)}
                  </dt>
                  <dd className="text-[#0B1F3F] font-medium mt-0.5">{t(item.event, lang)}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-wider text-[#64748B]">
                    {t(copy.credit, lang)}
                  </dt>
                  <dd className="text-[#0B1F3F] mt-0.5">{item.credit}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-wider text-[#64748B]">
                    {t(copy.venue, lang)}
                  </dt>
                  <dd className="text-[#0B1F3F] mt-0.5">{t(item.venue, lang)}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-wider text-[#64748B]">
                    {t(copy.date, lang)}
                  </dt>
                  <dd className="font-mono tabular-nums text-[#0B1F3F] mt-0.5">{item.date}</dd>
                </div>
              </dl>
            </div>

            {item.specs && (
              <div className="border-t border-[#E2E8F0] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] mb-2.5">
                  {t(copy.specsHeading, lang)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded p-3.5 font-mono text-xs tabular-nums">
                  {item.specs.camera && (
                    <div>
                      <span className="block text-[10px] uppercase text-[#64748B]">
                        {t(copy.camera, lang)}
                      </span>
                      <span className="block text-[#0B1F3F] font-medium mt-0.5">
                        {item.specs.camera}
                      </span>
                    </div>
                  )}
                  {item.specs.lens && (
                    <div>
                      <span className="block text-[10px] uppercase text-[#64748B]">
                        {t(copy.lens, lang)}
                      </span>
                      <span className="block text-[#0B1F3F] font-medium mt-0.5">
                        {item.specs.lens}
                      </span>
                    </div>
                  )}
                  {item.specs.exposure && (
                    <div>
                      <span className="block text-[10px] uppercase text-[#64748B]">
                        {t(copy.exposure, lang)}
                      </span>
                      <span className="block text-[#0B1F3F] font-medium mt-0.5">
                        {item.specs.exposure}
                      </span>
                    </div>
                  )}
                  {item.specs.format && (
                    <div>
                      <span className="block text-[10px] uppercase text-[#64748B]">
                        {t(copy.format, lang)}
                      </span>
                      <span className="block text-[#0B1F3F] font-medium mt-0.5">
                        {item.specs.format}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
