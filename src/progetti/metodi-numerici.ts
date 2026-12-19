import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'grafico',
  ordine: 21,
  it: {
    titolo: 'Minimi e regressione',
    sommario: "Minimo di una funzione in due variabili e modello di regressione, con discesa del gradiente per ridurre l'errore fino a un minimo locale.",
    contesto: 'Esame di Numerical Methods',
    tecnologie: ['Algebra lineare', 'Analisi numerica', 'SVD', 'URV', 'QR', 'Adam'],
    sezioni: [
      {
        testo: [
          "Il progetto parte dalla pulizia del dataset e arriva all'applicazione dei principi matematici: vettori, matrici, algebra lineare e analisi numerica.",
          "Tra i metodi usati ci sono le decomposizioni SVD, URV e QR e l'ottimizzatore Adam.",
        ],
      },
    ],
  },
  en: {
    titolo: 'Minima and regression',
    sommario: 'Minimum of a bivariate function and a regression model, with gradient descent to reduce the error to a local minimum.',
    contesto: 'Numerical Methods exam',
    tecnologie: ['Linear algebra', 'Numerical analysis', 'SVD', 'URV', 'QR', 'Adam'],
    sezioni: [
      {
        testo: [
          'The project goes from cleaning the dataset to applying the mathematics behind it: vectors, matrices, linear algebra and numerical analysis.',
          'The methods include the SVD, URV and QR decompositions and the Adam optimiser.',
        ],
      },
    ],
  },
} satisfies Progetto;
