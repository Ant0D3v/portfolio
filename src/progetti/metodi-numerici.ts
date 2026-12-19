import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'grafico',
  ordine: 21,
  it: {
    titolo: 'Minimi e regressione',
    sommario: "Minimo di una funzione in due variabili e modello di regressione, con discesa del gradiente per ridurre l'errore fino a un minimo locale.",
    contesto: 'Esame di Numerical Methods',
    tecnologie: ['Python', 'NumPy', 'Algebra lineare', 'SVD', 'URV', 'QR', 'Adam'],
    sezioni: [
      {
        titolo: 'Regressione',
        testo: [
          'Il modello stima i costi delle assicurazioni sanitarie a partire da 1.338 casi, dopo aver preparato i dati. Ho confrontato equazioni normali, fattorizzazione QR e SVD, controllando la stabilità numerica di ogni metodo.',
          'Sui dati di prova il modello spiega circa il 78% della variabilità dei costi, ma sbaglia molto sui casi estremi.',
        ],
      },
      {
        titolo: 'Ricerca del minimo',
        testo: [
          'Ho cercato il minimo di una funzione in due variabili con la discesa del gradiente e con il metodo di Newton. Partendo dallo stesso punto, il primo ha richiesto 3.692 iterazioni e il secondo 6.',
        ],
      },
    ],
  },
  en: {
    titolo: 'Minima and regression',
    sommario: 'Minimum of a bivariate function and a regression model, with gradient descent to reduce the error to a local minimum.',
    contesto: 'Numerical Methods exam',
    tecnologie: ['Python', 'NumPy', 'Linear algebra', 'SVD', 'URV', 'QR', 'Adam'],
    sezioni: [
      {
        titolo: 'Regression',
        testo: [
          'The model estimates health insurance costs from 1,338 cases, after preparing the data. I compared normal equations, QR factorisation and SVD, checking the numerical stability of each method.',
          'On the test data the model explains about 78% of the variation in costs, but it is far off on extreme cases.',
        ],
      },
      {
        titolo: 'Finding the minimum',
        testo: [
          "I looked for the minimum of a function of two variables with gradient descent and with Newton's method. From the same starting point, the first took 3,692 iterations and the second 6.",
        ],
      },
    ],
  },
} satisfies Progetto;
