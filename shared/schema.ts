import { z } from "zod";

export const blogPostSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  content: z.string(),
  date: z.string(),
  category: z.string(),
  readTime: z.string(),
  views: z.number().default(0),
  published: z.boolean().default(true),
});

export const insertBlogPostSchema = blogPostSchema.omit({
  id: true,
  views: true,
});

export type BlogPost = z.infer<typeof blogPostSchema>;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;

export const blogConfigSchema = z.object({
  title: z.string().default("My Blog"),
  tagline: z.string().default("Thoughts & Essays"),
  description: z.string().default("A collection of my thoughts on technology, programming, and the intersection of code and creativity."),
  author: z.string().default("Anonymous"),
});

export type BlogConfig = z.infer<typeof blogConfigSchema>;

// Portfolio schemas
export const portfolioProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  longDescription: z.string().optional(),
  technologies: z.array(z.string()),
  githubUrl: z.string().optional(),
  liveUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  featured: z.boolean().default(false),
  date: z.string(),
  category: z.string(),
});

export const insertPortfolioProjectSchema = portfolioProjectSchema.omit({
  id: true,
});

export type PortfolioProject = z.infer<typeof portfolioProjectSchema>;
export type InsertPortfolioProject = z.infer<typeof insertPortfolioProjectSchema>;

// Resume schemas
export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  position: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  description: z.string(),
  highlights: z.array(z.string()),
  technologies: z.array(z.string()).optional(),
});

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  field: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  gpa: z.string().optional(),
  description: z.string().optional(),
});

export const skillSchema = z.object({
  id: z.string(),
  category: z.string(),
  skills: z.array(z.string()),
});

export const resumeSchema = z.object({
  personalInfo: z.object({
    name: z.string(),
    title: z.string(),
    email: z.string(),
    phone: z.string().optional(),
    location: z.string().optional(),
    website: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    summary: z.string(),
  }),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.array(skillSchema),
});

export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type Resume = z.infer<typeof resumeSchema>;

// Updated site config for portfolio site
export const siteConfigSchema = z.object({
  name: z.string().default("Your Name"),
  title: z.string().default("Full Stack Developer"),
  description: z.string().default("Passionate developer creating innovative solutions and sharing insights through code."),
  tagline: z.string().default("Code, Create, Inspire"),
  email: z.string().optional(),
  socialLinks: z.object({
    github: z.string().optional(),
    linkedin: z.string().optional(),
    twitter: z.string().optional(),
  }).optional(),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
