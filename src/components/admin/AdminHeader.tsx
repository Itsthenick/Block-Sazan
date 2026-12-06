import Link from 'next/link';
import type { ReactNode } from 'react';

export default function AdminHeader({
  title,
  subtitle,
  links,
}: {
  title: string;
  subtitle?: ReactNode;
  links?: { href: string; label: string }[];
}) {
  return (
    <div className="dashboard-header">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {links && (
        <div className="header-actions">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="btn small-btn">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
