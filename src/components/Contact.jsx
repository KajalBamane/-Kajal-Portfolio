import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import GlassCard from './GlassCard';
import IconMapper from './IconMapper';
import SectionHeader from './SectionHeader';
import './Contact.css';

export default function Contact({ onPlaceholderAction }) {
  const { contact } = PORTFOLIO_DATA;

  const handleLinkClick = (event, item) => {
    if (!item.url) {
      event.preventDefault();
      onPlaceholderAction(
        `${item.label} link is currently a placeholder. Add your ${item.label} URL in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title={contact.headline}
          subtitle={contact.subtext}
          align="center"
        />

        <div className="contact-grid">
          {contact.links.map((item, index) => (
            <GlassCard
              key={item.id}
              as="a"
              href={item.url || '#contact'}
              target={item.url && item.id !== 'email' ? '_blank' : undefined}
              rel={item.url && item.id !== 'email' ? 'noopener noreferrer' : undefined}
              className="contact-card"
              delay={index + 1}
              onClick={(event) => handleLinkClick(event, item)}
            >
              <div className="contact-card-header">
                <div className="contact-icon-wrap">
                  <IconMapper name={item.icon} size={22} />
                </div>
                <ArrowUpRight size={18} className="contact-arrow" aria-hidden="true" />
              </div>

              <h3 className="contact-label">{item.label}</h3>
              <p className="contact-handle">{item.handle}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
