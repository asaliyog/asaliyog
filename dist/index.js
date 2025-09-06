// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
var MemStorage = class {
  posts;
  config;
  portfolioProjects;
  resume;
  siteConfig;
  constructor() {
    this.posts = /* @__PURE__ */ new Map();
    this.portfolioProjects = /* @__PURE__ */ new Map();
    this.config = {
      title: "My Dev Blog",
      tagline: "Code, Learn, Share",
      description: "A personal blog where I share my coding journey, learnings, and thoughts on web development.",
      author: "Developer"
    };
    this.initializePortfolioData();
    this.initializeResumeData();
    this.initializeSiteConfig();
    this.loadPostsFromFileSystem();
  }
  async loadPostsFromFileSystem() {
    try {
      const postsDir = path.join(process.cwd(), "posts");
      try {
        await fs.access(postsDir);
      } catch {
        await fs.mkdir(postsDir, { recursive: true });
        return;
      }
      const files = await fs.readdir(postsDir);
      const markdownFiles = files.filter((file) => file.endsWith(".md"));
      for (const file of markdownFiles) {
        const filePath = path.join(postsDir, file);
        const fileContent = await fs.readFile(filePath, "utf-8");
        const { data: frontmatter, content } = matter(fileContent);
        const slug = path.basename(file, ".md");
        const readTime = this.calculateReadTime(content);
        const post = {
          id: randomUUID(),
          title: frontmatter.title || "Untitled",
          slug,
          excerpt: frontmatter.excerpt || this.generateExcerpt(content),
          content,
          date: frontmatter.date || (/* @__PURE__ */ new Date()).toISOString(),
          category: frontmatter.category || "Uncategorized",
          readTime,
          views: 0,
          published: frontmatter.published !== false
        };
        this.posts.set(slug, post);
      }
    } catch (error) {
      console.error("Error loading posts from filesystem:", error);
    }
  }
  calculateReadTime(content) {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  }
  generateExcerpt(content, maxLength = 160) {
    const plainText = content.replace(/[#*`]/g, "").trim();
    return plainText.length > maxLength ? plainText.substring(0, maxLength).trim() + "..." : plainText;
  }
  async getBlogPosts() {
    const posts = Array.from(this.posts.values()).filter((post) => post.published).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return posts;
  }
  async getBlogPost(slug) {
    const post = this.posts.get(slug);
    return post?.published ? post : void 0;
  }
  async getBlogConfig() {
    return this.config;
  }
  async incrementPostViews(slug) {
    const post = this.posts.get(slug);
    if (post) {
      post.views += 1;
      this.posts.set(slug, post);
    }
  }
  initializePortfolioData() {
    const sampleProjects = [
      {
        id: "1",
        title: "Personal Portfolio Website",
        description: "A modern, responsive portfolio site built with React and TypeScript",
        longDescription: "A comprehensive portfolio website featuring a clean design, blog integration, and responsive layout. Built with modern web technologies and optimized for performance.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
        githubUrl: "https://github.com/username/portfolio",
        liveUrl: "https://yourportfolio.com",
        featured: true,
        date: "2024-01-15",
        category: "Web Development"
      },
      {
        id: "2",
        title: "Task Management App",
        description: "A collaborative task management application with real-time updates",
        longDescription: "A full-stack task management solution with user authentication, real-time collaboration, and intuitive project organization.",
        technologies: ["React", "Express.js", "PostgreSQL", "Socket.io"],
        githubUrl: "https://github.com/username/taskapp",
        featured: false,
        date: "2023-11-20",
        category: "Full Stack"
      }
    ];
    sampleProjects.forEach((project) => {
      this.portfolioProjects.set(project.id, project);
    });
  }
  initializeResumeData() {
    this.resume = {
      personalInfo: {
        name: "Your Name",
        title: "Full Stack Developer",
        email: "your.email@example.com",
        phone: "+1 (555) 123-4567",
        location: "Your City, State",
        website: "https://yourwebsite.com",
        linkedin: "https://linkedin.com/in/yourprofile",
        github: "https://github.com/yourusername",
        summary: "Passionate full-stack developer with experience in modern web technologies. I enjoy creating efficient, scalable solutions and sharing knowledge through writing and open source contributions."
      },
      experience: [
        {
          id: "1",
          company: "Tech Company",
          position: "Senior Full Stack Developer",
          startDate: "2022-01",
          endDate: "Present",
          description: "Lead development of web applications using React, Node.js, and PostgreSQL",
          highlights: [
            "Architected and built scalable web applications serving 10k+ users",
            "Mentored junior developers and led code review processes",
            "Improved application performance by 40% through optimization"
          ],
          technologies: ["React", "Node.js", "PostgreSQL", "AWS"]
        },
        {
          id: "2",
          company: "Startup Inc",
          position: "Frontend Developer",
          startDate: "2020-06",
          endDate: "2021-12",
          description: "Developed responsive web interfaces and improved user experience",
          highlights: [
            "Built responsive interfaces for multiple client projects",
            "Collaborated with design team to implement pixel-perfect UIs",
            "Integrated third-party APIs and payment systems"
          ],
          technologies: ["React", "JavaScript", "CSS", "REST APIs"]
        }
      ],
      education: [
        {
          id: "1",
          institution: "University Name",
          degree: "Bachelor of Science",
          field: "Computer Science",
          startDate: "2016-09",
          endDate: "2020-05",
          gpa: "3.8",
          description: "Focused on software engineering, algorithms, and web development"
        }
      ],
      skills: [
        {
          id: "1",
          category: "Frontend",
          skills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"]
        },
        {
          id: "2",
          category: "Backend",
          skills: ["Node.js", "Express.js", "PostgreSQL", "REST APIs", "GraphQL"]
        },
        {
          id: "3",
          category: "Tools & Technologies",
          skills: ["Git", "Docker", "AWS", "Vercel", "Figma"]
        }
      ]
    };
  }
  initializeSiteConfig() {
    this.siteConfig = {
      name: "Your Name",
      title: "Full Stack Developer & Writer",
      description: "Passionate developer creating innovative solutions and sharing insights through code and writing.",
      tagline: "Code, Create, Inspire",
      email: "your.email@example.com",
      socialLinks: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourprofile",
        twitter: "https://twitter.com/yourusername"
      }
    };
  }
  async getPortfolioProjects() {
    const projects = Array.from(this.portfolioProjects.values()).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return projects;
  }
  async getPortfolioProject(id) {
    return this.portfolioProjects.get(id);
  }
  async getResume() {
    return this.resume;
  }
  async getSiteConfig() {
    return this.siteConfig;
  }
};
var storage = new MemStorage();

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/posts", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });
  app2.get("/api/posts/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPost(slug);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      await storage.incrementPostViews(slug);
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });
  app2.get("/api/config", async (req, res) => {
    try {
      const config = await storage.getBlogConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch config" });
    }
  });
  app2.get("/api/portfolio", async (req, res) => {
    try {
      const projects = await storage.getPortfolioProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio projects" });
    }
  });
  app2.get("/api/portfolio/:id", async (req, res) => {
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
  app2.get("/api/resume", async (req, res) => {
    try {
      const resume = await storage.getResume();
      res.json(resume);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch resume" });
    }
  });
  app2.get("/api/site-config", async (req, res) => {
    try {
      const siteConfig = await storage.getSiteConfig();
      res.json(siteConfig);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch site config" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs2 from "fs";
import path3 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path2 from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path2.resolve(import.meta.dirname, "client", "src"),
      "@shared": path2.resolve(import.meta.dirname, "shared"),
      "@assets": path2.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path2.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path2.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path3.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs2.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path3.resolve(import.meta.dirname, "public");
  if (!fs2.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path3.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path4 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path4.startsWith("/api")) {
      let logLine = `${req.method} ${path4} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
