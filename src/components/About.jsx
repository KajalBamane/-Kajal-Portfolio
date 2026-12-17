import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import GlassCard from './GlassCard';
import IconMapper from './IconMapper';
import SectionHeader from './SectionHeader';
import './About.css';

export default function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title={about.headline}
          subtitle="Combining a Master of Computer Applications (MCA) foundation with modern analytical and machine learning skills."
        />

        <div className="about-grid">
          <GlassCard className="about-narrative-card" interactive={false}>
            <div className="about-degree-badge">
              <GraduationCap size={18} aria-hidden="true" />
              <span>{about.badge}</span>
            </div>

            <div className="about-copy">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-focus-tags">
              <span>Data Analytics</span>
              <span>Python</span>
              <span>SQL</span>
              <span>Machine Learning</span>
            </div>
          </GlassCard>

          <div className="about-pillars">
            {about.pillars.map((pillar, index) => (
              <GlassCard key={pillar.title} className="about-pillar-card" delay={index + 1}>
                <div className="about-pillar-icon">
                  <IconMapper name={pillar.icon} size={22} />
                </div>
                <div>
                  <h3 className="about-pillar-title">{pillar.title}</h3>
                  <p className="about-pillar-desc">{pillar.description}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
