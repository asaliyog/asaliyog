import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all blog posts
  app.get("/api/posts", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  // Get a specific blog post by slug
  app.get("/api/posts/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPost(slug);
      
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      // Increment view count
      await storage.incrementPostViews(slug);
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  // Get blog configuration
  app.get("/api/config", async (req, res) => {
    try {
      const config = await storage.getBlogConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch config" });
    }
  });

  // Get all portfolio projects
  app.get("/api/portfolio", async (req, res) => {
    try {
      const projects = await storage.getPortfolioProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio projects" });
    }
  });

  // Get a specific portfolio project by ID
  app.get("/api/portfolio/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const project = await storage.getPortfolioProject(id);
      
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  // Get resume data
  app.get("/api/resume", async (req, res) => {
    try {
      const resume = await storage.getResume();
      res.json(resume);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch resume" });
    }
  });

  // Get site configuration
  app.get("/api/site-config", async (req, res) => {
    try {
      const siteConfig = await storage.getSiteConfig();
      res.json(siteConfig);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch site config" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
