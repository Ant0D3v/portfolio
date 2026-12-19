// Nomi utilizzabili nel campo "icona" dei progetti e in profilo.ts.
// Per aggiungerne una: scegli su https://lucide.dev/icons, importala e mettila nell'elenco.
import {
  Award, BedDouble, Book, Brain, Car, ChartSpline, ClipboardCheck, CodeXml, Database, Folder, Gamepad2, Gem,
  Globe, GraduationCap, Landmark, Microscope, Monitor, PenTool, School, ShieldCheck, Smartphone, UserCheck, Workflow,
} from 'lucide-react';

export const icone = {
  appello: ClipboardCheck,
  auto: Car,
  banca: Landmark,
  camera: BedDouble,
  cartella: Folder,
  cervello: Brain,
  codice: CodeXml,
  database: Database,
  design: PenTool,
  gemma: Gem,
  libro: Book,
  gioco: Gamepad2,
  grafico: ChartSpline,
  laurea: GraduationCap,
  microscopio: Microscope,
  persona: UserCheck,
  premio: Award,
  processo: Workflow,
  schermo: Monitor,
  scuola: School,
  sicurezza: ShieldCheck,
  sito: Globe,
  telefono: Smartphone,
};

export type NomeIcona = keyof typeof icone;
