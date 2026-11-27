import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { DEFAULT_SITE_CONTENT } from './src/data/defaultContent.ts';
import type { InquiryItem, SiteContent } from './src/types/content.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const UPLOADS_DIR = path.resolve(PUBLIC_DIR, 'uploads');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

const CONTENT_FILE = path.join(DATA_DIR, 'cms-content.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Signing key strictly in server memory fallback if SESSION_SECRET is unset
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

interface StoredAdminAuth {
  salt: string;
  hash: string;
  createdAt: string;
}

function getEnvPasscode(): string {
  return process.env.ADMIN_PASSCODE?.trim() || '';
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath: string, data: unknown): void {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function getStoredContent(): SiteContent {
  if (!fs.existsSync(CONTENT_FILE)) {
    writeJsonFile(CONTENT_FILE, DEFAULT_SITE_CONTENT);
    return DEFAULT_SITE_CONTENT;
  }
  const stored = readJsonFile<SiteContent>(CONTENT_FILE, DEFAULT_SITE_CONTENT);
  const rawPortfolios = Array.isArray(stored.portfolios)
    ? stored.portfolios
    : DEFAULT_SITE_CONTENT.portfolios ?? [];
  const enrichedPortfolios = rawPortfolios.map((pf) => {
    if (Array.isArray(pf.imageUrls) && pf.imageUrls.length > 0) {
      return pf;
    }
    const defaultMatch = DEFAULT_SITE_CONTENT.portfolios?.find((d) => d.id === pf.id);
    const fallbackUrls =
      defaultMatch?.imageUrls && defaultMatch.imageUrls.length > 0
        ? defaultMatch.imageUrls
        : [pf.imageUrl];
    return {
      ...pf,
      imageUrl: fallbackUrls[0] || pf.imageUrl,
      imageUrls: fallbackUrls,
    };
  });
  return {
    ...stored,
    portfolios: enrichedPortfolios,
  };
}

function getStoredInquiries(): InquiryItem[] {
  return readJsonFile<InquiryItem[]>(INQUIRIES_FILE, []);
}

function isSafeMediaUrl(url: string): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeSiteContentUrls(content: SiteContent): SiteContent {
  const safeUrl = (candidate: string, fallback: string) =>
    isSafeMediaUrl(candidate) ? candidate.trim() : fallback;

  return {
    ...content,
    contact: {
      ...content.contact,
      logoUrl: safeUrl(content.contact.logoUrl, DEFAULT_SITE_CONTENT.contact.logoUrl),
    },
    heroSlides: content.heroSlides.map((slide, idx) => ({
      ...slide,
      imageUrl: safeUrl(
        slide.imageUrl,
        DEFAULT_SITE_CONTENT.heroSlides[idx]?.imageUrl || '/images/artalog/gal_15.jpg'
      ),
    })),
    about: {
      ...content.about,
      imageUrl: safeUrl(content.about.imageUrl, DEFAULT_SITE_CONTENT.about.imageUrl),
    },
    vision: {
      ...content.vision,
      supportingImages: content.vision.supportingImages.map((img, idx) => ({
        ...img,
        url: safeUrl(
          img.url,
          DEFAULT_SITE_CONTENT.vision.supportingImages[idx]?.url || '/images/artalog/visi_tugboat.jpg'
        ),
      })),
    },
    services: {
      ...content.services,
      items: content.services.items.map((srv, idx) => ({
        ...srv,
        imageUrl: safeUrl(
          srv.imageUrl,
          DEFAULT_SITE_CONTENT.services.items[idx]?.imageUrl || '/images/artalog/service_trucking.jpg'
        ),
      })),
    },
    legal: {
      ...content.legal,
      nibCertImage: safeUrl(content.legal.nibCertImage, DEFAULT_SITE_CONTENT.legal.nibCertImage),
      kbliLampiranImage: safeUrl(
        content.legal.kbliLampiranImage,
        DEFAULT_SITE_CONTENT.legal.kbliLampiranImage
      ),
      npwpFrontImage: safeUrl(
        content.legal.npwpFrontImage,
        DEFAULT_SITE_CONTENT.legal.npwpFrontImage
      ),
      npwpBackImage: safeUrl(content.legal.npwpBackImage, DEFAULT_SITE_CONTENT.legal.npwpBackImage),
    },
    gallery: content.gallery.map((item) => ({
      ...item,
      imageUrl: safeUrl(item.imageUrl, '/images/artalog/gal_01.jpg'),
    })),
    portfolios: Array.isArray(content.portfolios)
      ? content.portfolios.map((pf) => {
          const rawUrls = Array.isArray(pf.imageUrls) && pf.imageUrls.length > 0 ? pf.imageUrls : [pf.imageUrl];
          const safeUrls = rawUrls.map((u) => safeUrl(u, '/images/artalog/gal_28.jpg'));
          return {
            ...pf,
            imageUrl: safeUrls[0] || '/images/artalog/gal_28.jpg',
            imageUrls: safeUrls,
          };
        })
      : DEFAULT_SITE_CONTENT.portfolios,
  };
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function issueToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
  const sigBuf = Buffer.from(sigB64);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  if (!verifyToken(req.headers.authorization)) {
    res.status(401).json({ error: 'Sesi admin tidak valid atau telah berakhir. Silakan login ulang.' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  // Serve extracted PDF images and admin-uploaded assets
  app.use('/images', express.static(path.join(PUBLIC_DIR, 'images')));
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Public content endpoint
  app.get('/api/content', (_req, res) => {
    const content = getStoredContent();
    res.json(content);
  });

  // Public inquiry submission endpoint
  app.post('/api/inquiries', (req, res) => {
    const body = req.body as Partial<InquiryItem>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const serviceType = typeof body.serviceType === 'string' ? body.serviceType.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Nama lengkap wajib diisi.' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Format email tidak valid.' });
      return;
    }
    if (!phone || phone.length < 7) {
      res.status(400).json({ error: 'Nomor telepon / WhatsApp wajib diisi.' });
      return;
    }
    if (!message || message.length < 5) {
      res.status(400).json({ error: 'Detail kebutuhan proyek wajib diisi.' });
      return;
    }

    const inquiry: InquiryItem = {
      id: crypto.randomUUID(),
      name: name.slice(0, 120),
      company: company.slice(0, 140),
      email: email.slice(0, 140),
      phone: phone.slice(0, 40),
      serviceType: serviceType.slice(0, 100) || 'Project Logistik Terintegrasi',
      message: message.slice(0, 2000),
      status: 'baru',
      createdAt: new Date().toISOString(),
    };

    const existing = getStoredInquiries();
    writeJsonFile(INQUIRIES_FILE, [inquiry, ...existing]);
    res.status(201).json({ ok: true, inquiry });
  });

  // Auth status
  app.get('/api/auth/status', (req, res) => {
    const envPasscode = getEnvPasscode();
    const hasFileAuth = fs.existsSync(AUTH_FILE);
    res.json({
      configured: Boolean(envPasscode) || hasFileAuth,
      usingEnvPasscode: Boolean(envPasscode),
      authenticated: verifyToken(req.headers.authorization),
    });
  });

  // First-run atomic admin password claim (only when ADMIN_PASSCODE env is unset and no auth file exists)
  app.post('/api/auth/setup', (req, res) => {
    if (getEnvPasscode()) {
      res.status(409).json({
        error: 'Password admin sudah dikonfigurasi melalui pengaturan environment server.',
      });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'Password admin minimal 6 karakter.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const record: StoredAdminAuth = {
      salt,
      hash: hashPassword(password, salt),
      createdAt: new Date().toISOString(),
    };

    try {
      // Atomic exclusive create prevents race conditions on initial setup
      fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), { encoding: 'utf8', flag: 'wx' });
    } catch {
      res.status(409).json({
        error: 'Akun admin sudah pernah dibuat. Silakan login dengan password yang terdaftar.',
      });
      return;
    }

    const token = issueToken();
    res.status(201).json({ token });
  });

  // Admin login
  app.post('/api/auth/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Password wajib diisi.' });
      return;
    }

    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      if (!timingSafeEqualStr(password, envPasscode)) {
        res.status(401).json({ error: 'Password admin tidak sesuai.' });
        return;
      }
      res.json({ token: issueToken() });
      return;
    }

    if (!fs.existsSync(AUTH_FILE)) {
      res.status(404).json({ error: 'Admin belum dikonfigurasi. Silakan buat password admin terlebih dahulu.' });
      return;
    }

    const stored = readJsonFile<StoredAdminAuth | null>(AUTH_FILE, null);
    if (!stored?.salt || !stored?.hash) {
      res.status(500).json({ error: 'Konfigurasi kredensial admin tidak valid.' });
      return;
    }

    const computed = hashPassword(password, stored.salt);
    const bufA = Buffer.from(computed, 'hex');
    const bufB = Buffer.from(stored.hash, 'hex');
    if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
      res.status(401).json({ error: 'Password admin tidak sesuai.' });
      return;
    }

    res.json({ token: issueToken() });
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.json({ ok: true });
  });

  // Protected: update CMS content
  app.put('/api/admin/content', requireAdmin, (req, res) => {
    const candidate = req.body as SiteContent;
    if (
      !candidate ||
      typeof candidate !== 'object' ||
      !candidate.contact ||
      !Array.isArray(candidate.heroSlides) ||
      candidate.heroSlides.length === 0 ||
      !Array.isArray(candidate.gallery)
    ) {
      res.status(400).json({ error: 'Struktur konten tidak valid.' });
      return;
    }

    const interval = Number(candidate.heroIntervalSeconds);
    const normalized: SiteContent = sanitizeSiteContentUrls({
      ...candidate,
      heroIntervalSeconds: Number.isFinite(interval) && interval >= 2 && interval <= 30 ? interval : 4,
    });

    writeJsonFile(CONTENT_FILE, normalized);
    res.json({ ok: true, content: normalized });
  });

  // Protected: reset content to PDF defaults
  app.post('/api/admin/reset', requireAdmin, (_req, res) => {
    writeJsonFile(CONTENT_FILE, DEFAULT_SITE_CONTENT);
    res.json({ ok: true, content: DEFAULT_SITE_CONTENT });
  });

  // Protected: secure image upload
  app.post('/api/admin/upload', requireAdmin, (req, res) => {
    const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : '';
    const base64Data = typeof req.body?.base64Data === 'string' ? req.body.base64Data : '';

    const extMap: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/jpg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
    };
    const ext = extMap[mimeType.toLowerCase()];
    if (!ext || !base64Data) {
      res.status(400).json({ error: 'Format gambar harus JPG, PNG, atau WEBP.' });
      return;
    }

    const cleanB64 = base64Data.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
    const buffer = Buffer.from(cleanB64, 'base64');
    if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
      res.status(400).json({ error: 'Ukuran gambar maksimal 5 MB.' });
      return;
    }

    // Verify magic bytes
    const isJpg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng =
      buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    const isWebp =
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';

    if ((ext === '.jpg' && !isJpg) || (ext === '.png' && !isPng) || (ext === '.webp' && !isWebp)) {
      res.status(400).json({ error: 'Isi file gambar tidak cocok dengan tipe file.' });
      return;
    }

    const filename = `${crypto.randomUUID()}${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Path penyimpanan tidak valid.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ url: `/uploads/${filename}` });
  });

  // Protected: manage inquiries
  app.get('/api/admin/inquiries', requireAdmin, (_req, res) => {
    res.json(getStoredInquiries());
  });

  app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const status = req.body?.status;
    if (status !== 'baru' && status !== 'diproses' && status !== 'selesai') {
      res.status(400).json({ error: 'Status tidak valid.' });
      return;
    }
    const items = getStoredInquiries();
    const updated = items.map((item) => (item.id === id ? { ...item, status } : item));
    writeJsonFile(INQUIRIES_FILE, updated);
    res.json({ ok: true, inquiries: updated });
  });

  app.delete('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const items = getStoredInquiries().filter((item) => item.id !== id);
    writeJsonFile(INQUIRIES_FILE, items);
    res.json({ ok: true, inquiries: items });
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`ARTALOG server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
