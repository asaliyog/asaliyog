import { useQuery } from "@tanstack/react-query";
import { MapPin, Mail, Phone, ExternalLink, Github, Linkedin, Calendar } from "lucide-react";
import Header from "@/components/header";
import SimpleFooter from "@/components/simple-footer";
import type { Resume, BlogConfig, SiteConfig } from "@shared/schema";

export default function ResumePage() {
  const { data: resume, isLoading } = useQuery<Resume>({
    queryKey: ["/api/resume"],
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
            <div className="space-y-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-40 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-medium-secondary">Resume not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header config={config} siteConfig={siteConfig} />
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="mb-16 text-center">
          <h1 className="boxy-title text-6xl md:text-7xl text-medium-primary mb-4" data-testid="text-name">
            {resume.personalInfo.name}
          </h1>
          <h2 className="boxy-title text-2xl text-medium-secondary mb-6" data-testid="text-title">
            {resume.personalInfo.title}
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-medium-secondary mb-8">
            {resume.personalInfo.email && (
              <a href={`mailto:${resume.personalInfo.email}`} className="flex items-center gap-2 hover:text-medium-primary transition-colors" data-testid="link-email">
                <Mail className="w-4 h-4" />
                {resume.personalInfo.email}
              </a>
            )}
            {resume.personalInfo.phone && (
              <a href={`tel:${resume.personalInfo.phone}`} className="flex items-center gap-2 hover:text-medium-primary transition-colors" data-testid="link-phone">
                <Phone className="w-4 h-4" />
                {resume.personalInfo.phone}
              </a>
            )}
            {resume.personalInfo.location && (
              <span className="flex items-center gap-2" data-testid="text-location">
                <MapPin className="w-4 h-4" />
                {resume.personalInfo.location}
              </span>
            )}
          </div>

          <div className="flex justify-center gap-6">
            {resume.personalInfo.website && (
              <a href={resume.personalInfo.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-website">
                <ExternalLink className="w-4 h-4" />
                Website
              </a>
            )}
            {resume.personalInfo.github && (
              <a href={resume.personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-github">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
            {resume.personalInfo.linkedin && (
              <a href={resume.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-medium-green hover:text-medium-primary transition-colors font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Inter' }} data-testid="link-linkedin">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            )}
          </div>
        </header>

        {/* Summary */}
        <section className="mb-16">
          <h2 className="boxy-title text-3xl text-medium-primary mb-6" data-testid="text-summary-title">Summary</h2>
          <p className="text-lg text-medium-secondary leading-relaxed" data-testid="text-summary">
            {resume.personalInfo.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-16">
          <h2 className="boxy-title text-3xl text-medium-primary mb-8" data-testid="text-experience-title">Experience</h2>
          <div className="space-y-8">
            {resume.experience.map((exp) => (
              <article key={exp.id} className="border-l-4 border-medium-accent pl-6" data-testid={`card-experience-${exp.id}`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="boxy-title text-xl text-medium-primary" data-testid={`text-position-${exp.id}`}>
                      {exp.position}
                    </h3>
                    <h4 className="text-lg text-medium-secondary font-semibold" data-testid={`text-company-${exp.id}`}>
                      {exp.company}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-medium-secondary">
                    <Calendar className="w-4 h-4" />
                    <span data-testid={`text-duration-${exp.id}`}>
                      {exp.startDate} - {exp.endDate || 'Present'}
                    </span>
                  </div>
                </div>
                
                <p className="text-medium-secondary mb-4" data-testid={`text-description-${exp.id}`}>
                  {exp.description}
                </p>
                
                <ul className="list-disc list-inside space-y-2 mb-4">
                  {exp.highlights.map((highlight, index) => (
                    <li key={index} className="text-medium-secondary" data-testid={`text-highlight-${exp.id}-${index}`}>
                      {highlight}
                    </li>
                  ))}
                </ul>
                
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-gray-100 text-sm text-medium-secondary rounded-full"
                        data-testid={`tag-tech-${tech.toLowerCase()}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-16">
          <h2 className="boxy-title text-3xl text-medium-primary mb-8" data-testid="text-education-title">Education</h2>
          <div className="space-y-8">
            {resume.education.map((edu) => (
              <article key={edu.id} className="border-l-4 border-medium-accent pl-6" data-testid={`card-education-${edu.id}`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="boxy-title text-xl text-medium-primary" data-testid={`text-degree-${edu.id}`}>
                      {edu.degree} in {edu.field}
                    </h3>
                    <h4 className="text-lg text-medium-secondary font-semibold" data-testid={`text-institution-${edu.id}`}>
                      {edu.institution}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-medium-secondary">
                    <Calendar className="w-4 h-4" />
                    <span data-testid={`text-edu-duration-${edu.id}`}>
                      {edu.startDate} - {edu.endDate || 'Present'}
                    </span>
                  </div>
                </div>
                
                {edu.gpa && (
                  <p className="text-medium-secondary mb-2" data-testid={`text-gpa-${edu.id}`}>
                    GPA: {edu.gpa}
                  </p>
                )}
                
                {edu.description && (
                  <p className="text-medium-secondary" data-testid={`text-edu-description-${edu.id}`}>
                    {edu.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="boxy-title text-3xl text-medium-primary mb-8" data-testid="text-skills-title">Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resume.skills.map((skillGroup) => (
              <div key={skillGroup.id} data-testid={`card-skill-group-${skillGroup.id}`}>
                <h3 className="boxy-title text-lg text-medium-primary mb-4" data-testid={`text-skill-category-${skillGroup.id}`}>
                  {skillGroup.category}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.skills.map((skill) => (
                    <li key={skill} className="text-medium-secondary" data-testid={`text-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
      <SimpleFooter />
    </div>
  );
}