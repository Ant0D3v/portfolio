import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'auto',
  ordine: 20,
  it: {
    titolo: 'Telemetria OBD',
    sommario: 'Un sistema di telemetria OBD via Bluetooth e Wi-Fi, con analisi delle vulnerabilità.',
    contesto: 'Esame di IoT Security',
    tecnologie: ['ESP32', 'OBD-II', 'Bluetooth Low Energy', 'Wi-Fi', 'MQTT', 'TLS'],
    sezioni: [
      {
        titolo: 'Obiettivo',
        testo: [
          "Leggere in tempo reale i dati di un'auto, come giri motore, velocità e temperatura, e studiare quanto è sicuro il percorso che fanno.",
        ],
      },
      {
        titolo: 'Come funziona',
        testo: [
          "Un adattatore collegato alla porta OBD-II dell'auto invia i dati via Bluetooth a un microcontrollore ESP32. L'ESP32 li pubblica via Wi-Fi con il protocollo MQTT e una piattaforma web li mostra in tempo reale.",
        ],
      },
      {
        titolo: 'Sicurezza',
        testo: [
          'Abbiamo analizzato i possibili attacchi su ogni tratto. Senza protezioni, chi è nella stessa rete può leggere i messaggi MQTT o inviare dati falsi alla piattaforma.',
          "Le contromisure sono la cifratura con TLS e l'accesso al broker MQTT solo con credenziali.",
        ],
      },
    ],
  },
  en: {
    titolo: 'OBD telemetry',
    sommario: 'An OBD telemetry system over Bluetooth and Wi-Fi, with vulnerability analysis.',
    contesto: 'IoT Security exam',
    tecnologie: ['ESP32', 'OBD-II', 'Bluetooth Low Energy', 'Wi-Fi', 'MQTT', 'TLS'],
    sezioni: [
      {
        titolo: 'Goal',
        testo: [
          "Reading a car's data in real time, such as engine speed, road speed and temperature, and studying how secure its path is.",
        ],
      },
      {
        titolo: 'How it works',
        testo: [
          "An adapter plugged into the car's OBD-II port sends the data over Bluetooth to an ESP32 microcontroller. The ESP32 publishes it over Wi-Fi with the MQTT protocol, and a web platform shows it in real time.",
        ],
      },
      {
        titolo: 'Security',
        testo: [
          'We analysed the possible attacks on each step. Without protection, anyone on the same network can read the MQTT messages or send fake data to the platform.',
          'The countermeasures are TLS encryption and access to the MQTT broker only with credentials.',
        ],
      },
    ],
  },
} satisfies Progetto;
