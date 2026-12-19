import type { Progetto } from './tipi';

export default {
  gruppo: 'triennale',
  icona: 'gioco',
  ordine: 1,
  it: {
    titolo: 'Lexi',
    sommario: 'Un serious game per la teleriabilitazione della dislessia nei bambini.',
    contesto: 'Tesi triennale in Interazione Uomo-Macchina',
    tecnologie: ['Figma', 'Human Centered Design', 'Test di usabilità'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          'Servivano minigiochi adatti a bambini con dislessia, utili alla riabilitazione a distanza.',
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          'Ho progettato e realizzato i minigiochi in Figma seguendo lo Human Centered Design. Un team di psicologi ha seguito il lavoro in incontri periodici, monitorando e approvando le attività.',
        ],
      },
      {
        titolo: 'Verifica',
        testo: [
          "Ho condotto test di usabilità e somministrato questionari sull'esperienza d'uso ai bambini a cui il gioco è destinato.",
        ],
      },
    ],
  },
  en: {
    titolo: 'Lexi',
    sommario: 'A serious game for the remote rehabilitation of dyslexia in children.',
    contesto: "Bachelor's thesis in Human-Computer Interaction",
    tecnologie: ['Figma', 'Human Centered Design', 'Usability testing'],
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'Children with dyslexia needed suitable mini-games that could support rehabilitation at a distance.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'I designed and built the mini-games in Figma following Human Centered Design. A team of psychologists followed the work in regular meetings, monitoring and approving the activities.',
        ],
      },
      {
        titolo: 'Evaluation',
        testo: [
          'I ran usability tests and gave user experience questionnaires to the children the game is meant for.',
        ],
      },
    ],
  },
} satisfies Progetto;
