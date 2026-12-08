'use client';

import { startTransition, useActionState, useEffect, useRef, type ReactNode } from 'react';
import type { FormState } from '@/lib/form';

/**
 * <form> wired to a server action. Keeps typed values when the action returns an error
 * (React 19 would otherwise reset the form), shows error/success alerts and disables
 * the fields while submitting. Server actions that redirect() just navigate.
 */
export default function ActionForm({
  action,
  children,
  className,
  multipart,
  resetOnSuccess,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: ReactNode;
  className?: string;
  multipart?: boolean;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state?.success && resetOnSuccess) ref.current?.reset();
    if (state) alertRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [state, resetOnSuccess]);

  return (
    <form
      ref={ref}
      className={className}
      encType={multipart ? 'multipart/form-data' : undefined}
      aria-busy={pending}
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => formAction(fd));
      }}
    >
      <div ref={alertRef} role="status">
        {state?.error && <p className="alert error">{state.error}</p>}
        {state?.success && <p className="alert success">{state.success}</p>}
      </div>
      <fieldset disabled={pending} className="a-fieldset">
        {children}
      </fieldset>
    </form>
  );
}
