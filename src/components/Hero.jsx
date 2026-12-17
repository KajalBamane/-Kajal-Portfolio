import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import './Hero.css';

export default function Hero({ onDownloadResume }) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="home" className="hero-section">
      <div className="hero-orb hero-orb--left" aria-hidden="true" />
      <div className="hero-orb hero-orb--right" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-status-pill">
            <Sparkles size={15} aria-hidden="true" />
            <span>Open to Data Analytics Opportunities</span>
          </div>

          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-tagline">&ldquo;{profile.tagline}&rdquo;</p>

          <p className="hero-summary">
            MCA Graduate passionate about uncovering patterns in complex datasets with Python, SQL,
            Power BI, and Machine Learning.
          </p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onDownloadResume}>
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-ring">
            <div className="hero-photo-frame glass-card">
              <img
                src={profile.photoUrl}
                alt={profile.photoAlt}
                className="hero-photo-img"
              />
              {profile.isPlaceholderPhoto && (
                <span className="hero-photo-caption">
                  Replace via <code>public/assets/</code>
                </span>
              )}
            </div>

            <div className="hero-floating-chip hero-floating-chip--top glass-card">
              <span className="chip-dot chip-dot--purple" />
              <span>Python &amp; SQL</span>
            </div>

            <div className="hero-floating-chip hero-floating-chip--bottom glass-card">
              <span className="chip-dot chip-dot--cyan" />
              <span>Power BI &amp; ML</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
