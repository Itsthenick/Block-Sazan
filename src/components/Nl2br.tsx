import { Fragment } from 'react';

/** Equivalent of PHP nl2br(htmlspecialchars()) — safe, no innerHTML. */
export default function Nl2br({ text }: { text: string | null | undefined }) {
  if (!text) return null;
  const lines = text.split(/\r?\n/);
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}
