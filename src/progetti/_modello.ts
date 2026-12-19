// Copia questo file, rinominalo (es. nuovo-progetto.ts) e compilalo.
// I file che iniziano con "_" non vengono pubblicati.
import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale', // lavori, magistrale oppure triennale
  icona: 'cartella', // i nomi disponibili sono in src/data/icone.ts
  ordine: 50,
  // link: 'https://indirizzo-del-progetto.it',
  // codice: 'https://github.com/utente/repository',
  it: {
    titolo: 'Nome del progetto',
    sommario: 'Una frase che dice cosa fa e per chi.',
    contesto: 'Nome dell’esame, cliente o contesto',
    tecnologie: ['Python', 'Docker'],
    sezioni: [
      { titolo: 'Problema', testo: ['Com’era la situazione prima e cosa mancava.'] },
      { titolo: 'Approccio', testo: ['Due o tre decisioni prese, e perché.'] },
      { titolo: 'Risultato', testo: ['Solo fatti che puoi dimostrare.'] },
    ],
  },
  // en: { titolo: '', sommario: '', contesto: '', sezioni: [] },
} satisfies Progetto;
