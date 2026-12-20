import type { NomeIcona } from './icone';
import type { Testo } from './testi';
import type { Tappa } from '../components/Cronologia';

// Tutti i dati personali del sito, in italiano (it) e inglese (en).
// I progetti stanno in src/progetti.

const t = (it: string, en: string): Testo => ({ it, en });
const uguale = (testo: string): Testo => ({ it: testo, en: testo });

export const profilo = {
  nome: 'Antonio',
  cognome: 'Zotti',
  motto: t('Dai vita alle tue idee…', 'Bring your ideas to life…'),
  presentazione: t(
    'Sviluppo applicazioni web, ne studio la sicurezza e insegno informatica.',
    'I build web applications, study how to secure them and teach computing.',
  ),
  linkedin: 'https://www.linkedin.com/in/antonio-zotti-31aa8436b/',
  github: 'https://github.com/Ant0D3v',
  // Scrivi qui l'email da rendere pubblica. Se resta vuota non compare.
  email: 'a.zotti11@studenti.uniba.it',
};

export const suDiMe: Testo[] = [
  t(
    "Frequento la magistrale in Computer Science, percorso Security Engineering, all'Università degli Studi di Bari.",
    "I'm studying for a Master's degree in Computer Science, Security Engineering track, at the University of Bari.",
  ),
  t(
    "Dal 2023 svolgo attività di docenza di informatica a Bitonto, occupandomi anche dei percorsi per la Certificazione Internazionale di Alfabetizzazione Digitale. Per l'associazione The Backspace ho sviluppato il sito e il gestionale che usa per gestire gli studenti.",
    'Since 2023, I have been teaching computer science in Bitonto, where I also oversee programs for the International Digital Literacy Certification. For The Backspace association I built the website and the management app it uses for its students.',
  ),
];

export const interessi: { icona: NomeIcona; testo: Testo }[] = [
  { icona: 'sicurezza', testo: t('Sicurezza delle applicazioni', 'Application security') },
  { icona: 'cervello', testo: t('Intelligenza Artificiale per la Sicurezza Informatica', 'Artificial Intelligence for Cybersecurity') },
  { icona: 'gioco', testo: t('Interazione uomo-macchina e Sicurezza Usabile', 'Human-computer interaction and Usable Security') },
];

export const esperienze: Tappa[] = [
  {
    icona: 'scuola',
    periodo: t('Da settembre 2023', 'Since September 2023'),
    titolo: t('Formatore e Supervisore ICT', 'ICT Trainer and Supervisor'),
    luogo: t('Associazione Culturale The Backspace, Bitonto', 'The Backspace Cultural Association, Bitonto'),
    testo: t(
      'Supervisore per diverse certificazioni ICT, erogo corsi su sistemi operativi, programmazione, fondamenti di sicurezza informatica, reti, suite Microsoft Office, software open source e Linux. Realizzo inoltre attività didattiche di coding, robotica educativa e stampa 3D per bambini.',
      'As a supervisor for various ICT certifications, I teach courses on operating systems, programming, the fundamentals of cybersecurity, networking, the Microsoft Office suite, open-source software, and Linux. I also conduct educational activities for children focused on coding, educational robotics, and 3D printing.',
    ),
  },
  {
    icona: 'gioco',
    periodo: t('Febbraio – giugno 2025', 'February – June 2025'),
    titolo: t('Tirocinio, progetto Lexi', 'Internship, Lexi project'),
    luogo: t('Università degli Studi di Bari', 'University of Bari'),
    testo: t(
      'Progettazione dei minigiochi di Lexi insieme a un team di psicologi, con test di usabilità e questionari rivolti ai bambini.',
      'Designed the Lexi mini-games with a team of psychologists, with usability tests and questionnaires for children.',
    ),
  },
];

