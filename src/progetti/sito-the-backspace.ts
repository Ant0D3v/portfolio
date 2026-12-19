import type { Progetto } from './tipi';

export default {
  gruppo: 'lavori',
  icona: 'sito',
  link: 'https://thebackspace.it',
  ordine: 11,
  it: {
    titolo: 'Sito The Backspace',
    sommario: "Il sito vetrina ufficiale dell'associazione The Backspace.",
    contesto: 'Associazione The Backspace',
    tecnologie: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    sezioni: [
      {
        testo: [
          "Presenta l'associazione, i corsi e la galleria. Include risposte guidate alle domande frequenti, tema chiaro e scuro e opzioni di accessibilità.",
        ],
      },
    ],
  },
  en: {
    titolo: 'The Backspace website',
    sommario: 'The official website of The Backspace association.',
    contesto: 'The Backspace association',
    sezioni: [
      {
        testo: [
          'It presents the association, its courses and its gallery. It includes guided answers to common questions, light and dark themes and accessibility options.',
        ],
      },
    ],
  },
} satisfies Progetto;
