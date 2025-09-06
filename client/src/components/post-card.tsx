import { Link } from "wouter";
import { BlogPost } from "@shared/schema";
import { ArrowRight } from "lucide-react";

interface PostCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const postDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (featured) {
    return (
      <article className="mb-12" data-testid={`card-post-${post.slug}`}>
        <div className="mb-4">
          <span className="text-xs text-medium-accent font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter' }} data-testid="text-category">
            {post.category}
          </span>
        </div>
        
        <h2 className="boxy-title text-5xl md:text-6xl text-medium-primary mb-6 leading-tight">
          <Link href={`/post/${post.slug}`} className="hover:text-medium-secondary transition-colors" data-testid="link-post-title">
            {post.title}
          </Link>
        </h2>
        
        <p className="text-2xl text-medium-secondary mb-8 leading-relaxed font-light" data-testid="text-excerpt">
          {post.excerpt}
        </p>
        
        <div className="flex items-center text-sm text-medium-secondary mb-8">
          <time dateTime={post.date} data-testid="text-date">{postDate}</time>
          <span className="mx-2">·</span>
          <span data-testid="text-readtime">{post.readTime}</span>
          <span className="mx-2">·</span>
          <span data-testid="text-views">{post.views} views</span>
        </div>
        
        <Link 
          href={`/post/${post.slug}`} 
          className="text-medium-accent hover:text-medium-primary font-medium"
          data-testid="link-read-post"
        >
          Continue reading →
        </Link>
      </article>
    );
  }

  return (
    <article className="py-8" data-testid={`card-post-${post.slug}`}>
      <div className="mb-3">
        <span className="text-xs text-medium-accent font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter' }} data-testid="text-category">
          {post.category}
        </span>
      </div>
      
      <h2 className="boxy-title text-3xl md:text-4xl text-medium-primary mb-4 leading-tight">
        <Link href={`/post/${post.slug}`} className="hover:text-medium-secondary transition-colors" data-testid="link-post-title">
          {post.title}
        </Link>
      </h2>
      
      <p className="text-lg text-medium-secondary mb-6 leading-relaxed" data-testid="text-excerpt">
        {post.excerpt}
      </p>
      
      <div className="flex items-center text-sm text-medium-secondary">
        <time dateTime={post.date} data-testid="text-date">{postDate}</time>
        <span className="mx-2">·</span>
        <span data-testid="text-readtime">{post.readTime}</span>
        <span className="mx-2">·</span>
        <span data-testid="text-views">{post.views} views</span>
      </div>
    </article>
  );
}
