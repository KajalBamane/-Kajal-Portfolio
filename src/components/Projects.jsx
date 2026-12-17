import { PORTFOLIO_DATA } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';
import './Projects.css';

export default function Projects({ onPlaceholderAction }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Featured Work"
          title="Data Analytics & ML Projects"
          subtitle="Applied projects demonstrating predictive modeling, data storytelling, and business intelligence dashboards."
        />

        <div className="projects-grid">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={index + 1}
              onPlaceholderAction={onPlaceholderAction}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
