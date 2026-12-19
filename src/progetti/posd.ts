import type { Progetto } from './tipi';

export default {
  gruppo: 'triennale',
  icona: 'telefono',
  ordine: 30,
  it: {
    titolo: 'POSD',
    sommario: "Un'app seguita dall'analisi dei requisiti fino allo sviluppo.",
    contesto: 'Esame di Ingegneria del Software',
    tecnologie: ['Scrum', 'Redmine', 'UML', 'MVC', 'Sviluppo web'],
    sezioni: [
      {
        testo: [
          "Siamo partiti dall'analisi dei requisiti e abbiamo lavorato in modo agile, con Scrum e sprint. La gestione del progetto è passata da Redmine.",
          "La progettazione comprende casi d'uso, architettura MVC, diagrammi UML delle classi e di sequenza e il database, fino allo sviluppo web.",
        ],
      },
    ],
  },
  en: {
    titolo: 'POSD',
    sommario: 'An app taken from requirements analysis through to development.',
    contesto: 'Software Engineering exam',
    tecnologie: ['Scrum', 'Redmine', 'UML', 'MVC', 'Web development'],
    sezioni: [
      {
        testo: [
          'We started from requirements analysis and worked the agile way, with Scrum and sprints. Project management ran on Redmine.',
          'The design covers use cases, MVC architecture, UML class and sequence diagrams and the database, through to web development.',
        ],
      },
    ],
  },
} satisfies Progetto;
