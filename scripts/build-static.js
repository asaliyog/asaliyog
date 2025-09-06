#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Copy content files to client/public for static serving
async function buildStaticContent() {
  const contentDir = path.join(__dirname, '..', 'content');
  const publicDir = path.join(__dirname, '..', 'client', 'public', 'api');
  
  try {
    // Ensure public/api directory exists
    await fs.mkdir(publicDir, { recursive: true });
    
    // Copy content files as JSON endpoints
    const files = ['portfolio.json', 'resume.json', 'site-config.json', 'blog-config.json'];
    
    for (const file of files) {
      const srcPath = path.join(contentDir, file);
      const destPath = path.join(publicDir, file.replace('.json', ''));
      
      try {
        const content = await fs.readFile(srcPath, 'utf-8');
        await fs.writeFile(destPath, content);
        console.log(`✓ Generated ${destPath}`);
      } catch (error) {
        console.warn(`⚠ Failed to process ${file}:`, error.message);
      }
    }
    
    // Generate posts endpoint from markdown files
    await generatePostsEndpoint();
    
    console.log('✓ Static content generation complete');
  } catch (error) {
    console.error('✗ Error generating static content:', error);
    process.exit(1);
  }
}

async function generatePostsEndpoint() {
  const postsDir = path.join(__dirname, '..', 'posts');
  const publicDir = path.join(__dirname, '..', 'client', 'public', 'api');
  
  try {
    // Check if posts directory exists
    await fs.access(postsDir);
  } catch {
    // No posts directory, create empty posts array
    await fs.writeFile(path.join(publicDir, 'posts.json'), JSON.stringify([]));
    console.log('✓ Generated empty posts endpoint');
    return;
  }
  
  const { default: matter } = await import('gray-matter');
  
  try {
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
    
    const publishedPosts = posts
      .filter(post => post.published)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    // Generate individual post endpoints first
    const postsPublicDir = path.join(publicDir, 'posts');
    try {
      await fs.rm(postsPublicDir, { recursive: true, force: true });
    } catch (e) {
      // Directory might not exist, that's fine
    }
    await fs.mkdir(postsPublicDir, { recursive: true });
    
    for (const post of publishedPosts) {
      await fs.writeFile(
        path.join(postsPublicDir, post.slug),
        JSON.stringify(post)
      );
    }
    
    // Write posts endpoint (this must come after creating the posts directory)
    await fs.writeFile(
      path.join(publicDir, 'posts.json'),
      JSON.stringify(publishedPosts)
    );
    
    console.log(`✓ Generated ${publishedPosts.length} blog posts`);
  } catch (error) {
    console.warn('⚠ Error processing posts:', error.message);
    await fs.writeFile(path.join(publicDir, 'posts.json'), JSON.stringify([]));
  }
}

function calculateReadTime(content) {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

function generateExcerpt(content, maxLength = 160) {
  const plainText = content.replace(/[#*`]/g, '').trim();
  return plainText.length > maxLength 
    ? plainText.substring(0, maxLength).trim() + '...'
    : plainText;
}

buildStaticContent();