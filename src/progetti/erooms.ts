import type { Progetto } from './tipi';

export default {
  gruppo: 'triennale',
  icona: 'camera',
  ordine: 40,
  it: {
    titolo: 'eRooms',
    sommario: 'Una piattaforma web per la gestione di un B&B.',
    contesto: 'Esame di Programmazione Web, progetto di gruppo',
    tecnologie: ['Sviluppo web', 'Progettazione di database', 'Design delle interfacce', 'CRUD', 'RACI'],
    sezioni: [
      {
        titolo: 'Organizzazione',
        testo: [
          'Abbiamo diviso ruoli e responsabilità con una matrice RACI, che indica chi svolge ogni attività e chi ne risponde.',
        ],
      },
      {
        titolo: 'Progettazione',
        testo: [
          "Siamo partiti dall'analisi dei requisiti e abbiamo progettato il database a livello concettuale, logico e fisico. Abbiamo dato particolare attenzione al design dell'interfaccia.",
        ],
      },
      {
        titolo: 'Sviluppo',
        testo: [
          'La piattaforma permette di creare, consultare, modificare ed eliminare i dati (operazioni CRUD).',
        ],
      },
    ],
  },
  en: {
    titolo: 'eRooms',
    sommario: 'A web platform for managing a B&B.',
    contesto: 'Web Programming exam, group project',
    tecnologie: ['Web development', 'Database design', 'Interface design', 'CRUD', 'RACI'],
    sezioni: [
      {
        titolo: 'Organisation',
        testo: [
          'We divided roles and responsibilities with a RACI matrix, which shows who carries out each task and who is accountable for it.',
        ],
      },
      {
        titolo: 'Design',
        testo: [
          'We started from requirements analysis and designed the database at the conceptual, logical and physical levels. We paid particular attention to the interface design.',
        ],
      },
      {
        titolo: 'Development',
        testo: [
          'The platform lets users create, view, edit and delete data (CRUD operations).',
        ],
      },
    ],
  },
} satisfies Progetto;
