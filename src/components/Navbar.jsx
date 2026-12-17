import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import './Navbar.css';

const SECTION_IDS = PORTFOLIO_DATA.navLinks.map((link) => link.id);

export default function Navbar({ onDownloadResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'navbar-wrapper--scrolled' : ''}`}>
      <nav className="navbar container" aria-label="Primary Navigation">
        <a href="#home" className="navbar-brand" onClick={handleLinkClick}>
          <span className="navbar-logo-badge">{PORTFOLIO_DATA.profile.initials}</span>
          <span className="navbar-brand-name">{PORTFOLIO_DATA.profile.name}</span>
        </a>

        <ul className="navbar-links">
          {PORTFOLIO_DATA.navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar-link ${activeId === link.id ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-ghost navbar-resume-btn"
            onClick={onDownloadResume}
          >
            <Download size={16} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="navbar-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="navbar-mobile-drawer">
          <ul className="navbar-mobile-list">
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`navbar-mobile-link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-primary navbar-mobile-resume"
            onClick={() => {
              setMobileOpen(false);
              onDownloadResume();
            }}
          >
            <Download size={17} aria-hidden="true" />
            <span>Download Resume</span>
          </button>
        </div>
      )}
    </header>
  );
}
