import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'persona',
  ordine: 0,
  it: {
    titolo: 'Human in the Loop nel penetration testing con IA',
    sommario: 'Quando un agente IA può lanciare attacchi di prova, basta una persona che approva i comandi?',
    contesto: 'Esame di Project Management for Security, progetto di gruppo',
    tecnologie: ['Human in the Loop', 'Agenti IA', 'Penetration testing', 'Analisi dei rischi', 'RACI'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          'Un agente IA per il penetration testing può eseguire scansioni e attacchi da solo. Di solito una persona approva ogni comando, ma chi riceve troppe richieste finisce per accettarle senza leggerle.',
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          'Abbiamo confrontato articoli scientifici, linee guida di NIST e OWASP e fonti di settore. Io ho curato la letteratura scientifica.',
          "Come caso pratico abbiamo usato un prototipo in cui l'agente lavora in un ambiente isolato e propone i comandi, mentre una persona li approva. Per questo caso abbiamo preparato il registro dei rischi e la matrice RACI, che stabilisce chi fa cosa e chi ne risponde.",
        ],
      },
      {
        titolo: 'Conclusioni',
        testo: [
          "L'approvazione da sola non basta: va progettata, misurata e affiancata da controlli tecnici, per esempio una rete limitata al solo sistema da testare.",
          "L'agente dovrebbe anche spiegare il motivo di ogni comando, così chi approva può valutarlo davvero.",
        ],
      },
    ],
  },
  en: {
    titolo: 'Human in the Loop in AI penetration testing',
    sommario: 'When an AI agent can launch test attacks, is a person approving its commands enough?',
    contesto: 'Project Management for Security exam, group project',
    tecnologie: ['Human in the Loop', 'AI agents', 'Penetration testing', 'Risk analysis', 'RACI'],
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'An AI agent for penetration testing can run scans and attacks on its own. A person usually approves each command, but someone who gets too many requests ends up accepting them without reading.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'We compared scientific papers, NIST and OWASP guidelines and industry sources. I was in charge of the scientific literature.',
          'As a practical case we used a prototype in which the agent works in an isolated environment and proposes commands, while a person approves them. For this case we prepared the risk register and the RACI matrix, which sets out who does what and who is accountable.',
        ],
      },
      {
        titolo: 'Conclusions',
        testo: [
          'Approval alone is not enough: it has to be designed, measured and backed by technical controls, such as a network limited to the system being tested.',
          'The agent should also explain the reason for each command, so that the person approving it can really judge it.',
        ],
      },
    ],
  },
} satisfies Progetto;
