import type { Lingua } from '../data/testi';
import type { Progetto, TestoProgetto } from './tipi';

// Ogni file di questa cartella è un progetto: il nome del file è il suo indirizzo (#lexi).
const file = import.meta.glob<Progetto>(['./*.ts', '!./_*.ts', '!./index.ts', '!./tipi.ts'], {
  eager: true,
  import: 'default',
});

export type ProgettoConId = Progetto & { id: string };

export const progetti: ProgettoConId[] = Object.entries(file)
  .map(([percorso, progetto]) => ({ ...progetto, id: percorso.slice(2, -3) }))
  .sort((a, b) => a.ordine - b.ordine);

export const testoDi = (progetto: Progetto, lingua: Lingua): TestoProgetto =>
  lingua === 'en' ? { ...progetto.it, ...progetto.en } : progetto.it;
