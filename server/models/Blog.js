import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    author: { type: String, default: 'Admin' },
    excerpt: { type: String },
    content: { type: String, required: true },
    tags: [{ type: String }],
    coverImage: { type: String },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Blog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema);

