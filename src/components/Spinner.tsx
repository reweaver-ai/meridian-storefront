import './Spinner.css';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  /** Announced to screen readers. Leave it out when the surrounding text already says what is loading. */
  label?: string;
}

export function Spinner({ size = 'medium', label }: SpinnerProps) {
  if (label === undefined) {
    return <span className={`spinner spinner--${size}`} aria-hidden="true" />;
  }

  return (
    <span className={`spinner spinner--${size}`} role="status">
      <span className="visually-hidden">{label}</span>
    </span>
  );
}
