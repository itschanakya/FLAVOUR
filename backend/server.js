const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const { getDB } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Security Headers: XSS protection, anti-clickjacking, disable X-Powered-By header
// Note: contentSecurityPolicy is disabled so that dynamic print popup windows, inline scripts,
// and Cloudinary CDN assets can load seamlessly across all browsers.
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginOpenerPolicy: false,
  contentSecurityPolicy: false
}));

// Rate limiting to protect auth/OTP endpoints from brute-force and API from floods
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again shortly.' }
});
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login/OTP attempts. Please wait 15 minutes and try again.' }
});
app.use('/api', apiLimiter);
app.use('/api/auth/login', loginLimiter);
app.use('/api/auth/forgot-password', loginLimiter);

// Enable CORS with explicit origin allowlist & JSON Parsing
const allowedOrigins = new Set(
  [
    ...(process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim()).filter(Boolean) : []),
    process.env.RENDER_EXTERNAL_URL,
    'http://localhost:3001',
    'http://127.0.0.1:3001',
    'http://localhost:5000',
    'http://127.0.0.1:5000'
  ].filter(Boolean)
);
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  }
}));
app.use(express.json());

// Serve uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Request logging and cache-busting middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  if (req.url.startsWith('/api/')) {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  next();
});

// Mount API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/units', require('./routes/unitRoutes'));
app.use('/api/institutions', require('./routes/institutionRoutes'));
app.use('/api/catalog', require('./routes/catalogRoutes'));
app.use('/api/demands', require('./routes/demandRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
const billRoutes = require('./routes/billRoutes');
app.use('/api/refreshment-bills', billRoutes);
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/bill-collection', require('./routes/billCollectionRoutes'));
app.use('/api/delivery', require('./routes/deliveryRoutes'));
app.use('/api/packets', require('./routes/packetRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

app.use('/api/stream', require('./routes/streamRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'UP',
    system: 'NCC Refreshment Demand & Supply System API',
    timestamp: new Date().toISOString()
  });
});

// Global API Error Handler
app.use('/api', (err, req, res, next) => {
  console.error('API Error:', err);
  if (err instanceof require('multer').MulterError) {
    return res.status(400).json({ error: err.message || 'File upload error.' });
  }
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

// Unhandled API requests return 404 JSON, NEVER index.html
app.use('/api', (req, res) => {
  res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.originalUrl}` });
});

// Serve React frontend (check frontend/dist then backend/public)
const fs = require('fs');
const primaryBuild = path.join(__dirname, '..', 'frontend', 'dist');
const fallbackBuild = path.join(__dirname, 'public');
const activeBuild = fs.existsSync(primaryBuild) ? primaryBuild : (fs.existsSync(fallbackBuild) ? fallbackBuild : null);

if (activeBuild) {
  // Static assets with smart cache headers
  app.use(express.static(activeBuild, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html') || filePath.endsWith('sw.js') || filePath.endsWith('manifest.json')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
      } else if (filePath.includes(path.sep + 'assets' + path.sep) || filePath.includes('/assets/')) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    }
  }));

  // Missing assets in /assets must return 404, NEVER fall through to index.html!
  app.use('/assets', (req, res) => {
    res.status(404).set({
      'Content-Type': 'text/plain',
      'Cache-Control': 'no-cache, no-store, must-revalidate'
    }).send('Asset not found');
  });

  // SPA navigation fallback: serve index.html with no-cache headers for non-asset GET requests
  app.get('*', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.sendFile(path.join(activeBuild, 'index.html'));
  });
  console.log('Serving frontend from:', activeBuild);
} else {
  console.log('No frontend build found at:', primaryBuild, 'or', fallbackBuild);
}

// Start HTTP server immediately so Render detects port and serves frontend without delay
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=======================================================`);
  console.log(` NCC Refreshment API Server running on port ${PORT} (LAN 0.0.0.0)`);
  console.log(` Health check: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});

// Initialize database schema in background
getDB().then(() => {
  // Automatic daily bill reminder emails are DISABLED. Reminders are sent only when
  // the user clicks "Send Reminder" / "Remind All". Set AUTO_BILL_REMINDERS=true to re-enable.
  if (process.env.AUTO_BILL_REMINDERS === 'true' && typeof billRoutes.startDailyBillReminderScheduler === 'function') {
    billRoutes.startDailyBillReminderScheduler();
  }

  // Start automated 08:00 AM IST daily Owner Summary & PDF email scheduler
  const { startDailyOwnerReportScheduler } = require('./utils/ownerReportMailer');
  startDailyOwnerReportScheduler();
}).catch((err) => {
  console.error('Failed to initialize database:', err);
});
