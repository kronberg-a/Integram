import type { Lesson } from '@/types/lesson';

export const LESSON_C2_GEOMETRIC_SERIES: Lesson = {
  id: 'c2-02-geometric-series',
  courseId: 'calc2',
  moduleId: 'c2-m3-series',
  order: 1,
  title: 'Die geometrische Reihe',
  subtitle: 'Wann eine unendliche Summe endlich bleibt – bewiesen über den Teleskop-Trick',
  estimatedMinutes: 6,
  concepts: ['Partialsummen $S_n = \\sum_{k=0}^n q^k$', 'Konvergenzformel $\\dfrac{1}{1-q}$ für $|q| < 1$'],
  keywords: ['Geometrische Reihe', 'Konvergenz', 'Divergenz', 'Partialsumme', 'Zenon', 'Calc 2'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Unendliche Summen',
      title: 'Kann die Summe unendlich vieler Zahlen endlich sein?',
      story:
        'Du legst zuerst $1\\,\\text{m}$ zurück, dann $\\dfrac{1}{2}\\,\\text{m}$, dann $\\dfrac{1}{4}\\,\\text{m}$, dann $\\dfrac{1}{8}\\,\\text{m}$ – unendlich oft weiter.',
      question:
        'Für welche Faktoren $q$ wächst die Summe $1 + q + q^2 + q^3 + \\dots$ gegen eine feste Zahl, und wie lautet ihr exakter Wert?',
      animation: {
        scene: 'geometric-series',
        controls: [{ id: 'q', label: 'Faktor q', min: -0.9, max: 1.05, step: 0.05, defaultValue: 0.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die geometrische Reihe',
      explanation:
        'Multipliziert man jeden Summanden mit demselben konstanten Faktor $q$, entsteht eine geometrische Reihe. Sie konvergiert genau dann, wenn $|q| < 1$ gilt.',
      formulaLatex: '\\sum_{k=0}^{\\infty} q^k = \\dfrac{1}{1 - q} \\quad \\text{für } |q| < 1',
      prerequisites: ['$|q| < 1$ (für $|q| \\ge 1$ divergiert die Reihe)'],
      animation: {
        scene: 'geometric-series',
        controls: [{ id: 'q', label: 'Faktor q', min: -0.9, max: 1.05, step: 0.05, defaultValue: 0.5 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung der Summenformel',
      goalLatex: 'S_n = \\sum_{k=0}^{n} q^k = \\dfrac{1 - q^{n+1}}{1 - q} \\;\\xrightarrow{n\\to\\infty}\\; \\dfrac{1}{1 - q}',
      intro: 'Mit einem einzigen geschickten Multiplikations-Trick heben sich fast alle Terme gegenseitig weg.',
      steps: [
        {
          id: 's1',
          title: 'Endliche Partialsumme $S_n$ ausschreiben',
          formulaLatex: 'S_n = 1 + q + q^2 + q^3 + \\dots + q^n',
          ruleTag: 'Partialsumme',
          whyDetail:
            'Eine unendliche Reihe ist definiert als der Grenzwert ihrer endlichen Teilsummen $S_n$. Wir betrachten deshalb zuerst die Summe bis zum Index $n$.',
        },
        {
          id: 's2',
          title: 'Die gesamte Gleichung mit $q$ multiplizieren',
          formulaLatex: 'q \\cdot S_n = q + q^2 + q^3 + \\dots + q^n + q^{n+1}',
          ruleTag: 'Multiplikation',
          whyDetail:
            'Jeder einzelne Summand auf der rechten Seite wird mit $q$ multipliziert – dadurch rückt jede Potenz genau um $1$ nach rechts (aus $1$ wird $q$, aus $q^n$ wird $q^{n+1}$).',
        },
        {
          id: 's3',
          title: 'Zweite Gleichung von der ersten abziehen (Teleskop!)',
          formulaLatex: 'S_n - q \\cdot S_n = (1 + q + \\dots + q^n) - (q + \\dots + q^n + q^{n+1}) = 1 - q^{n+1}',
          ruleTag: 'Teleskop-Kürzung',
          whyDetail:
            'Alle mittleren Terme $q, q^2, \\dots, q^n$ treten einmal mit $+$ und einmal mit $-$ auf und heben sich vollständig zu $0$ weg! Übrig bleiben nur der allererste Term $1$ und der allerletzte Term $-q^{n+1}$.',
        },
        {
          id: 's4',
          title: '$S_n$ ausklammern und durch $(1 - q)$ teilen',
          formulaLatex: 'S_n \\cdot (1 - q) = 1 - q^{n+1} \\;\\Longrightarrow\\; S_n = \\dfrac{1 - q^{n+1}}{1 - q} \\quad (q \\neq 1)',
          ruleTag: 'Auflösen',
          whyDetail:
            'Da $q \\neq 1$ gilt, ist $1 - q \\neq 0$, also dürfen wir durch $(1 - q)$ teilen. Das ist die exakte geschlossene Formel für jede endliche geometrische Summe!',
        },
        {
          id: 's5',
          title: 'Grenzwert $n \\to \\infty$ für $|q| < 1$ bilden',
          formulaLatex: '\\lim_{n\\to\\infty} q^{n+1} = 0 \\;\\Longrightarrow\\; \\lim_{n\\to\\infty} S_n = \\dfrac{1 - 0}{1 - q} = \\dfrac{1}{1 - q}',
          ruleTag: 'Grenzwert',
          whyDetail:
            'Für jede Zahl mit $|q| < 1$ schrumpfen die Potenzen $q^{n+1}$ gegen $0$ (z. B. $\\left(\\dfrac{1}{2}\\right)^{100} \\approx 0$). Damit verschwindet $q^{n+1}$ im Zähler und es bleibt exakt $\\dfrac{1}{1 - q}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Exakt $2\\,\\text{m}$!',
      recapProblem: 'Welchen Wert hat $1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dots$?',
      solutionStepsLatex: [
        '\\sum_{k=0}^{\\infty} \\left(\\dfrac{1}{2}\\right)^k = \\dfrac{1}{1 - \\dfrac{1}{2}} = \\dfrac{1}{\\dfrac{1}{2}} = 2',
      ],
      finalAnswer: 'Die unendliche Summe ergibt exakt $2\\,\\text{m}$.',
      takeaway: 'Die geometrische Reihe ist der wichtigste Vergleichsmaßstab für fast alle Konvergenzkriterien in Calculus 2.',
      animation: {
        scene: 'geometric-series',
        controls: [{ id: 'q', label: 'Faktor q', min: -0.9, max: 1.05, step: 0.05, defaultValue: 0.5 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Geometrische Reihe berechnen',
      prompt: 'Berechne den exakten Grenzwert von $\\sum_{k=0}^{\\infty} \\left(\\dfrac{1}{3}\\right)^k$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{3}{2}' },
          { id: 'b', latex: '\\dfrac{2}{3}' },
          { id: 'c', latex: '3' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $q = \\dfrac{1}{3}$ in $\\dfrac{1}{1 - q}$ ein: $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$.',
      solutionExplanation: '$\\dfrac{1}{1 - \\dfrac{1}{3}} = \\dfrac{1}{\\dfrac{2}{3}} = \\dfrac{3}{2}$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Geometrische Reihe gemeistert',
      keyFormulasLatex: [
        { label: 'Geometrische Reihe ($|q| < 1$)', latex: '\\sum_{k=0}^{\\infty} q^k = \\dfrac{1}{1 - q}' },
      ],
      keyTakeaways: [
        'Konvergenz genau für $|q| < 1$; bei $q = 1$ addiert man $1 + 1 + 1 + \\dots = \\infty$.',
        'Achte immer auf den Startindex: Beginnt die Summe bei $k = 1$ statt $k = 0$, fehlt der erste Term $q^0 = 1$!',
      ],
      pitfallWarning:
        'Startindex prüfen! $\\sum_{k=1}^{\\infty} q^k = \\dfrac{q}{1 - q}$ (nicht $\\dfrac{1}{1 - q}$!).',
    },
  ],
};
