import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'sicurezza',
  ordine: 2,
  it: {
    titolo: "Sicurezza di un'applicazione medica",
    sommario: "Penetration testing e refactoring del codice di un'applicazione medica.",
    contesto: 'Esame di Secure Software Engineering, progetto di gruppo',
    tecnologie: ['Nmap', 'sqlmap', 'OWASP ZAP', 'Fortify', 'PHP', 'MySQL'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          'Valutare e migliorare la sicurezza di un gestionale ospedaliero open source in PHP e MySQL, un tipo di software che tratta dati molto sensibili.',
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          'Abbiamo lavorato su una copia installata in un ambiente di prova: raccolta di informazioni, penetration testing, analisi statica del codice con Fortify e analisi dinamica con OWASP ZAP.',
          "Poi abbiamo corretto il codice: query parametrizzate, codifica dell'output, password salvate come hash e meno dati personali esposti.",
        ],
      },
      {
        titolo: 'Risultato',
        testo: [
          'Nella seconda scansione di Fortify le segnalazioni critiche sono scese da 196 a 11 e quelle totali da 485 a 248.',
          'Le critiche rimaste si trovano soprattutto in librerie di terze parti. Le abbiamo documentate senza modificarle, perché aggiornarle avrebbe potuto creare problemi di compatibilità.',
        ],
      },
    ],
  },
  en: {
    titolo: 'Security of a medical application',
    sommario: 'Penetration testing and code refactoring of a medical application.',
    contesto: 'Secure Software Engineering exam, group project',
    tecnologie: ['Nmap', 'sqlmap', 'OWASP ZAP', 'Fortify', 'PHP', 'MySQL'],
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'Assessing and improving the security of an open source hospital management system in PHP and MySQL, a kind of software that handles very sensitive data.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'We worked on a copy installed in a test environment: reconnaissance, penetration testing, static code analysis with Fortify and dynamic analysis with OWASP ZAP.',
          'Then we fixed the code: parameterised queries, output encoding, hashed passwords and less personal data exposed.',
        ],
      },
      {
        titolo: 'Result',
        testo: [
          'In the second Fortify scan, critical findings fell from 196 to 11 and total findings from 485 to 248.',
          'Most of the remaining critical findings are in third-party libraries. We documented them without changing them, because updating them could have caused compatibility problems.',
        ],
      },
    ],
  },
} satisfies Progetto;
