import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  X,
} from 'lucide-react';
import {
  ARCHIVE_ITEMS,
  SHOW_PREVIEW_DEMOS,
  UI_COPY,
  t,
} from '../data/siteConfig';
import {
  filterVisibleItems,
  getNextLightboxIndex,
  isValidExternalUrl,
  type Language,
} from '../utils/archiveFilter';

interface WorkDetailViewProps {
  lang: Language;
  onCopySuccess: (message: string) => void;
}

export function WorkDetailView({ lang, onCopySuccess }: WorkDetailViewProps) {
  const { slug } = useParams<{ slug: string }>();
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number | null>(null);

  const visibleWorks = filterVisibleItems(ARCHIVE_ITEMS, SHOW_PREVIEW_DEMOS);
  const story = visibleWorks.find((item) => item.slug === slug);

  const galleryFrames = story
    ? story.galleryImages && story.galleryImages.length > 0
      ? story.galleryImages
      : [{ url: story.imageUrl, caption: story.caption }]
    : [];

  // Keyboard support for story gallery lightbox: Escape closes, Left/Right Arrows cycle frames
  useEffect(() => {
    if (activeGalleryIdx === null || galleryFrames.length === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setActiveGalleryIdx(null);
      } else if (event.key === 'ArrowRight' && galleryFrames.length > 1) {
        event.preventDefault();
        setActiveGalleryIdx((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, galleryFrames.length, 'next')
        );
      } else if (event.key === 'ArrowLeft' && galleryFrames.length > 1) {
        event.preventDefault();
        setActiveGalleryIdx((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, galleryFrames.length, 'prev')
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeGalleryIdx, galleryFrames.length]);

  const copy = UI_COPY.workDetail;

  if (!story) {
    return (
      <div className="bg-white min-h-[60vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#00B4D8]">404 / WORK</p>
          <h1 className="font-serif text-3xl font-semibold text-[#0B1F3F]">
            {t(copy.notFoundTitle, lang)}
          </h1>
          <p className="text-sm text-[#475569] leading-relaxed">{t(copy.notFoundBody, lang)}</p>
          <div className="pt-3">
            <Link
              to="/coverage"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#0B1F3F] text-white rounded hover:bg-[#163464] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
              <span>{lang === 'zh' ? '返回报道与作品列表' : 'Back to Coverage & Works'}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleCopyStoryLink = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback handled by toast
    }
    setCopiedLink(true);
    onCopySuccess(lang === 'en' ? 'Story link copied to clipboard' : '专题永久链接已复制');
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const relatedStories = visibleWorks.filter((item) => item.id !== story.id).slice(0, 2);
  const verticalLabel =
    story.vertical === 'sports' ? t(UI_COPY.archive.sports, lang) : t(UI_COPY.archive.urban, lang);
  const mediumLabel =
    story.medium === 'photo'
      ? t(UI_COPY.archive.stillTag, lang)
      : t(UI_COPY.archive.filmTag, lang);
  const hasEmbed = story.medium === 'film' && isValidExternalUrl(story.videoEmbedUrl);

  return (
    <article className="bg-white">
      {/* Top Story Navigation & Copy Story Link Bar */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/coverage"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#475569] hover:text-[#0B1F3F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'zh' ? '返回报道与作品列表' : 'Back to Coverage & Works'}</span>
          </Link>

          <button
            type="button"
            onClick={handleCopyStoryLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium bg-white text-[#0B1F3F] border border-[#CBD5E1] rounded hover:border-[#0B1F3F] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span className="text-[#00B4D8]">{t(copy.copiedLink, lang)}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t(copy.copyLink, lang)}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Story Header */}
      <header className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 space-y-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#475569]">
          <span className="text-[#00B4D8] font-semibold uppercase">{mediumLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="uppercase">{verticalLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{story.date}</span>
          {story.priorMemberWork && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#B89758] font-medium">
                {t(UI_COPY.priorMemberLabel, lang)}
              </span>
            </>
          )}
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F3F] leading-tight">
          {t(story.title, lang)}
        </h1>

        <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
          {t(story.caption, lang)}
        </p>

        {/* Structured Story Metadata Row */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#E2E8F0] text-xs">
          <div>
            <dt className="font-mono uppercase tracking-wider text-[#64748B]">
              {t(UI_COPY.archive.lightbox.event, lang)}
            </dt>
            <dd className="text-[#0B1F3F] font-medium mt-1">{t(story.event, lang)}</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-[#64748B]">
              {t(UI_COPY.archive.lightbox.venue, lang)}
            </dt>
            <dd className="text-[#0B1F3F] mt-1">{t(story.venue, lang)}</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-[#64748B]">
              {t(UI_COPY.archive.lightbox.credit, lang)}
            </dt>
            <dd className="text-[#0B1F3F] font-medium mt-1">{story.credit}</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-[#64748B]">
              {t(UI_COPY.archive.lightbox.date, lang)}
            </dt>
            <dd className="font-mono tabular-nums text-[#0B1F3F] mt-1">{story.date}</dd>
          </div>
        </dl>
      </header>

      {/* Primary Visual Frame or Embedded Film Player */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        {hasEmbed && story.videoEmbedUrl ? (
          <div className="aspect-video w-full rounded-lg overflow-hidden border border-[#E2E8F0] bg-black">
            <iframe
              src={story.videoEmbedUrl}
              title={t(story.title, lang)}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <figure className="border border-[#E2E8F0] rounded-lg overflow-hidden bg-[#07152D]">
            <button
              type="button"
              onClick={() => setActiveGalleryIdx(0)}
              className="relative w-full block group cursor-pointer text-left"
              aria-label={`${t(story.title, lang)} — ${t(UI_COPY.archive.quickInspect, lang)}`}
            >
              <img
                src={story.imageUrl}
                alt={t(story.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-contain bg-[#07152D]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1F3F]/85 text-white font-mono text-[11px] rounded opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span>{t(UI_COPY.archive.quickInspect, lang)}</span>
              </span>
            </button>
          </figure>
        )}

        {/* Optional Technical Specs Bar */}
        {story.specs && (
          <div className="mt-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded px-5 py-3.5 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs text-[#475569] tabular-nums">
            {story.specs.camera && (
              <span>
                <strong className="text-[#0B1F3F] font-medium">
                  {t(UI_COPY.archive.lightbox.camera, lang)}:
                </strong>{' '}
                {story.specs.camera}
              </span>
            )}
            {story.specs.lens && (
              <span>
                <strong className="text-[#0B1F3F] font-medium">
                  {t(UI_COPY.archive.lightbox.lens, lang)}:
                </strong>{' '}
                {story.specs.lens}
              </span>
            )}
            {story.specs.exposure && (
              <span>
                <strong className="text-[#0B1F3F] font-medium">
                  {t(UI_COPY.archive.lightbox.exposure, lang)}:
                </strong>{' '}
                {story.specs.exposure}
              </span>
            )}
            {story.specs.format && (
              <span>
                <strong className="text-[#0B1F3F] font-medium">
                  {t(UI_COPY.archive.lightbox.format, lang)}:
                </strong>{' '}
                {story.specs.format}
              </span>
            )}
          </div>
        )}
      </section>

      {/* Editorial Narrative & Multi-Frame Gallery */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12">
        {story.storyBody && story.storyBody.length > 0 && (
          <div className="max-w-2xl space-y-4">
            {story.storyBody.map((para) => (
              <p key={para.en} className="text-base text-[#334155] leading-relaxed">
                {t(para, lang)}
              </p>
            ))}
          </div>
        )}

        {galleryFrames.length > 1 && (
          <div className="pt-8 border-t border-[#E2E8F0] space-y-5">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3F]">
                {t(copy.galleryHeading, lang)}
              </h2>
              <p className="text-xs font-mono text-[#64748B] mt-1">{t(copy.galleryHint, lang)}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {galleryFrames.map((frame, index) => (
                <figure
                  key={frame.url}
                  className="border border-[#E2E8F0] rounded-lg overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setActiveGalleryIdx(index)}
                    className="w-full block aspect-[3/2] overflow-hidden bg-[#07152D] group cursor-pointer"
                    aria-label={`Open frame ${index + 1}`}
                  >
                    <img
                      src={frame.url}
                      alt={frame.caption ? t(frame.caption, lang) : t(story.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>
                  {frame.caption && (
                    <figcaption className="px-4 py-3 text-xs text-[#475569] border-t border-[#E2E8F0]">
                      {t(frame.caption, lang)}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* More Published Stories */}
        {relatedStories.length > 0 && (
          <div className="pt-10 border-t border-[#E2E8F0] space-y-6">
            <h2 className="font-serif text-xl font-semibold text-[#0B1F3F]">
              {t(copy.moreStories, lang)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedStories.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/work/${rel.slug}`}
                  className="group border border-[#E2E8F0] rounded-lg p-5 bg-[#F8FAFC] hover:border-[#0B1F3F] transition-colors flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#64748B] tabular-nums">
                      {rel.date} · {rel.credit}
                    </p>
                    <p className="font-serif text-base font-semibold text-[#0B1F3F] mt-1 group-hover:text-[#163464]">
                      {t(rel.title, lang)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#00B4D8] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Story Gallery Lightbox (Keyboard Escape + Arrow Navigation) */}
      {activeGalleryIdx !== null && galleryFrames[activeGalleryIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(story.title, lang)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3F]/90 p-4"
          onClick={() => setActiveGalleryIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-lg overflow-hidden border border-[#E2E8F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <span className="font-mono text-xs text-[#0B1F3F] tabular-nums">
                {activeGalleryIdx + 1} / {galleryFrames.length} ·{' '}
                <span className="text-[#64748B]">
                  {t(UI_COPY.archive.lightbox.keyboardHint, lang)}
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                {galleryFrames.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveGalleryIdx((prev) =>
                          prev === null
                            ? null
                            : getNextLightboxIndex(prev, galleryFrames.length, 'prev')
                        )
                      }
                      aria-label={t(UI_COPY.archive.lightbox.prev, lang)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:border-[#0B1F3F] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveGalleryIdx((prev) =>
                          prev === null
                            ? null
                            : getNextLightboxIndex(prev, galleryFrames.length, 'next')
                        )
                      }
                      aria-label={t(UI_COPY.archive.lightbox.next, lang)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:border-[#0B1F3F] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveGalleryIdx(null)}
                  aria-label={t(UI_COPY.archive.lightbox.close, lang)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded border border-[#E2E8F0] bg-white text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white ml-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#07152D] h-[68vh] flex items-center justify-center">
              <img
                src={galleryFrames[activeGalleryIdx].url}
                alt={
                  galleryFrames[activeGalleryIdx].caption
                    ? t(galleryFrames[activeGalleryIdx].caption!, lang)
                    : t(story.title, lang)
                }
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {galleryFrames[activeGalleryIdx].caption && (
              <div className="px-5 py-3.5 text-sm text-[#475569] bg-white border-t border-[#E2E8F0]">
                {t(galleryFrames[activeGalleryIdx].caption!, lang)}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
