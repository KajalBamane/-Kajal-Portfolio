import { Download, FileText } from 'lucide-react';
import GlassCard from './GlassCard';
import './ResumeSection.css';

export default function ResumeSection({ onDownloadResume }) {
  return (
    <section id="resume" className="section resume-section-tight">
      <div className="container">
        <GlassCard className="resume-banner" interactive={false}>
          <div className="resume-banner-glow" aria-hidden="true" />
          <div className="resume-banner-content">
            <div className="resume-icon-wrap">
              <FileText size={28} aria-hidden="true" />
            </div>
            <div>
              <span className="section-eyebrow resume-eyebrow">Resume</span>
              <h2 className="resume-title">Interested in Working Together?</h2>
              <p className="resume-desc">
                Download my resume for a complete overview of my education, technical skills,
                internships, certifications, and analytical projects.
              </p>
            </div>
          </div>

          <button type="button" className="btn btn-primary resume-cta" onClick={onDownloadResume}>
            <Download size={18} aria-hidden="true" />
            <span>Download Resume</span>
          </button>
        </GlassCard>
      </div>
    </section>
  );
}
