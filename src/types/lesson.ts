import type { AnimationConfig } from './animation';

export type CourseId =
  | 'mae'
  | 'stochastik'
  | 'tech1'
  | 'tech2'
  | 'tech3'
  | 'precalc'
  | 'calc1'
  | 'calc2'
  | 'calc3'
  | 'geometry'
  | 'linalg';

export type MatheSternBlock = 'maE' | 'MA-1+' | 'MA-2+' | 'MA-3+' | 'MA-4+';

export interface PatternSignature {
  /** 2–3 kurze visuelle Muster-Signale (LaTeX erlaubt) */
  clues: string[];
  /** Erster Reflex-Ansatz (LaTeX) */
  firstMoveLatex: string;
  /** Wann die Technik NICHT funktioniert */
  warning: string;
}

export interface FormulaTokenLink {
  /** Symbol/label shown as interactive chip below or inside the formula */
  id: string;
  latex: string;
  color: 'blue' | 'emerald' | 'amber' | 'rose' | 'violet';
  meaning: string;
  /** Highlight key forwarded to the AnimationConfig renderer */
  highlightKey: string;
}

/** Überlappende Side-Swipe-Karte für Zusatz-Visualisierungen, 2. Perspektiven oder Hilfssätze */
export interface SideCard {
  id: string;
  /** Kurzes Label auf der Peek-Lasche am rechten Rand, z. B. "Grafik", "2D-Schnitt", "Hilfssatz" */
  tabLabel: string;
  kind: 'visual' | 'reminder' | 'deep-dive';
  title: string;
  body: string;
  formulaLatex?: string;
  animation?: AnimationConfig;
}

interface BaseCard {
  id: string;
  /** Optionale überlappende Zusatz-Karten, die von rechts hereingewischt werden können */
  sideCards?: SideCard[];
}

export interface ApplicationExample {
  /** Fachbereich / Praxis-Kontext, z. B. "Informatik", "Physik", "KI", "Medizin" */
  domain: string;
  /** Konkreter 1-Satz-Nutzen: Was ermöglicht dieses Thema in der Praxis? */
  concreteUse: string;
}

/** Phase 1: Einstiegskarte – stellt das konkrete Problem vor */
export interface ProblemCard extends BaseCard {
  type: 'problem';
  badge: string;
  title: string;
  story: string;
  question: string;
  animation: AnimationConfig;
  /** 2 konkrete Praxis-Anwendungen direkt am Lektionsstart ("Wozu braucht man das?") */
  applications?: ApplicationExample[];
}

/** Phase 2: Konzeptkarte – max. 2 neue Konzepte pro Lektion */
export interface ConceptCard extends BaseCard {
  type: 'concept';
  conceptIndex: 1 | 2;
  title: string;
  explanation: string;
  formulaLatex: string;
  prerequisites?: string[];
  /** Optionale Erkennungs-Signatur für Integrationstechniken (Math-Scribbles-Stil) */
  patternSignature?: PatternSignature;
  tokenLinks?: FormulaTokenLink[];
  animation?: AnimationConfig;
}

export interface DerivationCheckpoint {
  prompt: string;
  options: { id: string; labelLatex?: string; labelText?: string }[];
  correctOptionId: string;
  explanation: string;
}

export interface DerivationStep {
  id: string;
  title: string;
  formulaLatex: string;
  /** Kurzer Grund, sichtbar am Schritt */
  ruleTag: string;
  /** Ausführliche „Warum erlaubt?“-Erklärung ohne übersprungene Details */
  whyDetail: string;
  /** Visuelle Hervorhebung im Formel-Stack */
  highlightAction?: 'expand' | 'cancel' | 'factor' | 'limit' | 'substitute' | 'neutral';
  /** Optionaler Mini-Checkpoint vor dem Aufdecken dieses Schritts */
  checkpoint?: DerivationCheckpoint;
  /** Optionale gekoppelte Grafik-Aktualisierung */
  animation?: AnimationConfig;
}

