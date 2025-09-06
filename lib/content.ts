import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import type { PortfolioProject, Resume, SiteConfig, BlogConfig, BlogPost } from '../shared/schema';

const contentDir = path.join(process.cwd(), 'content');
const postsDir = path.join(process.cwd(), 'posts');

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    const filePath = path.join(contentDir, 'portfolio.json');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const data = JSON.parse(fileContent);
    return data.projects.sort((a: PortfolioProject, b: PortfolioProject) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch (error) {
    console.error('Error reading portfolio data:', error);
    return [];
  }
}

export async function getPortfolioProject(id: string): Promise<PortfolioProject | null> {
  const projects = await getPortfolioProjects();
  return projects.find(project => project.id === id) || null;
}

export async function getResume(): Promise<Resume> {
  try {
    const filePath = path.join(contentDir, 'resume.json');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading resume data:', error);
    // Return empty resume structure as fallback
    return {
      personalInfo: {
        name: 'Your Name',
        title: 'Developer',
        email: '',
        summary: ''
      },
      experience: [],
      education: [],
      skills: []
    };
  }
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const filePath = path.join(contentDir, 'site-config.json');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading site config:', error);
    return {
      name: 'Your Name',
      title: 'Developer',
      description: 'Portfolio website',
      tagline: 'Code, Create, Inspire'
    };
  }
}

export async function getBlogConfig(): Promise<BlogConfig> {
  try {
    const filePath = path.join(contentDir, 'blog-config.json');
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading blog config:', error);
    return {
      title: 'My Writings',
      tagline: 'Thoughts & Essays',
      description: 'A collection of thoughts on technology and programming.',
      author: 'Author'
    };
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    // Check if posts directory exists
    try {
      await fs.access(postsDir);
    } catch {
      return [];
    }

    const files = await fs.readdir(postsDir);
    const markdownFiles = files.filter(file => file.endsWith('.md'));

    const posts = await Promise.all(
      markdownFiles.map(async (file) => {
        const filePath = path.join(postsDir, file);
        const fileContent = await fs.readFile(filePath, 'utf-8');
        const { data: frontmatter, content } = matter(fileContent);

        const slug = path.basename(file, '.md');
        const readTime = calculateReadTime(content);

        return {
          id: slug,
          title: frontmatter.title || 'Untitled',
          slug,
          excerpt: frontmatter.excerpt || generateExcerpt(content),
          content,
          date: frontmatter.date || new Date().toISOString(),
          category: frontmatter.category || 'Uncategorized',
          readTime,
          views: 0,
          published: frontmatter.published !== false,
        };
      })
    );

    return posts
      .filter(post => post.published)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Error reading blog posts:', error);
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const posts = await getBlogPosts();
  return posts.find(post => post.slug === slug) || null;
}

function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

function generateExcerpt(content: string, maxLength: number = 160): string {
  const plainText = content.replace(/[#*`]/g, '').trim();
  return plainText.length > maxLength 
    ? plainText.substring(0, maxLength).trim() + '...'
    : plainText;
}