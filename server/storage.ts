import { type BlogPost, type InsertBlogPost, type BlogConfig, type PortfolioProject, type Resume, type SiteConfig } from "@shared/schema";
import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

export interface IStorage {
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | undefined>;
  getBlogConfig(): Promise<BlogConfig>;
  incrementPostViews(slug: string): Promise<void>;
  
  // Portfolio methods
  getPortfolioProjects(): Promise<PortfolioProject[]>;
  getPortfolioProject(id: string): Promise<PortfolioProject | undefined>;
  
  // Resume methods
  getResume(): Promise<Resume>;
  
  // Site config methods
  getSiteConfig(): Promise<SiteConfig>;
}

export class MemStorage implements IStorage {
  private posts: Map<string, BlogPost>;
  private config: BlogConfig;
  private portfolioProjects: Map<string, PortfolioProject>;
  private resume!: Resume;
  private siteConfig!: SiteConfig;

  constructor() {
    this.posts = new Map();
    this.portfolioProjects = new Map();
    this.config = {
      title: "My Dev Blog",
      tagline: "Code, Learn, Share",
      description: "A personal blog where I share my coding journey, learnings, and thoughts on web development.",
      author: "Developer",
    };
    this.initializePortfolioData();
    this.initializeResumeData();
    this.initializeSiteConfig();
    this.loadPostsFromFileSystem();
  }

  private async loadPostsFromFileSystem(): Promise<void> {
    try {
      const postsDir = path.join(process.cwd(), "posts");
      
      try {
        await fs.access(postsDir);
      } catch {
        // Posts directory doesn't exist, create it with sample posts
        await fs.mkdir(postsDir, { recursive: true });
        return;
      }

      const files = await fs.readdir(postsDir);
      const markdownFiles = files.filter(file => file.endsWith('.md'));

      for (const file of markdownFiles) {
        const filePath = path.join(postsDir, file);
        const fileContent = await fs.readFile(filePath, 'utf-8');
        const { data: frontmatter, content } = matter(fileContent);

        const slug = path.basename(file, '.md');
        const readTime = this.calculateReadTime(content);

        const post: BlogPost = {
          id: randomUUID(),
          title: frontmatter.title || "Untitled",
          slug,
          excerpt: frontmatter.excerpt || this.generateExcerpt(content),
          content,
          date: frontmatter.date || new Date().toISOString(),
          category: frontmatter.category || "Uncategorized",
          readTime,
          views: 0,
          published: frontmatter.published !== false,
        };

        this.posts.set(slug, post);
      }
    } catch (error) {
      console.error("Error loading posts from filesystem:", error);
    }
  }

  private calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  }

  private generateExcerpt(content: string, maxLength: number = 160): string {
    const plainText = content.replace(/[#*`]/g, '').trim();
    return plainText.length > maxLength 
      ? plainText.substring(0, maxLength).trim() + "..."
      : plainText;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    const posts = Array.from(this.posts.values())
      .filter(post => post.published)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return posts;
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    const post = this.posts.get(slug);
    return post?.published ? post : undefined;
  }

  async getBlogConfig(): Promise<BlogConfig> {
    return this.config;
  }

  async incrementPostViews(slug: string): Promise<void> {
    const post = this.posts.get(slug);
    if (post) {
      post.views += 1;
      this.posts.set(slug, post);
    }
  }

  private initializePortfolioData(): void {
    const sampleProjects: PortfolioProject[] = [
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
        category: "Web Development",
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
        category: "Full Stack",
      },
    ];

    sampleProjects.forEach(project => {
      this.portfolioProjects.set(project.id, project);
    });
  }

  private initializeResumeData(): void {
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
        summary: "Passionate full-stack developer with experience in modern web technologies. I enjoy creating efficient, scalable solutions and sharing knowledge through writing and open source contributions.",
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
            "Improved application performance by 40% through optimization",
          ],
          technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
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
            "Integrated third-party APIs and payment systems",
          ],
          technologies: ["React", "JavaScript", "CSS", "REST APIs"],
        },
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
          description: "Focused on software engineering, algorithms, and web development",
        },
      ],
      skills: [
        {
          id: "1",
          category: "Frontend",
          skills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"],
        },
        {
          id: "2",
          category: "Backend",
          skills: ["Node.js", "Express.js", "PostgreSQL", "REST APIs", "GraphQL"],
        },
        {
          id: "3",
          category: "Tools & Technologies",
          skills: ["Git", "Docker", "AWS", "Vercel", "Figma"],
        },
      ],
    };
  }

  private initializeSiteConfig(): void {
    this.siteConfig = {
      name: "Your Name",
      title: "Full Stack Developer & Writer",
      description: "Passionate developer creating innovative solutions and sharing insights through code and writing.",
      tagline: "Code, Create, Inspire",
      email: "your.email@example.com",
      socialLinks: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourprofile",
        twitter: "https://twitter.com/yourusername",
      },
    };
  }

  async getPortfolioProjects(): Promise<PortfolioProject[]> {
    const projects = Array.from(this.portfolioProjects.values())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return projects;
  }

  async getPortfolioProject(id: string): Promise<PortfolioProject | undefined> {
    return this.portfolioProjects.get(id);
  }

  async getResume(): Promise<Resume> {
    return this.resume;
  }

  async getSiteConfig(): Promise<SiteConfig> {
    return this.siteConfig;
  }
}

export const storage = new MemStorage();
