import { icone, type NomeIcona } from '../data/icone';

export function Icona({ nome, className = 'size-6' }: { nome: NomeIcona; className?: string }) {
  const Disegno = icone[nome];
  return <Disegno className={`shrink-0 text-caffe ${className}`} strokeWidth={1.75} aria-hidden="true" />;
}
