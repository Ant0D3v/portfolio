import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'database',
  ordine: 23,
  it: {
    titolo: 'GreenCare Services',
    sommario: 'Caso di studio sulla progettazione di una base di dati.',
    contesto: 'Esame di Database Systems',
    tecnologie: ['Oracle', 'PL/SQL', 'Database relazionale a oggetti', 'UML', 'Indici'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          "Un'azienda che cura giardini e terrazzi deve gestire clienti, richieste di intervento, preventivi, fatture, attrezzi e fornitori.",
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          'Ho seguito tutte le fasi: analisi dei requisiti, progettazione concettuale, logica e fisica, fino alla realizzazione in Oracle con un database relazionale a oggetti.',
          'I trigger controllano i dati e calcolano in automatico i totali di preventivi e fatture. Le procedure gestiscono le operazioni principali.',
        ],
      },
      {
        titolo: 'Ottimizzazione',
        testo: [
          "Ho confrontato i piani di esecuzione con e senza indici. Con gli indici Oracle trova direttamente le righe che servono, invece di leggere l'intera tabella.",
        ],
      },
    ],
  },
  en: {
    titolo: 'GreenCare Services',
    sommario: 'A case study on database design.',
    contesto: 'Database Systems exam',
    tecnologie: ['Oracle', 'PL/SQL', 'Object-relational database', 'UML', 'Indexes'],
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'A company that looks after gardens and terraces needs to manage customers, service requests, quotes, invoices, tools and suppliers.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'I worked through every phase: requirements analysis, conceptual, logical and physical design, and the implementation in Oracle with an object-relational database.',
          'Triggers check the data and automatically calculate quote and invoice totals. Procedures handle the main operations.',
        ],
      },
      {
        titolo: 'Optimisation',
        testo: [
          'I compared execution plans with and without indexes. With indexes, Oracle goes straight to the rows it needs instead of reading the whole table.',
        ],
      },
    ],
  },
} satisfies Progetto;
