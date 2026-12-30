import { CheckCircle2, ExternalLink, Github, Globe } from 'lucide-react';
import GlassCard from './GlassCard';

export default function ProjectCard({ project, delay, onPlaceholderAction }) {
  const handleGitHubClick = (event) => {
    if (!project.githubUrl) {
      event.preventDefault();
      onPlaceholderAction(
        `GitHub repository link for "${project.title}" is a placeholder. Add your repository URL in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <GlassCard className="project-card" delay={delay}>
      <div className="project-media">
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          className="project-screenshot"
          loading="lazy"
        />
        <span className="project-category-badge">{project.category}</span>
        {project.status && <span className="project-status-badge">{project.status}</span>}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <div className="project-features">
            <span className="project-features-heading">Key Features</span>
            <ul className="project-features-list">
              {project.features.map((feature) => (
                <li key={feature} className="project-feature-item">
                  <CheckCircle2 size={14} className="project-feature-icon" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-tech-list" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="project-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className={`project-actions ${project.liveDemoUrl ? 'project-actions--dual' : ''}`}>
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary project-action-btn"
            >
              <Globe size={16} aria-hidden="true" />
              <span>Live Demo</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          <a
            href={project.githubUrl || '#projects'}
            target={project.githubUrl ? '_blank' : undefined}
            rel={project.githubUrl ? 'noopener noreferrer' : undefined}
            className={`btn btn-secondary ${
              project.liveDemoUrl ? 'project-action-btn' : 'project-github-btn'
            }`}
            onClick={handleGitHubClick}
          >
            <Github size={17} aria-hidden="true" />
            <span>{project.liveDemoUrl ? 'GitHub Repository' : 'View on GitHub'}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </GlassCard>
  );
}
