import { Router } from 'express';

const router = Router();

// Simple optional contact endpoint
router.post('/', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' });
  }
  // In a real app, send email or save to DB. Here, just echo back.
  return res.status(201).json({ ok: true, received: { name, email, message } });
});

export default router;

