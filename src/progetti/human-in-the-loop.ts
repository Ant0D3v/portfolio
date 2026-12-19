import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'persona',
  ordine: 0,
  it: {
    titolo: 'Human in the Loop nel penetration testing con IA',
    sommario: "Analisi dei rischi di un progetto che usa un agente conversazionale per il penetration testing.",
    contesto: 'Esame di Project Management for Security',
    tecnologie: ['Human in the Loop', 'Analisi dei rischi', 'Agenti conversazionali', 'Penetration testing'],
    sezioni: [{ testo: [
      "Il progetto analizza i rischi legati all'uso di un agente conversazionale nelle attività di penetration testing e l'impiego dello human in the loop, cioè la presenza di una persona nel processo.",
      'Titolo originale: Human in the Loop in AI Penetration Testing activity.',
    ] }],
  },
  en: {
    titolo: 'Human in the Loop in AI penetration testing',
    sommario: 'Risk analysis of a project that uses a conversational agent for penetration testing.',
    contesto: 'Project Management for Security exam',
    tecnologie: ['Human in the Loop', 'Risk analysis', 'Conversational agents', 'Penetration testing'],
    sezioni: [{ testo: [
      'The project analyses the risks of using a conversational agent in penetration testing activities, and the use of a human in the loop, meaning a person taking part in the process.',
      'Original title: Human in the Loop in AI Penetration Testing activity.',
    ] }],
  },
} satisfies Progetto;
