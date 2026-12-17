import { Briefcase } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import GlassCard from './GlassCard';
import SectionHeader from './SectionHeader';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Internships & Practical Exposure"
          subtitle="Hands-on experience across software development and data analytics workflows."
        />

        <div className="experience-timeline">
          {PORTFOLIO_DATA.experience.map((item, index) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={17} />
              </div>

              <GlassCard className="experience-card" delay={index + 1}>
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-org">{item.organization}</p>
                  </div>
                  <span className="experience-type-pill">{item.type}</span>
                </div>

                <p className="experience-summary">{item.summary}</p>

                <div className="experience-focus-list">
                  {item.focusAreas.map((area) => (
                    <span key={area} className="experience-focus-tag">
                      {area}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
