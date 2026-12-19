import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'processo',
  ordine: 22,
  it: {
    titolo: 'Process mining di un e-commerce',
    sommario: "Analisi del processo Order-to-Cash di un e-commerce, dall'ordine all'incasso.",
    contesto: 'Esame di Formal Methods',
    tecnologie: ['Process mining', 'Reti di Petri', 'Heuristic Miner', 'Inductive Miner'],
    sezioni: [
      {
        testo: [
          'Il processo è analizzato con le reti di Petri e con algoritmi di process discovery come Heuristic Miner e Inductive Miner, seguendo un approccio rigoroso e formale.',
        ],
      },
    ],
  },
  en: {
    titolo: 'Process mining for an online store',
    sommario: 'Analysis of an online store\'s Order-to-Cash process, from order to payment.',
    contesto: 'Formal Methods exam',
    tecnologie: ['Process mining', 'Petri nets', 'Heuristic Miner', 'Inductive Miner'],
    sezioni: [
      {
        testo: [
          'The process is analysed with Petri nets and process discovery algorithms such as Heuristic Miner and Inductive Miner, following a rigorous, formal approach.',
        ],
      },
    ],
  },
} satisfies Progetto;
