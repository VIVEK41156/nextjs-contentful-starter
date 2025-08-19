import { Router } from 'express';
import mongoose from 'mongoose';
import { Blog } from '../models/Blog.js';
import { seedBlogs } from '../data/seed.js';

const router = Router();

// GET /api/blogs
router.get('/', async (req, res) => {
  const isDbConnected = req.app.locals.isDbConnected && mongoose.connection.readyState === 1;
  try {
    if (isDbConnected) {
      const blogs = await Blog.find({}).sort({ publishedAt: -1 }).lean();
      if (!blogs || blogs.length === 0) {
        return res.json(seedBlogs);
      }
      return res.json(blogs);
    }
    return res.json(seedBlogs);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// GET /api/blogs/:slug
router.get('/:slug', async (req, res) => {
  const { slug } = req.params;
  const isDbConnected = req.app.locals.isDbConnected && mongoose.connection.readyState === 1;
  try {
    if (isDbConnected) {
      const blog = await Blog.findOne({ slug }).lean();
      if (blog) return res.json(blog);
    }
    const fallback = seedBlogs.find((b) => b.slug === slug);
    if (!fallback) return res.status(404).json({ error: 'Not found' });
    return res.json(fallback);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;

