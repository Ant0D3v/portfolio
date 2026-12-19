import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'processo',
  ordine: 22,
  it: {
    titolo: 'Process mining di un e-commerce',
    sommario: "Analisi del processo Order-to-Cash di un e-commerce, dall'ordine all'incasso.",
    contesto: 'Esame di Formal Methods, progetto di gruppo',
    tecnologie: ['Python', 'PM4Py', 'Streamlit', 'Reti di Petri', 'LLM'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          'Ricostruire come si svolge davvero un processo a partire dai suoi dati, e trovare dove si blocca o non segue le regole.',
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          'Abbiamo simulato 500 ordini di un negozio online inserendo di proposito ritardi, consegne fallite, pagamenti saltati e passaggi in ordine sbagliato.',
          'Da questi dati abbiamo ricavato le reti di Petri con tre algoritmi, Alpha Miner, Heuristic Miner e Inductive Miner, e le abbiamo confrontate con metriche formali.',
        ],
      },
      {
        titolo: 'Risultato',
        testo: [
          'Abbiamo scelto Inductive Miner: riproduce quasi tutti i comportamenti registrati, comprese le consegne ripetute, con una fitness di 0,9999 contro 0,8773 di Alpha Miner. In cambio è meno preciso degli altri due.',
          'Una dashboard mostra i modelli e usa un modello linguistico per spiegare le anomalie.',
        ],
      },
    ],
  },
  en: {
    titolo: 'Process mining for an online store',
    sommario: 'Analysis of an online store\'s Order-to-Cash process, from order to payment.',
    contesto: 'Formal Methods exam, group project',
    tecnologie: ['Python', 'PM4Py', 'Streamlit', 'Petri nets', 'LLM'],
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'Reconstructing how a process really runs from its data, and finding where it gets stuck or breaks the rules.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'We simulated 500 orders from an online store, deliberately adding delays, failed deliveries, skipped payments and steps in the wrong order.',
          'From this data we derived Petri nets with three algorithms, Alpha Miner, Heuristic Miner and Inductive Miner, and compared them using formal metrics.',
        ],
      },
      {
        titolo: 'Result',
        testo: [
          'We chose Inductive Miner: it reproduces almost all the recorded behaviour, including repeated deliveries, with a fitness of 0.9999 against 0.8773 for Alpha Miner. In exchange, it is less precise than the other two.',
          'A dashboard shows the models and uses a language model to explain the anomalies.',
        ],
      },
    ],
  },
} satisfies Progetto;
