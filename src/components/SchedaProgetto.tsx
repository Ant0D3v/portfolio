import { Icona } from './Icona';
import { testi, type Lingua } from '../data/testi';
import { testoDi, type ProgettoConId } from '../progetti';

export function SchedaProgetto({ progetto, lingua }: { progetto: ProgettoConId; lingua: Lingua }) {
  const { id, icona, link, codice } = progetto;
  const { titolo, sommario, contesto, tecnologie = [], sezioni = [] } = testoDi(progetto, lingua);
  const t = testi[lingua];

  // Senza testo o link non c'è nulla da aprire: resta una riga semplice.
  const apribile = Boolean(sezioni.length || link || codice);
  const Riga = apribile ? 'details' : 'div';
  const Testata = apribile ? 'summary' : 'div';
  // Segnala ai lettori di schermo un progetto non ancora tradotto
  const linguaTesto = lingua === 'en' && !progetto.en ? 'it' : undefined;

  return (
    <Riga id={id} className="appare border-t border-bordo" lang={linguaTesto}>
      <Testata className="flex items-start justify-between gap-5 py-6">
        <div className="flex min-w-0 items-start gap-5">
          <Icona nome={icona} className="mt-0.5 size-7" />
          <div className="min-w-0">
            <h3 className="text-xl">{titolo}</h3>
            <p className="mt-1.5 max-w-[62ch]">{sommario}</p>
            <p className="mt-1 text-sm text-tortora">{contesto}</p>
          </div>
        </div>
        {apribile && <span className="segno mt-2" aria-hidden="true" />}
      </Testata>

      {apribile && (
        <div className="pb-9 sm:pl-12">
          <div className="caso">
            {sezioni.map((s, i) => (
              <div key={i} className="mt-5 first:mt-0">
                {s.titolo && <h4>{s.titolo}</h4>}
                {s.testo.map((p) => <p key={p}>{p}</p>)}
              </div>
            ))}
          </div>
          {tecnologie.length > 0 && <p className="mt-5 max-w-[75ch] text-tortora">{t.temi}: {tecnologie.join(', ')}.</p>}
          {(link || codice) && (
            <p className="mt-4 flex flex-wrap gap-x-6">
              {link && <a className="link" href={link}>{t.visita}</a>}
              {codice && <a className="link" href={codice}>{t.codice}</a>}
            </p>
          )}
        </div>
      )}
    </Riga>
  );
}
