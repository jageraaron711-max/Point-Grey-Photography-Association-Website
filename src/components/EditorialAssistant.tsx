import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Loader2,
  MessageSquare,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import type { Language } from '../utils/archiveFilter';

interface WebGroundingSource {
  title: string;
  uri: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  webSources?: WebGroundingSource[];
}

interface EditorialAssistantProps {
  lang: Language;
}

export function EditorialAssistant({ lang }: EditorialAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  // Close drawer with Escape when open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          lang,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
        webSources?: WebGroundingSource[];
      };

      if (!response.ok) {
        setError(
          data.error ||
            (lang === 'zh'
              ? '请求失败，请稍后重试。'
              : 'Request failed. Please try again shortly.')
        );
        setLoading(false);
        return;
      }

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply || '',
        webSources: data.webSources ?? [],
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch {
      setError(
        lang === 'zh'
          ? '网络连接异常，无法连接采编助手服务。'
          : 'Network error while reaching the editorial assistant.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const starterPrompts: { label: string; prompt: string }[] =
    lang === 'zh'
      ? [
          {
            label: '核验媒体资质与联系',
            prompt: '赛事主办方如何核验 PGPA 的媒体采访指派并联系编辑团队？',
          },
          {
            label: '器材租借与费用说明',
            prompt: 'PGPA 目前可租借哪些索尼相机、镜头和 DJI 设备，支持哪些支付方式？',
          },
          {
            label: '温哥华近期体育赛事',
            prompt: '查询大温哥华地区近期有哪些值得关注的户外足球或社区体育赛事？',
          },
        ]
      : [
          {
            label: 'Press Accreditation',
            prompt:
              'How does a league communications officer verify a PGPA assignment and reach the editorial desk?',
          },
          {
            label: 'Equipment Lending',
            prompt:
              'Which Sony cameras, lenses, and DJI kits are available through PGPA Equipment Lending?',
          },
          {
            label: 'Local Sports Updates',
            prompt:
              'What upcoming community sports events or outdoor fixtures are happening around Vancouver soon?',
          },
        ];

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={
            lang === 'zh' ? '打开 PGPA 采编问答助手' : 'Open PGPA Editorial Assistant'
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B1F3F] text-white text-xs font-mono font-medium rounded-md shadow-lg border border-white/15 hover:bg-[#163464] transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
          <span>{lang === 'zh' ? '采编助手' : 'Editorial Assistant'}</span>
        </button>
      ) : (
        <section
          role="dialog"
          aria-label={lang === 'zh' ? 'PGPA 采编助手' : 'PGPA Editorial Assistant'}
          className="w-[min(92vw,410px)] h-[min(78vh,560px)] bg-white border border-[#CBD5E1] rounded-lg shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#0B1F3F] text-white flex items-center justify-between gap-2 shrink-0">
            <div>
              <p className="font-serif text-sm font-semibold leading-tight">
                {lang === 'zh' ? 'PGPA 采编助手' : 'PGPA Editorial Desk'}
              </p>
              <p className="font-mono text-[10px] text-slate-300 mt-0.5">
                {lang === 'zh'
                  ? 'Google Search 实时网络检索已启用'
                  : 'Google Search Grounding Active'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setError(null);
                  }}
                  aria-label={lang === 'zh' ? '清空对话记录' : 'Clear conversation history'}
                  className="p-1.5 text-slate-300 hover:text-white rounded transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'zh' ? '关闭助手窗口' : 'Close assistant'}
                className="p-1.5 text-slate-300 hover:text-white rounded transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Conversation Thread */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-white">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <p className="text-xs text-[#475569] leading-relaxed">
                  {lang === 'zh'
                    ? '可咨询 PGPA 采编规范、资质核验与器材租借清单，或结合实时 Google Search 查询大温体育赛事与新闻动态。'
                    : 'Ask about PGPA press accreditation, charter standards, and equipment lending, or query live regional sports updates via Google Search.'}
                </p>
                <div className="space-y-2">
                  {starterPrompts.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => void sendMessage(item.prompt)}
                      className="w-full text-left px-3 py-2.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded hover:border-[#0B1F3F] transition-colors cursor-pointer space-y-0.5"
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#00B4D8]">
                        {item.label}
                      </span>
                      <span className="block text-[#0B1F3F] leading-snug">{item.prompt}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-lg px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#0B1F3F] text-white'
                        : 'bg-[#F8FAFC] text-[#0B1F3F] border border-[#E2E8F0]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Render Google Search Grounding Sources */}
                  {msg.webSources && msg.webSources.length > 0 && (
                    <div className="mt-1.5 max-w-[90%] space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        {lang === 'zh' ? '参考来源 (Google Search)' : 'Sources (Google Search)'}
                      </p>
                      <ul className="space-y-1">
                        {msg.webSources.slice(0, 4).map((src) => (
                          <li key={src.uri}>
                            <a
                              href={src.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#00B4D8] hover:text-[#0B1F3F] underline underline-offset-2 break-all"
                            >
                              <span>{src.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}

            {loading && (
              <div className="inline-flex items-center gap-2 px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded text-xs font-mono text-[#475569]">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00B4D8]" aria-hidden="true" />
                <span>{lang === 'zh' ? '正在检索并整理回复...' : 'Searching & drafting reply...'}</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="p-3 bg-rose-50 border border-rose-200 rounded text-xs text-rose-900"
              >
                {error}
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center gap-2 shrink-0"
          >
            <label htmlFor="pgpa-assistant-input" className="sr-only">
              {lang === 'zh' ? '输入你的问题' : 'Ask a question'}
            </label>
            <input
              id="pgpa-assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'zh'
                  ? '输入问题（采编核验 / 器材租借 / 赛事动态）...'
                  : 'Ask about PGPA press desk, gear, or local events...'
              }
              disabled={loading}
              className="flex-1 px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded text-[#0B1F3F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B1F3F]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={lang === 'zh' ? '发送消息' : 'Send message'}
              className="inline-flex items-center justify-center px-3 py-2 bg-[#0B1F3F] text-white rounded hover:bg-[#163464] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
