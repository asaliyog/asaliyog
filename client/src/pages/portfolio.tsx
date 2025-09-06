import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ExternalLink, Github, Calendar, Tag } from "lucide-react";
import Header from "@/components/header";
import SimpleFooter from "@/components/simple-footer";
import type { PortfolioProject, BlogConfig, SiteConfig } from "@shared/schema";

export default function PortfolioPage() {
  const { data: projects, isLoading } = useQuery<PortfolioProject[]>({
    queryKey: ["/api/portfolio"],
  });

  const { data: config } = useQuery<BlogConfig>({
    queryKey: ["/api/config"],
  });

  const { data: siteConfig } = useQuery<SiteConfig>({
    queryKey: ["/api/site-config"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded mb-8 w-64"></div>
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-80 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const featuredProjects = projects?.filter(p => p.featured) || [];
  const otherProjects = projects?.filter(p => !p.featured) || [];

  return (
    <div className="min-h-screen bg-white">
      <Header config={config} siteConfig={siteConfig} />
      <div className="max-w-4xl mx-auto px-6 py-16">
        <header className="mb-16">
          <h1 className="boxy-title text-6xl md:text-7xl text-medium-primary mb-6" data-testid="text-page-title">
            Portfolio
          </h1>
          <p className="text-xl text-medium-secondary leading-relaxed max-w-2xl" data-testid="text-page-description">
            A collection of projects that showcase my skills in full-stack development, 
            from concept to deployment.
          </p>
        </header>

        {featuredProjects.length > 0 && (
          <section className="mb-16">
            <h2 className="boxy-title text-3xl text-medium-primary mb-8" data-testid="text-featured-title">
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} featured />
              ))}
            </div>
          </section>
        )}

        {otherProjects.length > 0 && (
          <section>
            <h2 className="boxy-title text-3xl text-medium-primary mb-8" data-testid="text-other-title">
              Other Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        )}
      </div>
      <SimpleFooter />
    </div>
  );
}

interface ProjectCardProps {
  project: PortfolioProject;
  featured?: boolean;
}

function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article 
      className={`bg-white border-2 border-medium-border rounded-lg overflow-hidden hover:border-medium-accent transition-colors ${
        featured ? 'md:col-span-2' : ''
      }`}
      data-testid={`card-project-${project.id}`}
    >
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
          {project.technologies.map((tech) => (
            <span 
              key={tech}
              className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-sm text-medium-secondary rounded-full"
              data-testid={`tag-tech-${tech.toLowerCase()}`}
            >
              <Tag className="w-3 h-3" />
              {tech}
            </span>
          ))}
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