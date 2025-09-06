import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import SimpleFooter from "@/components/simple-footer";
import { BlogPost, BlogConfig } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Post() {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading: postLoading } = useQuery<BlogPost>({
    queryKey: ["/api/posts", slug],
  });

  const { data: config, isLoading: configLoading } = useQuery<BlogConfig>({
    queryKey: ["/api/config"],
  });

  if (postLoading || configLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header config={undefined} />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-12 w-full mb-4" />
          <Skeleton className="h-6 w-96 mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </main>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Header config={config} />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post not found</h1>
            <p className="text-gray-600 mb-8">The post you're looking for doesn't exist.</p>
            <Link href="/">
              <Button data-testid="button-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const postDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-white">
      <Header config={config} />
      
      <main className="max-w-3xl mx-auto px-6 py-12">
        <div>
          <Link href="/">
            <Button variant="ghost" className="mb-8 text-medium-secondary hover:text-medium-primary" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <article>
            <header className="mb-12">
              <div className="mb-6">
                <span className="text-xs text-medium-accent font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter' }} data-testid="text-category">
                  {post.category}
                </span>
              </div>
              
              <h1 className="boxy-title text-5xl md:text-6xl text-medium-primary mb-8 leading-tight" data-testid="text-title">
                {post.title}
              </h1>
              
              <p className="text-2xl text-medium-secondary mb-8 leading-relaxed font-light" data-testid="text-excerpt">
                {post.excerpt}
              </p>
              
              <div className="flex items-center text-sm text-medium-secondary pb-8 border-b border-gray-100">
                <time dateTime={post.date} data-testid="text-date">{postDate}</time>
                <span className="mx-2">·</span>
                <span data-testid="text-readtime">{post.readTime}</span>
                <span className="mx-2">·</span>
                <span data-testid="text-views">{post.views} views</span>
              </div>
            </header>

          <div className="prose prose-xl max-w-none mt-12" data-testid="text-content">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.trim() === '') return null;
              
              if (paragraph.startsWith('# ')) {
                return (
                  <h1 key={index} className="boxy-title text-4xl text-medium-primary mt-12 mb-6">
                    {paragraph.substring(2)}
                  </h1>
                );
              }
              
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="boxy-title text-3xl text-medium-primary mt-10 mb-5">
                    {paragraph.substring(3)}
                  </h2>
                );
              }
              
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="boxy-title text-2xl text-medium-primary mt-8 mb-4">
                    {paragraph.substring(4)}
                  </h3>
                );
              }
              
              return (
                <p key={index} className="boxy-body text-medium-primary mb-8">
                  {paragraph}
                </p>
              );
            })}
          </div>

            <footer className="mt-16 pt-8 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm text-medium-secondary">
                <div className="flex items-center space-x-4">
                  <span data-testid="text-views">{post.views} views</span>
                  <button className="text-medium-accent hover:text-medium-primary">👏 Clap</button>
                </div>
                <Link href="/" className="text-medium-accent hover:text-medium-primary" data-testid="link-home">
                  ← More posts
                </Link>
              </div>
            </footer>
          </article>
        </div>
      </main>

      <SimpleFooter />
    </div>
  );
}
