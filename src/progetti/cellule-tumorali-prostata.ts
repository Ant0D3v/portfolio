import type { Progetto } from './tipi';

export default {
  gruppo: 'magistrale',
  icona: 'microscopio',
  ordine: 1,
  it: {
    titolo: 'ResNet50 e Swin-Tiny a confronto',
    sommario: 'Classificazione di cellule tumorali della prostata con tecniche di Explainable AI.',
    contesto: 'Esame di Urban Security',
    tecnologie: ['ResNet50', 'Swin-Tiny', 'Explainable AI'],
    sezioni: [
      {
        testo: [
          'Il progetto mette a confronto due modelli di natura diversa sullo stesso compito: ResNet50, una rete convoluzionale, e Swin-Tiny, basato su transformer.',
          'Le tecniche di Explainable AI servono a capire su cosa si basa ciascuna classificazione, un aspetto essenziale in ambito medico.',
          'Titolo originale: Comparative Analysis Between ResNet50 and Swin-Tiny for Prostate Tumor Cell Classification with Explainable AI.',
        ],
      },
    ],
  },
  en: {
    titolo: 'ResNet50 and Swin-Tiny compared',
    sommario: 'Prostate tumour cell classification with Explainable AI techniques.',
    contesto: 'Urban Security exam',
    sezioni: [
      {
        testo: [
          'The project compares two different kinds of model on the same task: ResNet50, a convolutional network, and Swin-Tiny, which is based on transformers.',
          'Explainable AI techniques help show what each classification is based on, which is essential in medicine.',
          'Original title: Comparative Analysis Between ResNet50 and Swin-Tiny for Prostate Tumor Cell Classification with Explainable AI.',
        ],
      },
    ],
  },
} satisfies Progetto;
