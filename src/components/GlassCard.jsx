import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Reusable glassmorphic card container with optional hover lift and scroll reveal.
 */
export default function GlassCard({
  children,
  className = '',
  interactive = true,
  delay = 0,
  as: Component = 'div',
  ...rest
}) {
  const [ref, isVisible] = useScrollReveal();
  const delayClass = delay > 0 ? `reveal-delay-${delay}` : '';
  const interactiveClass = interactive ? 'glass-card--interactive' : '';

  return (
    <Component
      ref={ref}
      className={`glass-card ${interactiveClass} reveal ${isVisible ? 'is-visible' : ''} ${delayClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
