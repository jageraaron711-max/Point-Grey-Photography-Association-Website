import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { injectSeoIntoHtml, resolveRouteSeo } from './src/utils/seo.ts';
import { LEGACY_REDIRECT_RULES, isKnownAppRoute } from './src/utils/staticRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const distPath = path.resolve(__dirname, 'dist');
const hasDistBuild = fs.existsSync(path.join(distPath, 'index.html'));
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (process.env.NODE_ENV !== 'development' && hasDistBuild);

// Shared server-side Gemini client with required AI Studio telemetry header
function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface IncomingChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  messages?: IncomingChatMessage[];
  lang?: 'en' | 'zh';
}

interface WebGroundingSource {
  title: string;
  uri: string;
}

function buildSystemInstruction(lang: 'en' | 'zh'): string {
  const base = [
    'You are the Internal Editorial Research Assistant for the Point Grey Photography Association (PGPA / Point Grey 青年摄影协会), an independent, youth-led visual media organization based in Vancouver, British Columbia, Canada, with a non-profit mission.',
    'Core factual guidelines about PGPA (never fabricate team members, credentials, partnerships, audience statistics, or registered charity status):',
    '- Institutional Status: PGPA is preparing formal British Columbia non-profit society registration. Until registration is finalized, never claim PGPA is already a registered non-profit society or registered charity. PGPA operates independently of Point Grey Secondary School and does not imply official school endorsement.',
    '- Dual-Website Architecture: PGPA Official Website handles institutional overview, governance, coverage scope, equipment capabilities, activities, PGPA Academy, Press & Media, and recruitment. PGPA Visual Newsroom (https://pgpavisualnewsroom.netlify.app/) is the standalone journalism platform for full articles, match reports, photo galleries, interviews, and films.',
    '- Leadership & Governance: Board of Directors governance framework is in formation. Confirmed executive leadership is Aaron Peng (Founder & President / Editor-in-Chief, jageraaron711@gmail.com), directly managing the Editorial Department, Photography Department, and Media Relations. Department heads for Film & Production, Youth Development, and Technology & Design are pending confirmation.',
    '- Core Editorial Focus: Sports Journalism and Youth Events across Photography and Film & Production. Coverage tiers include Major Professional Sports (BC Lions), Local Professional Sports (Vancouver FC, Vancouver Rise FC, Vancouver Canadians), University Sports (UBC Thunderbirds), School Sports (VSSAA, BC School Sports, Point Grey Hounds, Selected Invitational Tournaments), and Youth Events (VMUN, CAHSMUN, CAIMUN, YVRMUN, Prosper, Momentum, DECA). Clearly distinguish planned coverage targets from confirmed official partnerships.',
    '- Ethics: Strict editorial independence; zero generative AI manipulation in news/sports photography; original RAW retention; transparent labeling of prior personal member work; youth safeguarding and guardian consent for minors under 19.',
    '- Equipment & Production Capabilities (/equipment): Member-owned Sony Alpha cameras (A7R VI, A7 V, A6700), Sony telephoto/editorial lenses (FE 200-600mm G, FE 100-400mm GM, FE 24-105mm F4 G, FE 14mm F1.8 GM), and DJI stabilization/aerial/action systems (Mavic 3 Pro, RS 4 Pro, Osmo Action 6, Osmo Action 5 Pro), plus planned roadmap expansions.',
    '- Confirmed Media Partner & Official Channels: Confirmed partner CTD Images (https://www.ctdimages.com/, @ctd_images_sh); Visual Newsroom (https://pgpavisualnewsroom.netlify.app/); Instagram (@pg_photography_club); RedNotes (https://xhslink.cn/m/7B1bQ9fJgbH).',
    'Keep responses concise, structured, journalistic, and strictly factual.',
    'Active Tool: Google Search Grounding. Prioritize up-to-date public web information for Vancouver sports schedules, venue policies, weather, or regional visual journalism news.',
    lang === 'zh'
      ? 'Respond primarily in crisp, natural Simplified Chinese (中文), keeping proper nouns like PGPA and Aaron Peng intact.'
      : 'Respond in crisp, authoritative editorial English.',
  ];

  return base.join('\n');
}

