import type { Progetto } from './tipi';

export default {
  gruppo: 'triennale',
  icona: 'camera',
  ordine: 40,
  it: {
    titolo: 'eRooms',
    sommario: 'Una piattaforma web per la gestione di un B&B.',
    contesto: 'Esame di Programmazione Web, progetto di gruppo',
    tecnologie: ['Sviluppo web'],
    sezioni: [
      {
        testo: [
          'Abbiamo seguito sia la progettazione sia lo sviluppo della piattaforma.',
          'Titolo originale: eRooms: Progettazione e Sviluppo di una piattaforma web per la gestione di un B&B.',
        ],
      },
    ],
  },
  en: {
    titolo: 'eRooms',
    sommario: 'A web platform for managing a B&B.',
    contesto: 'Web Programming exam, group project',
    tecnologie: ['Web development'],
    sezioni: [
      {
        testo: [
          'We worked on both the design and the development of the platform.',
          'Full title: eRooms: Design and Development of a Web Platform for Managing a B&B.',
        ],
      },
    ],
  },
} satisfies Progetto;
