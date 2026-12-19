import type { Progetto } from './tipi';

export default {
  gruppo: 'lavori',
  icona: 'appello',
  ordine: 1,
  it: {
    titolo: 'Gestionale The Backspace',
    sommario: "L'applicazione con cui la mia associazione gestisce gli studenti.",
    contesto: "In uso nell'associazione",
    tecnologie: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          'La gestione delle lezioni e degli studenti era su carta.',
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          "Piattaforma web che rende il tutto più veloce ed efficiente.",
        ],
      },
      {
        titolo: 'Risultato',
        testo: [
          "L'associazione lo usa oggi per gestire gli studenti e le lezioni.",
        ],
      },
    ],
  },
  en: {
    titolo: 'The Backspace management app',
    sommario: 'The application my association uses to manage its students.',
    contesto: 'In use at the association',
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'Lessons and students were managed on paper.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'A web platform that makes everything faster and more efficient.',
        ],
      },
      {
        titolo: 'Result',
        testo: [
          'The association uses it today to manage its students and lessons.',
        ],
      },
    ],
  },
} satisfies Progetto;
