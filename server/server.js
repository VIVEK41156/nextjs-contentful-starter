import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

import { connectDatabase } from './utils/db.js';
import blogsRouter from './routes/blogs.js';
import newsletterRouter from './routes/newsletter.js';
import healthRouter from './routes/health.js';
import contactRouter from './routes/contact.js';

dotenv.config();

const app = express();

app.use(morgan('dev'));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Database connection
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/business_site';

let isDbConnected = false;

try {
  const connected = await connectDatabase(MONGODB_URI);
  isDbConnected = connected;
  console.log(`[server] MongoDB connected: ${connected}`);
} catch (err) {
  console.error('[server] MongoDB connection error:', err);
}

app.locals.isDbConnected = isDbConnected;

// Routes
app.use('/api/blogs', blogsRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);

app.get('/', (_req, res) => {
  res.json({ status: 'ok', name: 'Business Website API', db: app.locals.isDbConnected });
});

app.use((err, _req, res, _next) => {
  console.error('[server] Error handler:', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});

