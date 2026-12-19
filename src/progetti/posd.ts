import type { Progetto } from './tipi';

export default {
  gruppo: 'triennale',
  icona: 'schermo',
  ordine: 30,
  it: {
    titolo: 'POSD',
    sommario: "Un'applicazione web sullo sviluppo di software attento alla privacy, seguita dai requisiti al codice.",
    contesto: 'Esame di Ingegneria del Software, progetto di gruppo',
    tecnologie: ['HTML', 'CSS', 'JavaScript', 'Flask', 'UML', 'Scrum', 'Redmine'],
    sezioni: [
      {
        titolo: 'Obiettivo',
        testo: [
          "POSD sta per Privacy Oriented Software Development. Partendo dalla descrizione dell'applicazione fornita per l'esame, dovevamo progettarla e svilupparla.",
        ],
      },
      {
        titolo: 'Progettazione',
        testo: [
          "Abbiamo analizzato i requisiti con i casi d'uso e definito l'architettura del sistema secondo il modello MVC. Poi abbiamo preparato i diagrammi dei componenti, delle classi e di sequenza e progettato il database.",
        ],
      },
      {
        titolo: 'Sviluppo',
        testo: [
          "Abbiamo realizzato l'applicazione con HTML, CSS, JavaScript e Flask, lavorando a sprint con Scrum e organizzando le attività su Redmine.",
        ],
      },
    ],
  },
  en: {
    titolo: 'POSD',
    sommario: 'A web application about privacy-aware software development, taken from requirements to code.',
    contesto: 'Software Engineering exam, group project',
    tecnologie: ['HTML', 'CSS', 'JavaScript', 'Flask', 'UML', 'Scrum', 'Redmine'],
    sezioni: [
      {
        titolo: 'Goal',
        testo: [
          'POSD stands for Privacy Oriented Software Development. Starting from the description of the application provided for the exam, we had to design and develop it.',
        ],
      },
      {
        titolo: 'Design',
        testo: [
          'We analysed the requirements with use cases and defined the system architecture following the MVC pattern. We then prepared component, class and sequence diagrams and designed the database.',
        ],
      },
      {
        titolo: 'Development',
        testo: [
          'We built the application with HTML, CSS, JavaScript and Flask, working in Scrum sprints and organising tasks on Redmine.',
        ],
      },
    ],
  },
} satisfies Progetto;
