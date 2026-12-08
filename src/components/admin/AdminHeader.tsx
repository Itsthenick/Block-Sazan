import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icons } from './icons';

export type HeaderLink = { href: string; label: string; primary?: boolean; icon?: keyof typeof Icons };

export default function AdminHeader({
  title,
  subtitle,
  links,
  back,
}: {
  title: string;
  subtitle?: ReactNode;
  links?: HeaderLink[];
  back?: { href: string; label: string };
}) {
  return (
    <div className="a-head">
      <div>
        {back && (
          <Link href={back.href} className="a-back">
            ‹ {back.label}
          </Link>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {links && links.length > 0 && (
        <div className="a-head-actions">
          {links.map((l) => {
            const Ico = l.icon ? Icons[l.icon] : null;
            return (
              <Link key={l.href} href={l.href} className={`a-btn ${l.primary ? 'primary' : 'ghost'}`}>
                {Ico && <Ico />}
                {l.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
