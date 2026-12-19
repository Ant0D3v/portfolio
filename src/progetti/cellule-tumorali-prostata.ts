import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'microscopio',
  ordine: 1,
  it: {
    titolo: 'ResNet50 e Swin-Tiny a confronto',
    sommario: 'Classificazione di cellule tumorali della prostata con tecniche di Explainable AI.',
    contesto: 'Esame di Urban Security, progetto di gruppo',
    tecnologie: ['Python', 'PyTorch', 'ResNet50', 'Swin-Tiny', 'Explainable AI'],
    sezioni: [
      {
        titolo: 'Problema',
        testo: [
          'Distinguere le cellule tumorali dai globuli bianchi in immagini al microscopio. In ambito medico non basta una risposta corretta: bisogna anche capire su cosa si basa.',
        ],
      },
      {
        titolo: 'Approccio',
        testo: [
          'Abbiamo confrontato una rete convoluzionale, ResNet50, e un modello basato su transformer, Swin-Tiny, sulle stesse 29.310 immagini e con una validazione incrociata a 5 fold.',
          "Nelle immagini originali le due classi erano inquadrate in modo diverso, e i modelli avrebbero potuto imparare l'inquadratura invece della cellula. Per questo abbiamo ritagliato e centrato ogni cellula.",
          "Ogni previsione è spiegata con tre tecniche: Integrated Gradients, LIME e MuPAX. Modelli e spiegazioni sono riuniti in un'applicazione desktop.",
        ],
      },
      {
        titolo: 'Risultato',
        testo: [
          'Su 4.397 immagini mai viste in addestramento, ResNet50 ne ha sbagliate 18 e Swin-Tiny 15. MuPAX ha dato le mappe più precise, ma è anche la tecnica più lenta.',
          'Valori così alti vanno letti con cautela: i dati vengono da un solo tipo di strumento e la qualità delle spiegazioni è stata valutata a occhio.',
        ],
      },
    ],
  },
  en: {
    titolo: 'ResNet50 and Swin-Tiny compared',
    sommario: 'Prostate tumour cell classification with Explainable AI techniques.',
    contesto: 'Urban Security exam, group project',
    tecnologie: ['Python', 'PyTorch', 'ResNet50', 'Swin-Tiny', 'Explainable AI'],
    sezioni: [
      {
        titolo: 'Problem',
        testo: [
          'Telling tumour cells from white blood cells in microscope images. In medicine a correct answer is not enough: you also need to know what it is based on.',
        ],
      },
      {
        titolo: 'Approach',
        testo: [
          'We compared a convolutional network, ResNet50, with a transformer-based model, Swin-Tiny, on the same 29,310 images using 5-fold cross-validation.',
          'In the original images the two classes were framed differently, so the models could have learned the framing instead of the cell. To avoid this we cropped and centred every cell.',
          'Each prediction is explained with three techniques: Integrated Gradients, LIME and MuPAX. Models and explanations come together in a desktop application.',
        ],
      },
      {
        titolo: 'Result',
        testo: [
          'On 4,397 images never seen during training, ResNet50 got 18 wrong and Swin-Tiny 15. MuPAX produced the most precise maps, but it is also the slowest technique.',
          'Scores this high call for caution: the data comes from a single type of instrument, and the quality of the explanations was judged by eye.',
        ],
      },
    ],
  },
} satisfies Progetto;
