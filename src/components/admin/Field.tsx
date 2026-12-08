import type { ReactNode } from 'react';

/** Label + control + optional hint. Pass the input as children. */
export default function Field({
  label,
  htmlFor,
  hint,
  full,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`a-field ${full ? 'full' : ''}`}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && <small>{hint}</small>}
    </div>
  );
}

export function Check({ name, label, hint, defaultChecked }: { name: string; label: string; hint?: string; defaultChecked?: boolean }) {
  return (
    <label className="a-check">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} />
      <span className="a-check-box" aria-hidden="true" />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  );
}

export function Card({ title, text, children, className }: { title?: string; text?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`a-card ${className ?? ''}`}>
      {(title || text) && (
        <header className="a-card-head">
          {title && <h2>{title}</h2>}
          {text && <p>{text}</p>}
        </header>
      )}
      {children}
    </section>
  );
}

export function Empty({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="a-empty">
      <strong>{title}</strong>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}
