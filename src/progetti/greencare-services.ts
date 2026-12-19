import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'database',
  ordine: 23,
  it: {
    titolo: 'GreenCare Services',
    sommario: 'Caso di studio sulla progettazione di una base di dati.',
    contesto: 'Esame di Database Systems',
    tecnologie: ['Oracle', 'Database relazionale a oggetti', 'Indici', 'Ottimizzazione delle query'],
    sezioni: [
      {
        testo: [
          "Il lavoro va dall'analisi dei requisiti alla progettazione concettuale, logica e fisica.",
          'Il sistema è realizzato in Oracle con un database relazionale a oggetti. Le query sono ottimizzate con indici e altre tecniche.',
        ],
      },
    ],
  },
  en: {
    titolo: 'GreenCare Services',
    sommario: 'A case study on database design.',
    contesto: 'Database Systems exam',
    tecnologie: ['Oracle', 'Object-relational database', 'Indexes', 'Query optimisation'],
    sezioni: [
      {
        testo: [
          'The work goes from requirements analysis to conceptual, logical and physical design.',
          'The system is built in Oracle with an object-relational database. Queries are optimised with indexes and other techniques.',
        ],
      },
    ],
  },
} satisfies Progetto;
