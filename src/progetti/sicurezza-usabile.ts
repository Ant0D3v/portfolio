import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'banca',
  ordine: 3,
  it: {
    titolo: 'Download sicuri in un sito di e-banking',
    sommario: 'Uno studio con 12 partecipanti su come un avviso può evitare download non sicuri.',
    contesto: 'Esame di Usable Privacy and Security, progetto di gruppo',
    tecnologie: ['Sicurezza usabile', 'Studio within-subjects', 'NASA-TLX', 'SUS', 'HTML', 'JavaScript', 'Bootstrap'],
    sezioni: [
      {
        titolo: 'Il problema',
        testo: [
          "YourBank è un'applicazione di e-banking simulata, con vulnerabilità di usabilità e sicurezza inserite di proposito. Nella versione originale il download della ricevuta parte subito, senza mostrare il mittente né il vero tipo di file.",
        ],
      },
      {
        titolo: 'Lo studio',
        testo: [
          "Abbiamo confrontato l'interfaccia originale con una modificata, che mostra mittente, nome e tipo di file e blocca il pulsante di conferma per 3 secondi. Ogni partecipante le ha provate entrambe, in ordine sorteggiato.",
          'Abbiamo misurato download non sicuri, tempo di completamento, carico percepito (NASA-TLX) e usabilità (SUS).',
        ],
      },
      {
        titolo: 'I risultati',
        testo: [
          "I download non sicuri sono scesi dal 66,7% al 33,3%. In cambio il tempo medio è salito da 8,3 a 23,9 secondi e sono aumentati anche carico mentale e frustrazione.",
          'Il campione è piccolo e il sito era un prototipo, quindi i risultati non si possono generalizzare.',
        ],
      },
    ],
  },
  en: {
    titolo: 'Safer downloads in an e-banking site',
    sommario: 'A study with 12 participants on how a warning can prevent unsafe downloads.',
    contesto: 'Usable Privacy and Security exam, group project',
    tecnologie: ['Usable security', 'Within-subjects study', 'NASA-TLX', 'SUS', 'HTML', 'JavaScript', 'Bootstrap'],
    sezioni: [
      {
        titolo: 'The problem',
        testo: [
          'YourBank is a simulated e-banking application with usability and security flaws built in on purpose. In the original version the receipt downloads straight away, without showing the sender or the real file type.',
        ],
      },
      {
        titolo: 'The study',
        testo: [
          'We compared the original interface with a modified one that shows the sender, file name and file type, and locks the confirm button for 3 seconds. Each participant tried both, in an order drawn at random.',
          'We measured unsafe downloads, completion time, perceived workload (NASA-TLX) and usability (SUS).',
        ],
      },
      {
        titolo: 'The results',
        testo: [
          'Unsafe downloads fell from 66.7% to 33.3%. In exchange, the average time rose from 8.3 to 23.9 seconds, and mental demand and frustration increased too.',
          'The sample is small and the site was a prototype, so the results cannot be generalised.',
        ],
      },
    ],
  },
} satisfies Progetto;
