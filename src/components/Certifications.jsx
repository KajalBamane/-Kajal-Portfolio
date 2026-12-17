import { Award, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import GlassCard from './GlassCard';
import SectionHeader from './SectionHeader';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified training across programming, artificial intelligence, and real-world data analytics."
          align="center"
        />

        <div className="certifications-grid">
          {PORTFOLIO_DATA.certifications.map((cert, index) => (
            <GlassCard key={cert.id} className="cert-card" delay={index + 1}>
              <div className="cert-card-top">
                <div className="cert-icon-box">
                  <Award size={22} aria-hidden="true" />
                </div>
                <span className="cert-issuer-badge">{cert.issuer}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>

              <div className="cert-footer">
                <CheckCircle2 size={16} className="cert-check-icon" aria-hidden="true" />
                <span>{cert.domain}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
