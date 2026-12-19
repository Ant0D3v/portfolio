import type { NomeIcona } from '../data/icone';

export interface TestoProgetto {
  titolo: string;
  sommario: string;
  contesto: string;
  tecnologie?: string[];
  sezioni?: { titolo?: string; testo: string[] }[];
}

export interface Progetto {
  gruppo: 'lavori' | 'magistrale' | 'triennale';
  icona: NomeIcona;
  /** I numeri più bassi compaiono prima. */
  ordine: number;
  link?: string;
  codice?: string;
  it: TestoProgetto;
  /** Finché manca, la pagina inglese mostra il testo italiano. */
  en?: Partial<TestoProgetto>;
}