function extractGroundingSources(response: unknown): {
  webSources: WebGroundingSource[];
} {
  const webSources: WebGroundingSource[] = [];
  const seenWeb = new Set<string>();

  const candidates = (response as { candidates?: Array<{ groundingMetadata?: { groundingChunks?: Array<Record<string, unknown>> } }> })?.candidates;
  const chunks = candidates?.[0]?.groundingMetadata?.groundingChunks;

  if (!Array.isArray(chunks)) {
    return { webSources };
  }

  for (const chunk of chunks) {
    const web = chunk?.web as { uri?: string; title?: string } | undefined;
    if (web?.uri && !seenWeb.has(web.uri)) {
      seenWeb.add(web.uri);
      webSources.push({
        title: web.title || web.uri,
        uri: web.uri,
      });
    }
  }

  return { webSources };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Fast health check endpoint for Cloud Run readiness / liveness probes
  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  // Multi-turn Gemini Editorial Assistant with Google Search Grounding
  app.post('/api/chat', async (req, res) => {
    const body = (req.body ?? {}) as ChatRequestBody;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const lang: 'en' | 'zh' = body.lang === 'zh' ? 'zh' : 'en';

    const validMessages = rawMessages
      .filter(
        (m): m is IncomingChatMessage =>
          (m?.role === 'user' || m?.role === 'model') &&
          typeof m?.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-20);

    if (validMessages.length === 0 || validMessages[validMessages.length - 1].role !== 'user') {
      res.status(400).json({
        error:
          lang === 'zh'
            ? '请输入有效的问题内容。'
            : 'Please provide a valid question to send to the assistant.',
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          lang === 'zh'
            ? '服务端尚未配置 GEMINI_API_KEY，请在 AI Studio 的 Settings > Secrets 面板中检查密钥设置。'
            : 'GEMINI_API_KEY is not configured on the server. Please check your API key in Settings > Secrets.',
      });
      return;
    }

    const latestUserMessage = validMessages[validMessages.length - 1].text.trim();
    const priorHistory = validMessages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    try {
      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history: priorHistory,
        config: {
          systemInstruction: buildSystemInstruction(lang),
          tools: [{ googleSearch: {} }],
        },
      });

      const response = await chat.sendMessage({
        message: latestUserMessage,
      });

      const reply = (response.text ?? '').trim();
      const { webSources } = extractGroundingSources(response);

      res.json({
        reply:
          reply ||
          (lang === 'zh'
            ? '未能生成回复，请稍后重试。'
            : 'No response text was returned. Please try rephrasing your question.'),
        webSources,
      });
    } catch (err: unknown) {
      const errObj = err as { status?: number; message?: string };
      const rawMessage = errObj?.message || '';
      let parsedCode: number | undefined =
        typeof errObj?.status === 'number' && errObj.status >= 400 ? errObj.status : undefined;
      let parsedStatusText = '';
      let cleanDetail = rawMessage;

      if (rawMessage.trim().startsWith('{')) {
        try {
          const parsed = JSON.parse(rawMessage) as {
            error?: { code?: number; status?: string; message?: string };
          };
          if (typeof parsed?.error?.code === 'number') {
            parsedCode = parsed.error.code;
          }
          if (typeof parsed?.error?.status === 'string') {
            parsedStatusText = parsed.error.status;
          }
          if (typeof parsed?.error?.message === 'string') {
            cleanDetail = parsed.error.message;
          }
        } catch {
          // Keep rawMessage as fallback
        }
      }

      const status = parsedCode && parsedCode >= 400 ? parsedCode : 500;
      const combined = `${parsedStatusText} ${cleanDetail}`.toUpperCase();

      let userMessage: string;
      if (status === 429 || combined.includes('RESOURCE_EXHAUSTED') || combined.includes('QUOTA')) {
        userMessage =
          lang === 'zh'
            ? '当前 Gemini API 配额已暂时用尽。请稍等片刻重试，或在 Settings > Secrets 中配置已启用结算的 API Key。'
            : 'Gemini API quota is temporarily reached. Please wait a moment and retry, or configure a billing-enabled API key in Settings > Secrets.';
      } else if (
        status === 401 ||
        status === 403 ||
        combined.includes('API_KEY_INVALID') ||
        combined.includes('PERMISSION_DENIED')
      ) {
        userMessage =
          lang === 'zh'
            ? 'Gemini API 密钥无效或权限不足，请在 Settings > Secrets 中检查您的 GEMINI_API_KEY 配置。'
            : 'The configured Gemini API key is invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.';
      } else {
        userMessage =
          cleanDetail ||
          (lang === 'zh'
            ? '暂时无法连接 Gemini 服务，请稍后重试。'
            : 'Unable to reach the Gemini API right now. Please try again shortly.');
      }

      console.error('[/api/chat] Gemini API error:', status, cleanDetail || rawMessage);
      res.status(status).json({ error: userMessage });
    }
  });

  const resolveRequestOrigin = (req: express.Request): string => {
    if (process.env.APP_URL && process.env.APP_URL.trim().length > 0) {
      return process.env.APP_URL.trim().replace(/\/+$/, '');
    }
    const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const proto = forwardedProto || req.protocol || 'http';
    const host = req.get('x-forwarded-host') || req.get('host');
    return host ? `${proto}://${host}` : '';
  };

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (req.method !== 'GET' || req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const cleanPath = req.originalUrl.split('?')[0] || '/';
        const normalizedPath = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : '/';
        const legacyRule = LEGACY_REDIRECT_RULES.find((r) => r.from === normalizedPath);
        if (legacyRule) {
          res.redirect(legacyRule.status, legacyRule.to);
          return;
        }
        const indexPath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const statusCode = isKnownAppRoute(normalizedPath) ? 200 : 404;
        const seoMeta = resolveRouteSeo({
          pathname: normalizedPath,
          lang: 'en',
          origin: resolveRequestOrigin(req),
        });
        const injectedHtml = injectSeoIntoHtml(rawHtml, seoMeta);
        const transformed = await vite.transformIndexHtml(req.originalUrl, injectedHtml);
        res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(transformed);
      } catch (err) {
        next(err);
      }
    });
  } else {
    app.use(
      '/src/assets/images',
      express.static(path.resolve(__dirname, 'src/assets/images'))
    );
    app.use(express.static(distPath, { index: false, redirect: false }));
    app.get('*', (req, res) => {
      const cleanPath = req.originalUrl.split('?')[0] || '/';
      const normalizedPath = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : '/';
      const legacyRule = LEGACY_REDIRECT_RULES.find((r) => r.from === normalizedPath);
      if (legacyRule) {
        res.redirect(legacyRule.status, legacyRule.to);
        return;
      }
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        const rawHtml = fs.readFileSync(indexFile, 'utf-8');
        const statusCode = isKnownAppRoute(normalizedPath) ? 200 : 404;
        const seoMeta = resolveRouteSeo({
          pathname: normalizedPath,
          lang: 'en',
          origin: resolveRequestOrigin(req),
        });
        res
          .status(statusCode)
          .set({ 'Content-Type': 'text/html' })
          .send(injectSeoIntoHtml(rawHtml, seoMeta));
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `PGPA server running in ${isProduction ? 'production' : 'development'} mode at http://0.0.0.0:${PORT}`
    );
  });

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
