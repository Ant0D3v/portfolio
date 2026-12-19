import type { Progetto } from './tipi';

export default {
  gruppo: 'lavori',
  icona: 'gemma',
  ordine: 10,
  it: {
    titolo: 'Gestionale Gioielleria',
    sommario: 'Un inventario di gioielli semplice da usare, con foto, materiali e orafi.',
    contesto: 'Progetto di gruppo',
    tecnologie: ['Next.js', 'TypeScript', 'React', 'PocketBase', 'Tailwind CSS'],
    sezioni: [
      {
        testo: [
          "Ogni gioiello ha una scheda con foto, file, materiali e orafo. L'applicazione funziona nella rete locale e avvisa quando lo spazio sul disco sta per finire.",
        ],
      },
    ],
  },
  en: {
    titolo: 'Jewellery management app',
    sommario: 'An easy-to-use jewellery inventory with photos, materials and goldsmiths.',
    contesto: 'Group project',
    sezioni: [
      {
        testo: [
          'Each piece has a record with photos, files, materials and goldsmith. The application runs on the local network and warns when disk space is running out.',
        ],
      },
    ],
  },
} satisfies Progetto;