export const formazione: Tappa[] = [
  {
    icona: 'laurea',
    periodo: t('In corso', 'In progress'),
    titolo: t('Laurea magistrale in Computer Science, Security Engineering', "Master's degree in Computer Science, Security Engineering"),
    luogo: t('Università degli Studi di Bari', 'University of Bari'),
  },
  {
    icona: 'laurea',
    periodo: uguale('2025'),
    titolo: t(
      'Laurea triennale in Informatica e Tecnologie per la Produzione del Software',
      "Bachelor's degree in Computer Science and Software Production Technologies",
    ),
    luogo: t('Università degli Studi di Bari', 'University of Bari'),
    testo: t(
      'Tesi in Interazione Uomo-Macchina: «Lexi: Progettazione e Sviluppo di Minigiochi per Bambini con Dislessia».',
      'Thesis in Human-Computer Interaction: “Lexi: Design and Development of Mini-Games for Children with Dyslexia”.',
    ),
    progetto: { id: 'lexi', etichetta: t('Vai al progetto Lexi', 'Go to the Lexi project') },
  },
  {
    icona: 'scuola',
    titolo: t('Diploma di scuola superiore', 'High school diploma'),
    luogo: uguale('ITES Vitale Giordano'),
    periodo: uguale('2022'),
  },
];

// "progetti" contiene i nomi dei file in src/progetti, senza .ts
export const competenze: { icona: NomeIcona; area: Testo; voci: Testo; progetti: string[] }[] = [
  {
    icona: 'codice',
    area: t('Applicazioni web', 'Web application'),
    voci: uguale('TypeScript, React, Next.js, Tailwind CSS, PostgreSQL, Supabase, PocketBase'),
    progetti: ['gestionale-the-backspace', 'gestionale-gioielleria', 'sito-the-backspace'],
  },
  {
    icona: 'sicurezza',
    area: t('Sicurezza', 'Security'),
    voci: t('Penetration testing, analisi delle vulnerabilità, refactoring', 'Penetration testing, vulnerability analysis, refactoring'),
    progetti: ['sicurezza-applicazione-medica', 'telemetria-obd', 'sicurezza-usabile'],
  },
  {
    icona: 'cervello',
    area: t('Intelligenza artificiale', 'Artificial intelligence'),
    voci: t('Classificazione di immagini, Explainable AI, regressione', 'Image classification, Explainable AI, regression'),
    progetti: ['cellule-tumorali-prostata', 'metodi-numerici'],
  },
  {
    icona: 'design',
    area: t('Progettazione', 'Design'),
    voci: t('Human Centered Design, Figma, test di usabilità', 'Human Centered Design, Figma, usability testing'),
    progetti: ['lexi'],
  },
];

export const certificazioni: { icona: NomeIcona; area: Testo; voci: { nome: Testo; ente: string; data?: Testo }[] }[] = [
  {
    icona: 'sicurezza',
    area: t('Sicurezza', 'Security'),
    voci: [
      { nome: uguale('Pekit Security'), ente: 'Pekit Servizi', data: t('aprile 2026', 'April 2026') },
      { nome: uguale('ECDL IT-Security'), ente: 'AICA', data: t('gennaio 2022', 'January 2022') },
      { nome: uguale('Penetration Testing'), ente: 'Hack The Box' },
    ],
  },
  {
    icona: 'schermo',
    area: t('Informatica', 'Computing'),
    voci: [
      { nome: uguale('DigComp 2.2'), ente: 'Intertek', data: t('settembre 2026', 'September 2026') },
      { nome: t('DigComp 2.2, utente qualificato di computer', 'DigComp 2.2, qualified computer user'), ente: 'AICA', data: t('giugno 2024', 'June 2024') },
      { nome: uguale('ICDL Full Standard'), ente: 'AICA', data: t('gennaio 2022', 'January 2022') },
      { nome: uguale('EIPASS Junior'), ente: 'EIPASS', data: t('gennaio 2017', 'January 2017') },
      { nome: uguale('Pekit Expert'), ente: 'Pekit Servizi' },
    ],
  },
  {
    icona: 'premio',
    area: t('Certificazioni Linguistiche', 'Language Certifications'),
    voci: [
      { nome: t('Inglese, livello C2', 'English, C2 level'), ente: 'British Institutes' },
      { nome: t('Inglese, livello A2', 'English, A2 level'), ente: 'Cambridge' },
    ],
  },
   {
    icona: 'libro',
    area: t('Insegnamento e Formazione', 'Teaching and Training'),
    voci: [
      { nome: uguale('Pekit Supervisor'), ente: 'Pekit Servizi' },
    ],
  },
];
