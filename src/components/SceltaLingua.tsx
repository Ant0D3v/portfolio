import { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import type { Lingua } from '../data/testi';

const base = import.meta.env.BASE_URL;
const lingue: { codice: Lingua; nome: string; href: string }[] = [
  { codice: 'it', nome: 'Italiano', href: base },
  { codice: 'en', nome: 'English', href: `${base}en/` },
];

export function SceltaLingua({ lingua, etichetta }: { lingua: Lingua; etichetta: string }) {
  const [aperto, setAperto] = useState(false);
  const contenitore = useRef<HTMLDivElement>(null);
  const pulsante = useRef<HTMLButtonElement>(null);

  // Si chiude con Esc, cliccando fuori o uscendo con Tab.
  useEffect(() => {
    if (!aperto) return;
    const fuori = (e: Event) => {
      if (!contenitore.current?.contains(e.target as Node)) setAperto(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAperto(false);
      pulsante.current?.focus();
    };
    document.addEventListener('pointerdown', fuori);
    document.addEventListener('focusin', fuori);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fuori);
      document.removeEventListener('focusin', fuori);
      document.removeEventListener('keydown', esc);
    };
  }, [aperto]);

  return (
    <div ref={contenitore} className="relative flex">
      <button
        ref={pulsante}
        type="button"
        className="-mr-2 flex cursor-pointer items-center px-2 text-oliva hover:text-caffe"
        aria-label={etichetta}
        title={etichetta}
        aria-expanded={aperto}
        aria-controls="lingue"
        onClick={() => setAperto(!aperto)}
      >
        <Globe className="size-5 sm:size-6" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <ul id="lingue" hidden={!aperto} className="absolute top-full right-0 mt-1 w-44 rounded-md border border-bordo bg-panna py-1 text-base">
        {lingue.map((l) => (
          <li key={l.codice}>
            <a
              className="flex items-center justify-between px-4 py-2.5 hover:bg-marroncino aria-[current]:font-medium aria-[current]:text-caffe"
              href={l.href}
              hrefLang={l.codice}
              lang={l.codice}
              aria-current={l.codice === lingua ? 'true' : undefined}
              onClick={(e) => {
                if (l.codice === lingua) {
                  e.preventDefault();
                  setAperto(false);
                  pulsante.current?.focus();
                } else {
                  // Mantiene la sezione in cui ci si trova.
                  e.currentTarget.hash = location.hash;
                }
              }}
            >
              {l.nome}
              {l.codice === lingua && <Check className="size-5" aria-hidden="true" />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
