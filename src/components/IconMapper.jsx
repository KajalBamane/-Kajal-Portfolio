import {
  AreaChart,
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  FileSpreadsheet,
  Github,
  LineChart,
  Linkedin,
  Mail,
  Sigma,
  Sparkles,
  Table2,
} from 'lucide-react';

const ICON_MAP = {
  AreaChart,
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  FileSpreadsheet,
  Github,
  LineChart,
  Linkedin,
  Mail,
  Sigma,
  Sparkles,
  Table2,
};

/**
 * Renders a Lucide icon by name with consistent stroke sizing.
 */
export default function IconMapper({ name, size = 20, className = '' }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent size={size} strokeWidth={1.8} className={className} aria-hidden="true" />;
}
