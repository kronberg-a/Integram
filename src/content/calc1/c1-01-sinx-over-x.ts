import type { Lesson } from '@/types/lesson';

export const LESSON_C1_SINX_OVER_X: Lesson = {
  id: 'c1-01-sinx-over-x',
  courseId: 'calc1',
  moduleId: 'c1-m1-limits',
  order: 1,
  title: 'Der Schlüsselgrenzwert sin(x)/x',
  subtitle: 'Warum 0/0 hier exakt 1 ergibt – bewiesen über den Sandwich-Satz',
  estimatedMinutes: 5,
  concepts: ['Sandwich-Satz (Einschnürung)', 'Geometrischer Flächenvergleich'],
  keywords: ['Grenzwert', 'sin(x)/x', 'Sandwich', 'Squeeze', 'Bogenmaß', 'Einheitskreis'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Grenzwerte',
      title: 'Was passiert bei x = 0?',
      story:
        'Setzt man in $f(x) = \\dfrac{\\sin x}{x}$ direkt $x = 0$ ein, entsteht der unbestimmte Ausdruck $\\dfrac{0}{0}$. Trotzdem zeigt der Graph ein Loch bei exakt $y = 1$.',
      question:
        'Wie können wir ohne L’Hôpital (das selbst $(\\sin x)\'$ braucht!) lückenlos beweisen, dass der Grenzwert wirklich $1$ ist?',
      animation: {
        scene: 'limit-epsilon-delta',
        controls: [
          { id: 'x', label: 'Position x', min: -1.6, max: 1.6, step: 0.02, defaultValue: 0.9 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Der Sandwich-Satz (Squeeze Theorem)',
      explanation:
        'Wenn eine Funktion f(x) in einer Umgebung von x₀ zwischen zwei Schranken g(x) und h(x) eingeklemmt ist und beide Schranken gegen denselben Grenzwert L streben, muss auch f(x) gegen L streben.',
      formulaLatex: 'g(x) \\le f(x) \\le h(x) \\;\\land\\; \\lim_{x\\to x_0} g(x) = \\lim_{x\\to x_0} h(x) = L \\;\\Longrightarrow\\; \\lim_{x\\to x_0} f(x) = L',
      prerequisites: ['Gültig in einer punktierten Umgebung um x₀', 'x muss im Bogenmaß stehen'],
      tokenLinks: [
        {
          id: 'lower',
          latex: 'g(x) = \\cos x',
          color: 'amber',
          meaning: 'Die untere Schranke: Für x → 0 nähert sich cos(x) dem Wert 1.',
          highlightKey: 'lower',
        },
        {
          id: 'middle',
          latex: 'f(x) = \\frac{\\sin x}{x}',
          color: 'blue',
          meaning: 'Die eingeklemmte Ziel-Funktion mit Definitionslücke bei x = 0.',
          highlightKey: 'middle',
        },
        {
          id: 'upper',
          latex: 'h(x) = 1',
          color: 'emerald',
          meaning: 'Die obere Schranke: konstant gleich 1.',
          highlightKey: 'upper',
        },
      ],
      animation: {
        scene: 'limit-epsilon-delta',
        controls: [
          { id: 'x', label: 'Annäherung x', min: -1.5, max: 1.5, step: 0.02, defaultValue: 0.7 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung von lim (sin x)/x = 1',
      goalLatex: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\quad (x \\text{ im Bogenmaß})',
      intro: 'Wir leiten die Einschließung über drei Flächen im Einheitskreis für 0 < x < π/2 her.',
      sideCards: [
        {
          id: 'sc-radian',
          tabLabel: 'Warum Bogenmaß?',
          kind: 'reminder',
          title: 'Die Kreissektor-Fläche braucht Bogenmaß',
          formulaLatex: 'A_{\\text{Sektor}} = \\frac{1}{2} r^2 x = \\frac{1}{2} x \\quad (r = 1)',
          body: 'Nur im Bogenmaß ist die Bogenlänge am Einheitskreis exakt gleich dem Winkel x. Im Gradmaß stünde dort ein zusätzlicher Faktor π/180.',
        },
        {
          id: 'sc-squeeze-plot',
          tabLabel: 'Live-Graph',
          kind: 'visual',
          title: 'Einschnürung live testen',
          body: 'Ziehe x ganz nah an 0 und beobachte, wie cos(x) und 1 die blaue Kurve sin(x)/x exakt auf Höhe 1 zusammendrücken.',
          animation: {
            scene: 'limit-epsilon-delta',
            controls: [
              { id: 'x', label: 'x', min: -1.4, max: 1.4, step: 0.02, defaultValue: 0.5 },
            ],
          },
        },
      ],
      steps: [
        {
          id: 's1',
          title: 'Flächenvergleich am Einheitskreis',
          formulaLatex: 'A_{\\triangle\\text{innen}} \\le A_{\\text{Sektor}} \\le A_{\\triangle\\text{außen}}',
          ruleTag: 'Geometrie',
          highlightAction: 'neutral',
          animation: {
            scene: 'unit-circle-squeeze',
            controls: [{ id: 'x', label: 'Winkel x (rad)', min: 0.1, max: 1.2, step: 0.02, defaultValue: 0.68 }],
          },
          whyDetail:
            'Für $0 < x < \\dfrac{\\pi}{2}$ liegt das innere Dreieck (Höhe $\\sin x$) vollständig im Kreissektor (Winkel $x$), und dieser liegt vollständig im äußeren Tangenten-Dreieck (Höhe $\\tan x$).',
        },
        {
          id: 's2',
          title: 'Flächenformeln einsetzen',
          formulaLatex: '\\frac{1}{2}\\sin x \\le \\frac{1}{2} x \\le \\frac{1}{2}\\tan x',
          ruleTag: 'Bogenmaß',
          highlightAction: 'substitute',
          animation: {
            scene: 'unit-circle-squeeze',
            controls: [{ id: 'x', label: 'Winkel x (rad)', min: 0.1, max: 1.2, step: 0.02, defaultValue: 0.52 }],
          },
          whyDetail:
            'Die Grundseite ist jeweils der Radius $r = 1$. Damit sind die drei Flächen $\\dfrac{1}{2} \\cdot 1 \\cdot \\sin x$, $\\dfrac{1}{2} \\cdot 1^2 \\cdot x$ (Sektor im Bogenmaß!) und $\\dfrac{1}{2} \\cdot 1 \\cdot \\tan x$.',
        },
        {
          id: 's3',
          title: 'Mit 2 multiplizieren & durch sin(x) teilen',
          formulaLatex: '1 \\le \\frac{x}{\\sin x} \\le \\frac{1}{\\cos x}',
          ruleTag: 'sin x > 0',
          highlightAction: 'factor',
          animation: {
            scene: 'limit-epsilon-delta',
            controls: [{ id: 'x', label: 'Annäherung x', min: -1.4, max: 1.4, step: 0.02, defaultValue: 0.55 }],
          },
          checkpoint: {
            prompt: 'Warum bleiben die Ungleichheitszeichen beim Teilen durch sin(x) erhalten?',
            options: [
              { id: 'a', labelText: 'Weil wir 0 < x < π/2 betrachten und dort sin(x) > 0 ist' },
              { id: 'b', labelText: 'Weil sin(x) immer positiv ist' },
              { id: 'c', labelText: 'Weil wir danach den Kehrwert nehmen' },
            ],
            correctOptionId: 'a',
            explanation: 'Auf (0, π/2) ist sin(x) strikt positiv, also drehen sich die ≤-Zeichen nicht um.',
          },
          whyDetail:
            'Da $0 < x < \\dfrac{\\pi}{2}$ gilt, ist $\\sin x > 0$. Wir dürfen durch $\\sin x$ teilen, ohne die Ungleichung umzudrehen. Mit $\\tan x = \\dfrac{\\sin x}{\\cos x}$ bleibt rechts $\\dfrac{1}{\\cos x}$.',
        },
        {
          id: 's4',
          title: 'Kehrwerte bilden',
          formulaLatex: '\\cos x \\le \\frac{\\sin x}{x} \\le 1',
          ruleTag: 'Kehrwert dreht ≤',
          highlightAction: 'expand',
          whyDetail:
            'Alle drei Terme sind strikt positiv. Beim Bilden der Kehrwerte drehen sich die Ungleichheitszeichen um – aus $1 \\le \\dfrac{x}{\\sin x} \\le \\dfrac{1}{\\cos x}$ wird $\\cos x \\le \\dfrac{\\sin x}{x} \\le 1$.',
        },
        {
          id: 's5',
          title: 'Symmetrie & Sandwich-Satz anwenden',
          formulaLatex: '\\lim_{x\\to 0} \\cos x = 1 \\;\\Longrightarrow\\; \\lim_{x\\to 0} \\frac{\\sin x}{x} = 1',
          ruleTag: 'Grenzwert',
          highlightAction: 'limit',
          whyDetail:
            'Da sowohl cos(-x) = cos(x) als auch sin(-x)/(-x) = sin(x)/x gerade Funktionen sind, gilt die Ungleichung auch für -π/2 < x < 0. Da beide Schranken gegen 1 konvergieren, erzwingt der Sandwich-Satz den Grenzwert 1.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Das 0/0-Rätsel ist lückenlos bewiesen',
      recapProblem: 'Ursprüngliche Frage: Warum steuert sin(x)/x bei x → 0 trotz 0/0 exakt auf 1 zu?',
      solutionStepsLatex: [
        '\\cos x \\le \\frac{\\sin x}{x} \\le 1 \\quad (0 < |x| < \\tfrac{\\pi}{2})',
        '\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1',
      ],
      finalAnswer: 'Der Grenzwert ist exakt 1 – ganz ohne Zirkelschluss über L’Hôpital.',
      takeaway:
        'Dieser Grenzwert ist das Fundament für die Ableitung (sin x)′ = cos x.',
      animation: {
        scene: 'limit-epsilon-delta',
        controls: [
          { id: 'x', label: 'Position x', min: -1.0, max: 1.0, step: 0.01, defaultValue: 0.05 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Skalierter Grenzwert',
      prompt: 'Berechne den Grenzwert durch geschicktes Erweitern mit 3:',
      promptLatex: '\\lim_{x\\to 0} \\frac{\\sin(3x)}{x}',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '1' },
          { id: 'b', latex: '3' },
          { id: 'c', latex: '\\frac{1}{3}' },
          { id: 'd', latex: '0' },
        ],
        correctOptionId: 'b',
      },
      hint: 'Schreibe sin(3x)/x = 3 · sin(3x)/(3x) und substituiere u = 3x → 0.',
      solutionExplanation:
        'Mit u = 3x gilt u → 0 für x → 0. Also ist lim 3 · sin(u)/u = 3 · 1 = 3.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Achtung: Gradmaß vs. Bogenmaß!',
      prompt:
        'Gilt lim (x → 0) sin(x°)/x = 1 auch dann, wenn x im Gradmaß (z. B. 1°, 0.1°) gemessen wird?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Ja, die Winkel-Einheit spielt für den Grenzwert keine Rolle.' },
          { id: 'b', text: 'Nein, der Grenzwert ist dann π/180 ≈ 0,01745.' },
        ],
        correctOptionId: 'b',
      },
      hint: 'Rechne x° ins Bogenmaß um: x° = (π/180)·x rad.',
      solutionExplanation:
        'sin(x°) = sin((π/180)x). Durch Erweitern entsteht der Faktor π/180 – deshalb rechnet man in der Analysis immer im Bogenmaß!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Schlüsselgrenzwert gemeistert',
      keyFormulasLatex: [
        { label: 'Grundgrenzwert (Bogenmaß)', latex: '\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1' },
        { label: 'Sandwich-Ungleichung', latex: '\\cos x \\le \\frac{\\sin x}{x} \\le 1' },
      ],
      keyTakeaways: [
        'Der Beweis gelingt rein geometrisch am Einheitskreis ohne L’Hôpital.',
        'Der Sandwich-Satz löst 0/0-Grenzwerte, wenn man zwei passende Schranken findet.',
      ],
      pitfallWarning:
        'Benutze niemals die Regel von L’Hôpital, um lim sin(x)/x = 1 zu „beweisen“ – das wäre ein Zirkelschluss, weil (sin x)′ = cos x genau diesen Grenzwert voraussetzt!',
    },
  ],
};
