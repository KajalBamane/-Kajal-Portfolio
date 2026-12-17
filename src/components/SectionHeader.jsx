import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Consistent section title block with eyebrow pill, gradient heading, and subtitle.
 */
export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const [ref, isVisible] = useScrollReveal();
  const alignClass = align === 'center' ? 'section-header--center' : '';

  return (
    <header
      ref={ref}
      className={`section-header ${alignClass} reveal ${isVisible ? 'is-visible' : ''}`.trim()}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
