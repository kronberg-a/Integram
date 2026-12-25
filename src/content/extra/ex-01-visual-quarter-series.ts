import type { Lesson } from '@/types/lesson';

export const LESSON_EX_VISUAL_QUARTER_SERIES: Lesson = {
  id: 'ex-01-visual-quarter-series',
  courseId: 'calc2',
  moduleId: 'c2-m3-series',
  order: 1,
  title: 'Quadrat-Viertelung: ∑ 1/4ᵏ = 1/3',
  subtitle: 'Einer der schönsten visuellen Beweise der Mathematik – ganz ohne komplizierte Rechnung',
  estimatedMinutes: 5,
  concepts: ['Selbstähnliche Zerlegung des Einheitsquadrats', 'Beweis ohne Worte für $\\sum_{k=1}^{\\infty} \\dfrac{1}{4^k} = \\dfrac{1}{3}$'],
  keywords: ['Geometrische Reihe', 'Beweis ohne Worte', 'Quadrat', 'Viertelung', 'Fraktal', 'Extra'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Visuelle Geometrie',
      title: 'Wie viel Fläche füllen unendlich viele Viertel-Quadrate?',
      story:
        'Wir färben von einem $1 \\times 1$-Einheitsquadrat zuerst das linke untere Viertel ($\\dfrac{1}{4}$) violett. Vom übrigen Viertel rechts oben färben wir wieder ein Viertel ($\\dfrac{1}{16}$), dann $\\dfrac{1}{64}$ – unendlich oft weiter.',
      question:
        'Welchen exakten Bruchteil des gesamten Quadrats nimmt die violette Fläche am Ende ein?',
      animation: {
        scene: 'visual-square-series',
        controls: [{ id: 'n', label: 'Tiefe n', min: 1, max: 8, step: 1, defaultValue: 3 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Symmetrie in 3 identische Teile',
      explanation:
        'In jeder einzelnen Stufe teilen wir das freie Restquadrat in $4$ gleich große Viertel: $1$ violettes, $1$ türkises, $1$ oranges – und das $4.$ Viertel wird im nächsten Schritt genauso weitergeteilt!',
      formulaLatex: '\\sum_{k=1}^{\\infty} \\dfrac{1}{4^k} = \\dfrac{1}{4} + \\dfrac{1}{16} + \\dfrac{1}{64} + \\dots = \\dfrac{1}{3}',
      animation: {
        scene: 'visual-square-series',
        controls: [{ id: 'n', label: 'Tiefe n', min: 1, max: 8, step: 1, defaultValue: 5 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Doppelter Beweis: Geometrisch & Algebraisch',
      goalLatex: '\\sum_{k=1}^{\\infty} \\dfrac{1}{4^k} = \\dfrac{1}{3}',
      intro: 'Wir bestätigen das faszinierende Quadrat-Bild zusätzlich Schritt für Schritt algebraisch.',
      steps: [
        {
          id: 's1',
          title: 'Geometrische Symmetrie auf jeder Stufe $k$',
          formulaLatex: 'A_{\\text{violett}}^{(k)} = A_{\\text{türkis}}^{(k)} = A_{\\text{orange}}^{(k)} = \\dfrac{1}{4^k}',
          ruleTag: 'Symmetrie',
          whyDetail:
            'Auf jeder Stufe $k$ entstehen exakt drei kongruente Quadrate in Violett, Türkis und Orange. Daher haben alle drei Farben nach $n$ Schritten exakt dieselbe Gesamtfläche!',
        },
        {
          id: 's2',
          title: 'Das weiße Restquadrat schrumpft auf $0$',
          formulaLatex: 'A_{\\text{Rest}}^{(n)} = \\dfrac{1}{4^n} \\;\\xrightarrow{n\\to\\infty}\\; 0',
          ruleTag: 'Nullfolge',
          whyDetail:
            'Nach $n$ Teilungen bleibt rechts oben nur noch ein winziges weißes Quadrat der Fläche $\\dfrac{1}{4^n}$ übrig. Für $n \\to \\infty$ verschwindet es vollständig – die drei gleich großen Farben füllen zusammen die gesamte Fläche $1$.',
        },
        {
          id: 's3',
          title: 'Durch $3$ teilen liefert exakt $\\dfrac{1}{3}$',
          formulaLatex: '3 \\cdot A_{\\text{violett}} = 1 \\;\\Longrightarrow\\; A_{\\text{violett}} = \\dfrac{1}{3}',
          ruleTag: 'Visueller Beweis',
          whyDetail:
            'Da alle drei Farben gleich groß sind und zusammen exakt $1$ ergeben, besitzt jede Farbe genau ein Drittel der Gesamtfläche: $\\dfrac{1}{3}$!',
        },
        {
          id: 's4',
          title: 'Algebraische Probe über die geometrische Reihe',
          formulaLatex: '\\sum_{k=1}^{\\infty} \\left(\\dfrac{1}{4}\\right)^k = \\dfrac{\\dfrac{1}{4}}{1 - \\dfrac{1}{4}} = \\dfrac{\\dfrac{1}{4}}{\\dfrac{3}{4}} = \\dfrac{1}{4} \\cdot \\dfrac{4}{3} = \\dfrac{1}{3}',
          ruleTag: 'Doppelbruch',
          whyDetail:
            'Weil die Summe erst bei $k = 1$ startet, steht im Zähler der erste Summand $\\dfrac{1}{4}$. Im Nenner ergibt $1 - \\dfrac{1}{4} = \\dfrac{3}{4}$. Division durch einen Bruch bedeutet Multiplikation mit dem Kehrwert $\\dfrac{4}{3}$ – die $4$ kürzt sich weg und es bleibt exakt $\\dfrac{1}{3}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Exakt ein Drittel des Einheitsquadrats!',
      recapProblem: 'Wie viel Fläche nehmen $\\dfrac{1}{4} + \\dfrac{1}{16} + \\dfrac{1}{64} + \\dots$ ein?',
      solutionStepsLatex: ['\\sum_{k=1}^{\\infty} \\dfrac{1}{4^k} = \\dfrac{1}{3}'],
      finalAnswer: 'Exakt $\\dfrac{1}{3}$ – sichtbar auf einen Blick durch die 3 gleich großen Farbtreppen.',
      takeaway: 'Genau dieselbe Reihe nutzte schon Archimedes vor über 2200 Jahren, um die Fläche unter einer Parabel zu berechnen!',
      animation: {
        scene: 'visual-square-series',
        controls: [{ id: 'n', label: 'Tiefe n', min: 1, max: 8, step: 1, defaultValue: 7 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Transfer: Was ergibt $\\sum_{k=1}^{\\infty} \\dfrac{1}{2^k}$?',
      prompt: 'Berechne $\\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dots$ (Startindex $k = 1$!):',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '1' },
          { id: 'b', latex: '2' },
          { id: 'c', latex: '\\dfrac{1}{2}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Nutze $\\dfrac{q}{1 - q}$ mit $q = \\dfrac{1}{2}$.',
      solutionExplanation: '$\\dfrac{\\dfrac{1}{2}}{1 - \\dfrac{1}{2}} = \\dfrac{\\dfrac{1}{2}}{\\dfrac{1}{2}} = 1$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Visuelle geometrische Reihe gemeistert',
      keyFormulasLatex: [
        { label: 'Quadrat-Viertelung', latex: '\\sum_{k=1}^{\\infty} \\dfrac{1}{4^k} = \\dfrac{1}{3}' },
        { label: 'Quadrat-Halbierung', latex: '\\sum_{k=1}^{\\infty} \\dfrac{1}{2^k} = 1' },
      ],
      keyTakeaways: [
        'Selbstähnliche Zerlegungen verwandeln unendliche Reihen in sofort sichtbare Symmetrien.',
        'Jeder visuelle Beweis lässt sich exakt durch die Formel $\\dfrac{q}{1-q}$ bestätigen.',
      ],
      pitfallWarning:
        'Achte auf den Startindex: $\\sum_{k=1}^{\\infty} \\dfrac{1}{4^k} = \\dfrac{1}{3}$, aber $\\sum_{k=0}^{\\infty} \\dfrac{1}{4^k} = 1 + \\dfrac{1}{3} = \\dfrac{4}{3}$!',
    },
  ],
};
