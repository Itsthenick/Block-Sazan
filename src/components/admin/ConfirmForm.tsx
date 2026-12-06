'use client';

import type { ReactNode } from 'react';

/** POST form (server action) that asks for confirmation first. Replaces the old GET ?delete= links. */
export default function ConfirmForm({
  action,
  message,
  children,
  className,
}: {
  action: (fd: FormData) => void | Promise<void>;
  message: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <form
      action={action}
      className={className}
      onSubmit={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </form>
  );
}
