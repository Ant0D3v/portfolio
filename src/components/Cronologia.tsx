import { icone, type NomeIcona } from '../data/icone';
import type { Lingua, Testo } from '../data/testi';

export interface Tappa {
  icona: NomeIcona;
  titolo: Testo;
  luogo?: Testo;
  periodo?: Testo;
  testo?: Testo;
  /** Progetto collegato: nome del file in src/progetti, senza .ts */
  progetto?: { id: string; etichetta: Testo };
}

export function Cronologia({ tappe, lingua }: { tappe: Tappa[]; lingua: Lingua }) {
  return (
    <ol>
      {tappe.map((tappa) => {
        const Disegno = icone[tappa.icona];
        return (
          <li key={tappa.titolo.it} className="appare group relative pb-11 pl-14 last:pb-0 sm:pl-16">
            <span className="absolute top-11 bottom-1 left-[1.1875rem] w-0.5 bg-bordo group-last:hidden" aria-hidden="true" />
            <span className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-full bg-caffe text-panna" aria-hidden="true">
              <Disegno className="size-5" strokeWidth={1.75} />
            </span>
            <div className="flex flex-col items-start gap-x-8 gap-y-2 pt-1.5 sm:flex-row sm:justify-between">
              <h3 className="text-lg sm:text-xl">{tappa.titolo[lingua]}</h3>
              {tappa.periodo && (
                <span className="shrink-0 rounded-md bg-marroncino px-3 py-1 text-sm font-medium text-caffe">{tappa.periodo[lingua]}</span>
              )}
            </div>
            {tappa.luogo && <p className="mt-1 text-tortora">{tappa.luogo[lingua]}</p>}
            {tappa.testo && <p className="mt-2 max-w-[75ch]">{tappa.testo[lingua]}</p>}
            {tappa.progetto && (
              <p className="mt-2"><a className="link" href={`#${tappa.progetto.id}`}>{tappa.progetto.etichetta[lingua]}</a></p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