/** Phase 3: Detaillierte, lückenlose Herleitung */
export interface DerivationCard extends BaseCard {
  type: 'derivation';
  title: string;
  goalLatex: string;
  intro: string;
  steps: DerivationStep[];
}

/** Phase 4: Auflösung des Einstiegsproblems aus Karte 1 */
export interface ResolutionCard extends BaseCard {
  type: 'resolution';
  title: string;
  recapProblem: string;
  solutionStepsLatex: string[];
  finalAnswer: string;
  takeaway: string;
  animation: AnimationConfig;
}

export type ExerciseCategory = 'visual' | 'calculation' | 'edge-case';

export interface MultipleChoiceExercise {
  kind: 'multiple-choice';
  options: { id: string; latex?: string; text?: string }[];
  correctOptionId: string;
}

export interface TermChipsExercise {
  kind: 'term-chips';
  /** Verfügbare Chips zum Antippen (inkl. Distraktoren) */
  chips: string[];
  /** Korrekte Reihenfolge der Chips */
  correctSequence: string[];
}

export interface SliderExercise {
  kind: 'slider';
  min: number;
  max: number;
  step: number;
  initialValue: number;
  targetValue: number;
  tolerance: number;
  unit?: string;
}

export interface ProofBuilderStepOption {
  id: string;
  /** Kurze Rolle, z. B. "Induktionsanfang", "Abschätzung", "Widerspruch" */
  label: string;
  /** Mathematischer Schritt (LaTeX + Text via MathText) */
  content: string;
  /** Spezifisches Feedback, falls dieser Schritt falsch platziert oder ein Distraktor ist */
  wrongReason?: string;
}

export interface ProofBuilderExercise {
  kind: 'proof-builder';
  /** Zu beweisende Aussage (LaTeX) */
  claimLatex: string;
  /** Alle anklickbaren Bausteine (inkl. 1–2 Distraktoren) */
  steps: ProofBuilderStepOption[];
  /** Korrekte geordnete ID-Folge der Beweisschritte */
  correctOrder: string[];
}

/** Phase 5: Übungskarte (visuell, Term-Chips, Slider oder Beweis-Builder) */
export interface ExerciseCard extends BaseCard {
  type: 'exercise';
  category: ExerciseCategory;
  title: string;
  prompt: string;
  promptLatex?: string;
  animation?: AnimationConfig;
  interaction:
    | MultipleChoiceExercise
    | TermChipsExercise
    | SliderExercise
    | ProofBuilderExercise;
  hint: string;
  solutionExplanation: string;
}

/** Phase 6: Merksatz & Abschluss */
export interface SummaryCard extends BaseCard {
  type: 'summary';
  title: string;
  keyTakeaways: string[];
  keyFormulasLatex: { label: string; latex: string }[];
  pitfallWarning: string;
}

export type LessonCard =
  | ProblemCard
  | ConceptCard
  | DerivationCard
  | ResolutionCard
  | ExerciseCard
  | SummaryCard;

export interface SubLesson {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  cards: LessonCard[];
}

export interface Lesson {
  id: string;
  courseId: CourseId;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  /** Maximal 2 neue Konzepte pro Lektion */
  concepts: [string] | [string, string];
  keywords: string[];
  cards: LessonCard[];
  /** Optionale Aufteilung komplexer Themen in 2–3 kurze Sub-Lektionen (3–4 Min.) */
  subLessons?: SubLesson[];
  /** Zugehörigkeit zu offiziellen HHG-Mathe*-Blöcken (Single Source of Truth) */
  matheSternBlocks?: MatheSternBlock[];
  /** Markiert Lektionen mit strengem Mathe*-Pflichtbeweis */
  hasRigorousProof?: boolean;
}

export interface CourseModule {
  id: string;
  courseId: CourseId;
  order: number;
  title: string;
  description: string;
  icon: string;
  lessonIds: string[];
}

export interface Course {
  id: CourseId;
  shortTitle: string;
  title: string;
  subtitle: string;
  accentColor: string;
  modules: CourseModule[];
}
