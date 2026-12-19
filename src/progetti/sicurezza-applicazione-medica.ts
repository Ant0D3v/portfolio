import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'sicurezza',
  ordine: 2,
  it: {
    titolo: "Sicurezza di un'applicazione medica",
    sommario: "Penetration testing e refactoring del codice di un'applicazione medica.",
    contesto: 'Esame di Secure Software Engineering',
    tecnologie: ['Penetration testing', 'Refactoring'],
    sezioni: [
      {
        testo: [
          'Il lavoro unisce due punti di vista sulla stessa applicazione: il penetration testing per individuarne le debolezze e il refactoring per intervenire sul codice.',
        ],
      },
    ],
  },
  en: {
    titolo: 'Security of a medical application',
    sommario: 'Penetration testing and code refactoring of a medical application.',
    contesto: 'Secure Software Engineering exam',
    sezioni: [
      {
        testo: [
          'The work brings together two views of the same application: penetration testing to find its weaknesses, and refactoring to act on the code.',
        ],
      },
    ],
  },
} satisfies Progetto;
