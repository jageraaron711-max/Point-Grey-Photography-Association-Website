import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
} from 'lucide-react';
import {
  CONTACT_DESKS,
  EXTERNAL_LINKS,
  MEDIA_PARTNERS,
  SHOW_PREVIEW_DEMOS,
  UI_COPY,
  t,
} from '../data/siteConfig';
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
  const hasWechat = Boolean(EXTERNAL_LINKS.wechatQrUrl);
  const hasVideo = isValidExternalUrl(EXTERNAL_LINKS.videoChannelUrl);
  const activeChannelCount =
    Number(hasRedNotes) + Number(hasInstagram) + Number(hasWechat) + Number(hasVideo);
  const hasAnySocial = activeChannelCount > 0;
  const channelGridClass =
    activeChannelCount <= 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
      : 'grid grid-cols-1 lg:grid-cols-3 gap-6';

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

  return (
    <div className="bg-white bg-archival-grid min-h-[calc(100vh-140px)]">
      {/* Header Band */}
      <section className="border-b border-[#E2E8F0] bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F3F]">
            {t(copy.title, lang)}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl mt-3">
            {t(copy.subtitle, lang)}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* 01 / OFFICIAL DIRECT EMAIL DESKS (Always first & easy to reach on mobile) */}
        <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-4 border-b border-[#E2E8F0]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#0B1F3F]">
              {copy.emails.kicker}
            </h2>
            <p className="text-sm text-[#475569] mt-1">{t(copy.emails.subtitle, lang)}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {CONTACT_DESKS.map((desk) => {
              const allDeskEmails = [desk.email, ...(desk.additionalEmails ?? [])];
              return (
                <div
                  key={desk.id}
                  data-testid={`contact-desk-${desk.id}`}
                  className="border border-[#E2E8F0] rounded-lg p-5 bg-[#F8FAFC] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#00B4D8] font-semibold">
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
                    <div className="space-y-2">
                      {allDeskEmails.map((emailAddr) => {
                        const copyId = `${desk.id}-${emailAddr}`;
                        const isCopied = copiedKey === copyId;
                        return (
                          <div
                            key={emailAddr}
                            className="flex items-center justify-between gap-2 px-3 py-2.5 bg-white border border-[#E2E8F0] rounded"
                          >
                            <span className="font-mono text-xs text-[#0B1F3F] truncate">
                              {emailAddr}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(copyId, emailAddr)}
                              aria-label={`Copy ${emailAddr}`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] hover:text-[#0B1F3F] shrink-0 transition-colors cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                                  <span className="text-[#00B4D8] font-medium">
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
                        );
                      })}
                    </div>

                    <a
                      href={buildMailtoUrl({
                        to: allDeskEmails,
                        subject: t(desk.subjectPreset, lang),
                      })}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono font-medium text-[#0B1F3F] bg-white border border-[#CBD5E1] rounded hover:border-[#0B1F3F] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                      <span>{t(copy.emails.openMail, lang)}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 02 / VERIFIED PUBLIC CHANNELS (Club Instagram, WeChat Group QR, etc.) */}
        {hasAnySocial && (
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#0B1F3F]">
              {t(copy.channelsHeading, lang)}
            </h2>
            <div className={channelGridClass}>
              {hasRedNotes && (
                <article
                  data-testid="club-rednotes-card"
                  className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  {/* Signature RedNotes / Xiaohongshu Red Top Accent */}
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

              {hasInstagram && (
                <article
                  data-testid="club-instagram-card"
                  className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  {/* Signature Instagram Gradient Top Accent */}
                  <div
                    className="h-1.5 w-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]"
                    aria-hidden="true"
                  />

                  <div className="p-6 flex flex-col justify-between flex-1 space-y-5">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-xs shrink-0">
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
                              <Check className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                              <span className="text-[#00B4D8]">{t(copy.emails.copied, lang)}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t(copy.emails.copy, lang)}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shrink-0">
                          <div
                            data-keep-light="true"
                            className="w-11 h-11 rounded-full bg-white flex items-center justify-center border-2 border-white"
                          >
                            <Instagram className="w-5 h-5 text-[#DD2A7B]" aria-hidden="true" />
                          </div>
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F] truncate">
                            {EXTERNAL_LINKS.instagramHandle}
                          </h3>
                          <p className="font-mono text-[11px] text-[#64748B]">
                            instagram.com/pg_photography_club
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-[#475569] leading-relaxed">
                        {t(copy.instagram.desc, lang)}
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

              {hasWechat && (
                <article
                  data-testid="wechat-group-card"
                  className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="h-1.5 w-full bg-emerald-600" aria-hidden="true" />

                  <div
                    className={`p-6 flex flex-col flex-1 justify-between gap-5 ${
                      activeChannelCount <= 2 ? 'sm:flex-row sm:items-center' : ''
                    }`}
                  >
                    <div className="space-y-2.5 flex-1">
                      <p className="font-mono text-xs font-semibold tracking-wider text-emerald-700">
                        {copy.wechat.kicker}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1F3F]">
                        {t(copy.wechat.title, lang)}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {t(copy.wechat.desc, lang)}
                      </p>
                      <p className="font-mono text-[11px] text-[#64748B] leading-relaxed pt-1">
                        {t(copy.wechat.note, lang)}
                      </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-center">
                      <div
                        data-keep-light="true"
                        className="w-36 sm:w-40 bg-white border border-[#CBD5E1] rounded-lg p-2 shadow-[0_1px_2px_rgba(11,31,63,0.05)]"
                      >
                        <img
                          src={EXTERNAL_LINKS.wechatQrUrl}
                          alt={t(EXTERNAL_LINKS.wechatGroupName, lang)}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto rounded object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              )}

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
                    <ExternalLink className="w-4 h-4 shrink-0 text-[#00B4D8]" aria-hidden="true" />
                  </a>
                </article>
              )}
            </div>
          </section>
        )}

        {/* CONFIRMED MEDIA PARTNER BANNER (Only renders mutually confirmed partners) */}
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
                <ArrowUpRight className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
