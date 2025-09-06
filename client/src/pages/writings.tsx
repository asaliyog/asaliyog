import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import SimpleFooter from "@/components/simple-footer";
import PostCard from "@/components/post-card";
import { BlogPost, BlogConfig, SiteConfig } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function WritingsPage() {
  const { data: posts, isLoading: postsLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/posts"],
  });

  const { data: config, isLoading: configLoading } = useQuery<BlogConfig>({
    queryKey: ["/api/config"],
  });

  const { data: siteConfig } = useQuery<SiteConfig>({
    queryKey: ["/api/site-config"],
  });

  if (postsLoading || configLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded mb-8 w-64"></div>
            <div className="space-y-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header config={config} siteConfig={siteConfig} />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-16">
          <h1 className="boxy-title text-6xl md:text-7xl text-medium-primary mb-6" data-testid="text-page-title">
            My Writings
          </h1>
          <p className="text-xl text-medium-secondary leading-relaxed max-w-2xl" data-testid="text-page-description">
            {config?.description || "A collection of thoughts on technology, programming, and creative development."}
          </p>
        </header>

        {/* All Posts - Medium Style */}
        <div className="space-y-12">
          {posts?.map((post, index) => (
            <div key={post.id} className={index === 0 ? "pb-8 border-b border-gray-100" : ""}>
              <PostCard post={post} featured={index === 0} />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {!posts || posts.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">No posts yet</h3>
            <p className="text-gray-600">
              Add markdown files to the posts/ directory to see them appear here.
            </p>
          </div>
        )}
      </div>
      <SimpleFooter />
    </div>
  );
}