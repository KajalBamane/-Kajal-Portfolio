import { Info, X } from 'lucide-react';
import './Toast.css';

/**
 * Non-intrusive notification banner for placeholder links or resume instructions.
 */
export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <Info size={18} className="toast-icon" aria-hidden="true" />
      <span className="toast-text">{message}</span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="Close notice">
        <X size={16} />
      </button>
    </div>
  );
}
