import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'auto',
  ordine: 20,
  it: {
    titolo: 'Telemetria OBD',
    sommario: 'Un sistema di telemetria OBD via Bluetooth e Wi-Fi, con analisi delle vulnerabilità.',
    contesto: 'Esame di IoT Security',
    tecnologie: ['OBD', 'Bluetooth', 'Wi-Fi', 'MQTT', 'Analisi delle vulnerabilità'],
    sezioni: [
      {
        testo: [
          'Abbiamo testato la raccolta dei dati via Bluetooth, Wi-Fi e MQTT e la loro visualizzazione su una piattaforma web.',
          "Il lavoro comprende l'analisi dei possibili attacchi e delle vulnerabilità del sistema.",
        ],
      },
    ],
  },
  en: {
    titolo: 'OBD telemetry',
    sommario: 'An OBD telemetry system over Bluetooth and Wi-Fi, with vulnerability analysis.',
    contesto: 'IoT Security exam',
    tecnologie: ['OBD', 'Bluetooth', 'Wi-Fi', 'MQTT', 'Vulnerability analysis'],
    sezioni: [
      {
        testo: [
          'We tested data collection over Bluetooth, Wi-Fi and MQTT, and its display on a web platform.',
          'The work includes an analysis of possible attacks on the system and of its vulnerabilities.',
        ],
      },
    ],
  },
} satisfies Progetto;
