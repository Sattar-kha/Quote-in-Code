import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateCareerApplication,
  validateInquiry,
} from './src/utils/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');
const APPLICATIONS_FILE = path.resolve(DATA_DIR, 'applications.json');

interface StoredRecord {
  id: string;
  createdAt: string;
  [key: string]: unknown;
}

// Simple per-IP in-memory rate limiter (15 requests per 15 minutes per endpoint)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 15;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return false;
}

function getSafeDataPath(target: string): string {
  const resolved = path.resolve(target);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path.');
  }
  return resolved;
}

async function readRecords(filePath: string): Promise<StoredRecord[]> {
  const safePath = getSafeDataPath(filePath);
  try {
    const raw = await fs.readFile(safePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function appendRecord(
  filePath: string,
  record: StoredRecord
): Promise<number> {
  const safePath = getSafeDataPath(filePath);
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readRecords(safePath);
  existing.push(record);
  await fs.writeFile(safePath, JSON.stringify(existing, null, 2), 'utf-8');
  return existing.length;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function forwardToWebhook(
  eventType: 'inquiry' | 'career_application',
  record: StoredRecord
): Promise<boolean> {
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl || !isSafeWebhookUrl(webhookUrl)) {
    return false;
  }
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: eventType, payload: record }),
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Expose only non-PII submission count for optional threshold features
  app.get('/api/inquiries/count', async (_req: Request, res: Response) => {
    try {
      const records = await readRecords(INQUIRIES_FILE);
      res.json({ count: records.length });
    } catch {
      res.status(500).json({ error: 'Unable to read submission status.' });
    }
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`inquiry:${clientIp}`)) {
      res.status(429).json({
        error: 'Too many submissions from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const validation = validateInquiry(req.body);
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const id = `QIC-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const record: StoredRecord = {
      id,
      createdAt: new Date().toISOString(),
      ...validation.data,
    };

    try {
      const totalSubmissions = await appendRecord(INQUIRIES_FILE, record);
      const webhookForwarded = await forwardToWebhook('inquiry', record);
      res.status(201).json({
        id,
        receivedAt: record.createdAt,
        totalSubmissions,
        webhookForwarded,
        message: 'Your inquiry has been received and saved.',
      });
    } catch (err) {
      console.error('Failed to persist inquiry:', err);
      res.status(500).json({
        error: 'We could not save your inquiry right now. Please try again or email us directly.',
      });
    }
  });

  app.post('/api/careers/apply', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`career:${clientIp}`)) {
      res.status(429).json({
        error: 'Too many applications submitted recently. Please try again shortly.',
      });
      return;
    }

    const validation = validateCareerApplication(req.body);
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        error: 'Please complete all required application fields.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const id = `APP-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const record: StoredRecord = {
      id,
      createdAt: new Date().toISOString(),
      ...validation.data,
    };

    try {
      await appendRecord(APPLICATIONS_FILE, record);
      const webhookForwarded = await forwardToWebhook('career_application', record);
      res.status(201).json({
        id,
        receivedAt: record.createdAt,
        webhookForwarded,
        message: 'Your application has been received.',
      });
    } catch (err) {
      console.error('Failed to persist application:', err);
      res.status(500).json({
        error: 'We could not submit your application right now. Please try again later.',
      });
    }
  });

  // Unknown API routes return JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Quote in Code server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
