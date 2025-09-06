import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/header";
import SimpleFooter from "@/components/simple-footer";
import { BlogPost, BlogConfig, SiteConfig, PortfolioProject } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Github, Linkedin, Mail, ExternalLink, ArrowRight, Calendar, Tag } from "lucide-react";

export default function Home() {
  const { data: siteConfig, isLoading: siteConfigLoading } = useQuery<SiteConfig>({
    queryKey: ["/api/site-config"],
  });

  const { data: config, isLoading: configLoading } = useQuery<BlogConfig>({
    queryKey: ["/api/config"],
  });

  const { data: projects, isLoading: projectsLoading } = useQuery<PortfolioProject[]>({
    queryKey: ["/api/portfolio"],
  });

  const { data: posts, isLoading: postsLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/posts"],
  });

  const featuredProjects = projects?.filter(p => p.featured).slice(0, 2) || [];
  const recentPosts = posts?.slice(0, 3) || [];

  if (siteConfigLoading || configLoading || projectsLoading || postsLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header config={undefined} siteConfig={undefined} />
        <main className="max-w-4xl mx-auto px-6 py-16">
          <div className="animate-pulse">
            <div className="h-16 bg-gray-200 rounded mb-8 w-96"></div>
            <div className="h-6 bg-gray-200 rounded mb-12 w-[500px]"></div>
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {[1, 2].map((i) => (
                <div key={i} className="h-80 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header config={config} siteConfig={siteConfig} />
      
      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="boxy-title text-6xl md:text-8xl text-medium-primary mb-6" data-testid="text-name">
            {siteConfig?.name || "Your Name"}
          </h1>
          <h2 className="boxy-title text-2xl md:text-3xl text-medium-secondary mb-8" data-testid="text-title">
            {siteConfig?.title || "Full Stack Developer"}
          </h2>
          <p className="text-xl text-medium-secondary leading-relaxed max-w-2xl mx-auto mb-8" data-testid="text-description">
            {siteConfig?.description || "Passionate developer creating innovative solutions and sharing insights through code."}
          </p>
          
          <div className="flex justify-center gap-6">
            {siteConfig?.email && (
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-email">
                <Mail className="w-4 h-4" />
                Contact
              </a>
            )}
            {siteConfig?.socialLinks?.github && (
              <a href={siteConfig.socialLinks.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-github">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
            {siteConfig?.socialLinks?.linkedin && (
              <a href={siteConfig.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-linkedin">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            )}
          </div>
        </section>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center justify-between mb-12">
              <h2 className="boxy-title text-4xl text-medium-primary" data-testid="text-featured-projects-title">
                Featured Projects
              </h2>
              <Link href="/portfolio" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-view-all-projects">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <FeaturedProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        )}

        {/* Recent Writings */}
        {recentPosts.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center justify-between mb-12">
              <h2 className="boxy-title text-4xl text-medium-primary" data-testid="text-recent-writings-title">
                Recent Writings
              </h2>
              <Link href="/writings" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-view-all-writings">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="space-y-8">
              {recentPosts.map((post) => (
                <RecentPostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}
        
        {/* CTA Section */}
        <section className="text-center py-16 border-t border-gray-100">
          <h2 className="boxy-title text-3xl text-medium-primary mb-6" data-testid="text-cta-title">
            Let's Work Together
          </h2>
          <p className="text-xl text-medium-secondary mb-8 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/resume" className="bg-medium-green text-white px-8 py-3 font-bold uppercase tracking-wide hover:bg-medium-primary transition-colors" style={{ fontFamily: 'Inter' }} data-testid="button-view-resume">
              View Resume
            </Link>
            {siteConfig?.email && (
              <a href={`mailto:${siteConfig.email}`} className="border-2 border-medium-primary text-medium-primary px-8 py-3 font-bold uppercase tracking-wide hover:bg-medium-primary hover:text-white transition-colors" style={{ fontFamily: 'Inter' }} data-testid="button-contact">
                Get in Touch
              </a>
            )}
          </div>
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}

interface FeaturedProjectCardProps {
  project: PortfolioProject;
}

function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <article className="bg-white border-2 border-medium-border rounded-lg overflow-hidden hover:border-medium-accent transition-colors" data-testid={`card-featured-project-${project.id}`}>
      {project.imageUrl && (
        <div className="aspect-video bg-gray-100">
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover"
            data-testid={`img-project-${project.id}`}
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-xs text-medium-accent font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter' }} data-testid={`text-category-${project.id}`}>
            {project.category}
          </span>
          <div className="flex items-center gap-1 text-sm text-medium-secondary">
            <Calendar className="w-4 h-4" />
            <time data-testid={`text-date-${project.id}`}>
              {new Date(project.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long' 
              })}
            </time>
          </div>
        </div>

        <h3 className="boxy-title text-2xl text-medium-primary mb-3" data-testid={`text-title-${project.id}`}>
          {project.title}
        </h3>
        
        <p className="text-medium-secondary mb-4 leading-relaxed" data-testid={`text-description-${project.id}`}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.slice(0, 3).map((tech) => (
            <span 
              key={tech}
              className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-sm text-medium-secondary rounded-full"
              data-testid={`tag-tech-${tech.toLowerCase()}`}
            >
              <Tag className="w-3 h-3" />
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-sm text-medium-secondary rounded-full">
              +{project.technologies.length - 3} more
            </span>
          )}
        </div>

        <div className="flex gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm"
              style={{ fontFamily: 'Inter' }}
              data-testid={`link-live-${project.id}`}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm"
              style={{ fontFamily: 'Inter' }}
              data-testid={`link-github-${project.id}`}
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

interface RecentPostCardProps {
  post: BlogPost;
}

function RecentPostCard({ post }: RecentPostCardProps) {
  return (
    <article className="border-l-4 border-medium-accent pl-6" data-testid={`card-recent-post-${post.id}`}>
      <div className="flex items-center gap-4 mb-3">
        <span className="text-xs text-medium-accent font-bold uppercase tracking-widest" style={{ fontFamily: 'Inter' }} data-testid={`text-category-${post.id}`}>
          {post.category}
        </span>
        <time className="text-sm text-medium-secondary" data-testid={`text-date-${post.id}`}>
          {new Date(post.date).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </time>
        <span className="text-sm text-medium-secondary" data-testid={`text-read-time-${post.id}`}>
          {post.readTime}
        </span>
      </div>
      
      <h3 className="boxy-title text-xl text-medium-primary mb-3" data-testid={`text-title-${post.id}`}>
        <Link href={`/post/${post.slug}`} className="hover:text-medium-secondary transition-colors">
          {post.title}
        </Link>
      </h3>
      
      <p className="text-medium-secondary leading-relaxed" data-testid={`text-excerpt-${post.id}`}>
        {post.excerpt}
      </p>
    </article>
  );
}
