import mongoose from 'mongoose';

const NewsletterSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, index: true }
  },
  { timestamps: true }
);

export const Newsletter = mongoose.models.Newsletter || mongoose.model('Newsletter', NewsletterSchema);

