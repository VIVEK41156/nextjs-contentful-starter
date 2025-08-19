export const seedBlogs = [
  {
    id: 'getting-started-modern-business',
    title: 'Getting Started with Our Modern Business Boilerplate',
    slug: 'getting-started-modern-business',
    author: 'Team Boilerplate',
    excerpt: 'Learn how to kickstart your project with our React + Express stack.',
    content:
      'This is a sample blog post demonstrating the structure of a post. You can extend this with rich content and images.',
    tags: ['intro', 'react', 'express'],
    coverImage: '/images/blog1.jpg',
    publishedAt: new Date().toISOString()
  },
  {
    id: 'designing-delightful-ux',
    title: 'Designing Delightful UX with Tailwind and Motion',
    slug: 'designing-delightful-ux',
    author: 'Design Team',
    excerpt: 'Tips for building animated, accessible interfaces with Tailwind and Framer Motion.',
    content:
      'Animations can guide users and provide feedback. This post covers patterns and components you can adapt.',
    tags: ['design', 'tailwind', 'motion'],
    coverImage: '/images/blog2.jpg',
    publishedAt: new Date().toISOString()
  },
  {
    id: 'deploying-with-confidence',
    title: 'Deploying with Confidence',
    slug: 'deploying-with-confidence',
    author: 'Ops Team',
    excerpt: 'From development to production, best practices for smooth deployments.',
    content:
      'Use environment variables, logging, and monitoring to keep your app healthy. This sample outlines a basic checklist.',
    tags: ['devops', 'deployment'],
    coverImage: '/images/blog3.jpg',
    publishedAt: new Date().toISOString()
  }
];

export const inMemoryNewsletter = [];

