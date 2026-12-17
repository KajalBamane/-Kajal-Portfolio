import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {currentYear} {PORTFOLIO_DATA.profile.name} &bull; {PORTFOLIO_DATA.profile.title}
        </p>

        <a href="#home" className="footer-top-link">
          <span>Back to top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
