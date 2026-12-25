import type { MatheSternBlock } from './lesson';

export interface ProofCheckLine {
  id: string;
  stepLabel: string;
  text: string;
}

export interface ProofCheckItem {
  id: string;
  block: MatheSternBlock;
  title: string;
  claim: string;
  lines: ProofCheckLine[];
  /** ID der fehlerhaften Zeile oder 'valid', wenn der Beweis lückenlos korrekt ist */
  flawLineId: string | 'valid';
  /** Tap 2: Warum genau ist diese Zeile falsch (oder warum ist der Beweis korrekt)? */
  reasonPrompt: string;
  reasonOptions: { id: string; text: string }[];
  correctReasonId: string;
  /** Korrektur / Gegenbeispiel zum Aufklappen */
  fixExplanation: string;
  relatedLessonId: string;
}
