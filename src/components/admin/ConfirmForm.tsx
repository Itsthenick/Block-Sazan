'use client';

import { useRef, type ReactNode } from 'react';

/**
 * POST form (server action) that asks for confirmation in a modal first.
 * The child button is the trigger; the dialog's confirm button re-submits the form.
 */
export default function ConfirmForm({
  action,
  message,
  title = 'حذف شود؟',
  confirmLabel = 'بله، حذف کن',
  children,
  className,
}: {
  action: (fd: FormData) => void | Promise<void>;
  message: string;
  title?: string;
  confirmLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  const form = useRef<HTMLFormElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const confirmed = useRef(false);

  return (
    <form
      ref={form}
      action={action}
      className={className}
      onSubmit={(e) => {
        if (confirmed.current) {
          confirmed.current = false;
          return;
        }
        e.preventDefault();
        dlg.current?.showModal();
      }}
    >
      {children}
      <dialog ref={dlg} className="a-dialog" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        <div className="a-dialog-body">
          <strong>{title}</strong>
          <p>{message}</p>
          <div className="a-dialog-actions">
            <button type="button" className="a-btn ghost" onClick={() => dlg.current?.close()}>
              انصراف
            </button>
            <button
              type="button"
              className="a-btn danger"
              data-confirm
              onClick={() => {
                confirmed.current = true;
                dlg.current?.close();
                form.current?.requestSubmit();
              }}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </dialog>
    </form>
  );
}
