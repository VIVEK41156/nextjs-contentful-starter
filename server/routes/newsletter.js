import { Router } from 'express';
import mongoose from 'mongoose';
import { Newsletter } from '../models/Newsletter.js';
import { inMemoryNewsletter } from '../data/seed.js';

const router = Router();

// POST /api/newsletter
router.post('/', async (req, res) => {
  const { email } = req.body || {};
  if (!email || typeof email !== 'string') {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  const isDbConnected = req.app.locals.isDbConnected && mongoose.connection.readyState === 1;
  try {
    if (isDbConnected) {
      const created = await Newsletter.findOneAndUpdate(
        { email },
        { email },
        { new: true, upsert: true }
      ).lean();
      return res.status(201).json({ ok: true, email: created.email, source: 'db' });
    }
    if (!inMemoryNewsletter.includes(email)) inMemoryNewsletter.push(email);
    return res.status(201).json({ ok: true, email, source: 'memory' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({ ok: true, email, message: 'Already subscribed' });
    }
    return res.status(500).json({ error: error.message });
  }
});

export default router;

