import type { ReactNode } from 'react';

export function Sezione({ id, titolo, children }: { id: string; titolo: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titolo`} className="mt-24 sm:mt-32">
      <h2 id={`${id}-titolo`} className="appare mb-8 text-3xl sm:text-4xl">{titolo}</h2>
      {children}
    </section>
  );
}
