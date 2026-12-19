import { ArrowDown, Download, Mail } from 'lucide-react';
import { Cronologia } from './components/Cronologia';
import { Foto } from './components/Foto';
import { Icona } from './components/Icona';
import { IconaSocial } from './components/IconaSocial';
import { SceltaLingua } from './components/SceltaLingua';
import { SchedaProgetto } from './components/SchedaProgetto';
import { Sezione } from './components/Sezione';
import { profilo, suDiMe, interessi, esperienze, formazione, competenze, certificazioni } from './data/profilo';
import { testi, type Lingua } from './data/testi';
import { useDissolvenza } from './hooks/useDissolvenza';
import { useLinkDiretto } from './hooks/useLinkDiretto';
import { progetti, testoDi } from './progetti';

// Basta aggiungere src/assets/cv.pdf perché compaia il link.
const cv = Object.values(
  import.meta.glob<string>('./assets/cv.pdf', { eager: true, query: '?url', import: 'default' }),
)[0];

const titoloDi = (id: string, lingua: Lingua) => {
  const trovato = progetti.find((p) => p.id === id);
  if (!trovato) throw new Error(`profilo.ts cita il progetto "${id}", che non esiste in src/progetti`);
  return testoDi(trovato, lingua).titolo;
};

export function App({ lingua }: { lingua: Lingua }) {
  useDissolvenza();
  useLinkDiretto();

  const t = testi[lingua];
  const gruppi = (['lavori', 'magistrale', 'triennale'] as const)
    .map((id) => ({ id, nome: t.gruppi[id], progetti: progetti.filter((p) => p.gruppo === id) }))
    .filter((g) => g.progetti.length > 0);
  // Gli id delle sezioni sono uguali nelle due lingue, così il cambio lingua mantiene la posizione.
  const menu = [
    [t.formazione, 'formazione'],
    [t.esperienza, 'esperienza'],
    [t.progetti, 'progetti'],
    [t.contatti, 'contatti'],
  ];

  return (
    <>
      <a href="#contenuto" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:bg-caffe focus:px-4 focus:py-2 focus:text-panna">{t.vaiAlContenuto}</a>

      <header className="sticky top-0 z-10 border-b border-marroncino bg-panna">
        <nav aria-label={t.navigazione} className="px-5 sm:px-10 lg:px-16">
          <ul className="flex justify-between gap-x-2 text-sm sm:justify-end sm:gap-x-8 sm:text-base">
            {menu.map(([testo, id]) => (
              <li key={id} className={id === 'esperienza' ? 'max-[359px]:hidden' : undefined}><a className="block py-3.5 hover:text-oliva hover:underline" href={`#${id}`}>{testo}</a></li>
            ))}
            <li className="flex"><SceltaLingua lingua={lingua} etichetta={t.scegliLingua} /></li>
          </ul>
        </nav>
      </header>

      <main id="contenuto" tabIndex={-1} className="px-5 outline-none sm:px-10 lg:px-16">
        <div className="sfuma grid gap-x-16 gap-y-14 pt-14 sm:pt-20 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] 2xl:gap-x-24">
          <div>
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
              <Foto />
              <div className="entra text-center sm:text-left">
                <h1 className="text-6xl leading-none tracking-tight sm:text-7xl 2xl:text-8xl">{profilo.nome}<br />{profilo.cognome}</h1>
                <p className="mt-5 text-xl font-medium text-caffe sm:text-2xl">{profilo.motto[lingua]}</p>
              </div>
            </div>
            <div className="entra [animation-delay:.2s]">
              <p className="mt-10 max-w-[44ch] text-lg sm:text-xl">{profilo.presentazione[lingua]}</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a className="inline-flex items-center gap-2.5 rounded-sm bg-oliva px-6 py-3 font-medium text-panna transition-colors hover:bg-caffe" href="#progetti">{t.guardaProgetti}<ArrowDown className="size-5" aria-hidden="true" /></a>
                {cv && <a className="link inline-flex items-center gap-2.5" href={cv} download="CV-Antonio-Zotti.pdf"><Download className="size-5" aria-hidden="true" />{t.scaricaCv}</a>}
              </p>
            </div>
          </div>

          <div className="entra bg-marroncino p-7 rounded-md [animation-delay:.35s] sm:p-10 xl:self-center">
            <h2 className="text-2xl">{t.suDiMe}</h2>
            {suDiMe.map((p) => <p key={p.it} className="mt-3 max-w-[58ch]">{p[lingua]}</p>)}
            <h2 className="mt-9 text-2xl">{t.interessi}</h2>
            <ul className="mt-4 grid gap-3">
              {interessi.map((i) => <li key={i.testo.it} className="flex items-start gap-3"><Icona nome={i.icona} />{i.testo[lingua]}</li>)}
            </ul>
          </div>
        </div>

        <Sezione id="formazione" titolo={t.formazione}>
          <Cronologia tappe={formazione} lingua={lingua} />
        </Sezione>

        <Sezione id="esperienza" titolo={t.esperienza}>
          <Cronologia tappe={esperienze} lingua={lingua} />
        </Sezione>

        <Sezione id="progetti" titolo={t.progetti}>
          {gruppi.map((g) => (
            <div key={g.id} className="mt-14 first-of-type:mt-0">
              <p className="appare mb-4 text-xl font-medium text-caffe">{g.nome}</p>
              <div className="border-b border-bordo">{g.progetti.map((p) => <SchedaProgetto key={p.id} progetto={p} lingua={lingua} />)}</div>
            </div>
          ))}
        </Sezione>

        <Sezione id="competenze" titolo={t.competenze}>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {competenze.map((c) => (
              <li key={c.area.it} className="appare">
                <h3 className="flex items-center gap-3 text-lg"><Icona nome={c.icona} />{c.area[lingua]}</h3>
                <p className="mt-1">{c.voci[lingua]}</p>
                <p className='text-caffè font-bold'>Esempi applicativi:</p>
                <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
                  {c.progetti.map((id, i) => (
                    <span key={id}>
                      <a className="link" href={`#${id}`}>
                        {titoloDi(id, lingua)}
                      </a>
                      {i < c.progetti.length - 1 && ','}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Sezione>

        <Sezione id="certificazioni" titolo={t.certificazioni}>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-[repeat(4,auto)]">
            {certificazioni.map((c) => (
              <div key={c.area.it} className="appare">
                <h3 className="flex items-center gap-3 text-lg"><Icona nome={c.icona} />{c.area[lingua]}</h3>
                <ul className="mt-3 grid gap-4">
                  {c.voci.map((v) => (
                    <li key={`${v.nome.it} ${v.ente}`}>
                      {v.nome[lingua]}
                      <span className="block text-sm text-tortora">{v.ente}{v.data && `, ${v.data[lingua]}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Sezione>
      </main>

      <footer id="contatti" className="mt-24 bg-caffe text-panna sm:mt-32">
        <div className="px-5 py-16 sm:px-10 lg:px-16 sm:py-20">
          <h2 className="appare text-3xl text-panna sm:text-4xl">{t.invito}</h2>
          <ul className="appare mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {profilo.email && <li><a className="inline-flex items-center gap-2.5 underline hover:no-underline" href={`mailto:${profilo.email}`}><Mail className="size-6" aria-hidden="true" />{profilo.email}</a></li>}
            <li><a className="inline-flex items-center gap-2.5 underline hover:no-underline" href={profilo.linkedin}><IconaSocial nome="linkedin" />{t.linkedin}</a></li>
            <li><a className="inline-flex items-center gap-2.5 underline hover:no-underline" href={profilo.github}><IconaSocial nome="github" />GitHub</a></li>
          </ul>
          <p className="mt-14 border-t border-tortora pt-6 text-sm">{t.firma} {profilo.nome} {profilo.cognome}</p>
        </div>
      </footer>
    </>
  );
}
