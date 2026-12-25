import type { Lesson } from '@/types/lesson';

export const LESSON_C1_RIEMANN_INTEGRAL: Lesson = {
  id: 'c1-03-riemann-integral',
  courseId: 'calc1',
  moduleId: 'c1-m4-integrals',
  order: 1,
  title: 'Riemann-Summen & Integral',
  subtitle: 'Wie unendlich dünne Rechtecke die exakte Fläche unter einer Parabel liefern',
  estimatedMinutes: 6,
  concepts: ['Riemann-Summe (Zerlegung)', 'Bestimmtes Integral als Grenzwert'],
  keywords: ['Integral', 'Riemann-Summe', 'Fläche', 'Obersumme', 'Summenformel'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Flächenmessung',
      title: 'Wie groß ist die Fläche unter x²?',
      story:
        'Für Rechtecke und Dreiecke kennen wir einfache Flächenformeln. Aber die Parabel f(x) = x² auf [0, 2] hat eine gekrümmte Oberkante.',
      question:
        'Wie berechnen wir den exakten Flächeninhalt unter f(x) = x² von 0 bis 2 allein aus Rechtecken?',
      animation: {
        scene: 'riemann-sum',
        controls: [
          { id: 'n', label: 'Rechtecke n', min: 2, max: 40, step: 1, defaultValue: 6 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Riemann-Summe mit n Rechtecken',
      explanation:
        'Wir zerlegen $[a, b]$ in $n$ gleich breite Streifen der Breite $\\Delta x = \\dfrac{b - a}{n}$ und summieren die Rechtecksflächen Höhe $\\cdot$ Breite auf.',
      formulaLatex: 'R_n = \\sum_{i=1}^{n} f(x_i) \\cdot \\Delta x \\quad \\text{mit } \\Delta x = \\frac{b-a}{n}',
      tokenLinks: [
        {
          id: 'area',
          latex: 'f(x_i)\\cdot \\Delta x',
          color: 'emerald',
          meaning: 'Fläche des i-ten grünen Rechtecks (Höhe f(xᵢ) mal Breite Δx).',
          highlightKey: 'area',
        },
        {
          id: 'dx',
          latex: '\\Delta x',
          color: 'amber',
          meaning: 'Breite jedes einzelnen Streifens – schrumpft für n → ∞ gegen 0.',
          highlightKey: 'dx',
        },
      ],
      animation: {
        scene: 'riemann-sum',
        controls: [
          { id: 'n', label: 'Streifen n', min: 2, max: 40, step: 1, defaultValue: 10 },
        ],
      },
    },
    {
      id: 'c2',
      type: 'concept',
      conceptIndex: 2,
      title: 'Das bestimmte Integral',
      explanation:
        'Lassen wir die Anzahl der Rechtecke n → ∞ gehen, schrumpft der Treppenfehler auf 0. Der Grenzwert heißt bestimmtes Integral.',
      formulaLatex: '\\int_{a}^{b} f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^{n} f(x_i)\\,\\Delta x',
      prerequisites: ['f ist auf [a, b] beschränkt und (z. B.) stetig'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Exakte Fläche unter f(x) = x² auf [0, 2]',
      goalLatex: '\\int_0^2 x^2\\,dx = \\frac{8}{3}',
      intro: 'Wir berechnen die Obersumme Rₙ exakt und bilden dann den Grenzwert n → ∞.',
      sideCards: [
        {
          id: 'sc-quad-sum',
          tabLabel: 'Summenformel',
          kind: 'reminder',
          title: 'Summe der ersten n Quadratzahlen',
          formulaLatex: '\\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6}',
          body: 'Diese Formel lässt sich per vollständiger Induktion beweisen und verwandelt die lange Summe in einen kompakten Bruch in n.',
        },
      ],
      steps: [
        {
          id: 's1',
          title: 'Streifenbreite und Stützstellen festlegen',
          formulaLatex: '\\Delta x = \\frac{2-0}{n} = \\frac{2}{n}, \\quad x_i = i \\cdot \\frac{2}{n}',
          ruleTag: 'Zerlegung',
          highlightAction: 'neutral',
          whyDetail:
            'Das Intervall [0, 2] hat Länge 2. Der i-te rechte Randpunkt liegt bei xᵢ = 2i/n.',
        },
        {
          id: 's2',
          title: 'In die Riemann-Summe einsetzen',
          formulaLatex: 'R_n = \\sum_{i=1}^{n} \\left(\\frac{2i}{n}\\right)^2 \\cdot \\frac{2}{n} = \\frac{8}{n^3} \\sum_{i=1}^{n} i^2',
          ruleTag: 'Faktor rausziehen',
          highlightAction: 'factor',
          whyDetail:
            'Da 8/n³ nicht vom Laufindex i abhängt, dürfen wir diesen konstanten Faktor vor das Summenzeichen ziehen.',
        },
        {
          id: 's3',
          title: 'Quadratsummenformel anwenden',
          formulaLatex: 'R_n = \\frac{8}{n^3} \\cdot \\frac{n(n+1)(2n+1)}{6} = \\frac{4}{3} \\cdot \\frac{(n+1)(2n+1)}{n^2}',
          ruleTag: 'Summenformel',
          highlightAction: 'substitute',
          whyDetail:
            'Wir ersetzen ∑ i² durch n(n+1)(2n+1)/6 und kürzen ein n sowie 8/6 = 4/3.',
        },
        {
          id: 's4',
          title: 'Ausmultiplizieren & durch n² teilen',
          formulaLatex: 'R_n = \\frac{4}{3} \\left(2 + \\frac{3}{n} + \\frac{1}{n^2}\\right)',
          ruleTag: 'Termumformung',
          highlightAction: 'expand',
          whyDetail:
            '(n+1)(2n+1) = 2n² + 3n + 1. Teilen wir jeden Summanden durch n², isolieren wir die Nullfolgen 3/n und 1/n².',
        },
        {
          id: 's5',
          title: 'Grenzwert n → ∞ bilden',
          formulaLatex: '\\lim_{n\\to\\infty} R_n = \\frac{4}{3}(2 + 0 + 0) = \\frac{8}{3}',
          ruleTag: 'n → ∞',
          highlightAction: 'limit',
          whyDetail:
            'Für $n \\to \\infty$ gehen $\\dfrac{3}{n} \\to 0$ und $\\dfrac{1}{n^2} \\to 0$. Der Treppenfehler verschwindet vollständig und es bleibt exakt $\\dfrac{8}{3} \\approx 2{,}667$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Exakte Fläche: 8/3 ≈ 2,667',
      recapProblem: 'Ursprüngliche Frage: Wie groß ist die exakte Fläche unter x² auf [0, 2]?',
      solutionStepsLatex: ['\\int_0^2 x^2\\,dx = \\frac{8}{3} \\approx 2{,}667'],
      finalAnswer: 'Exakt 8/3 Flächeneinheiten.',
      takeaway:
        'Später liefert der Hauptsatz der Differential- und Integralrechnung dasselbe Ergebnis in 2 Sekunden über die Stammfunktion x³/3!',
      animation: {
        scene: 'riemann-sum',
        controls: [{ id: 'n', label: 'Streifen n', min: 2, max: 40, step: 1, defaultValue: 32 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Streifenbreite bestimmen',
      prompt: 'Du zerlegst das Intervall [1, 5] in n = 8 gleich breite Rechtecke. Wie groß ist Δx?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\Delta x = 0{,}5' },
          { id: 'b', latex: '\\Delta x = 0{,}625' },
          { id: 'c', latex: '\\Delta x = 2' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Nutze Δx = (b - a)/n mit a = 1, b = 5 und n = 8.',
      solutionExplanation: '(5 - 1) / 8 = 4 / 8 = 0,5.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Riemann-Integral gemeistert',
      keyFormulasLatex: [
        { label: 'Bestimmtes Integral', latex: '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i)\\,\\Delta x' },
      ],
      keyTakeaways: [
        'Jedes Integral ist der Grenzwert einer Summe unendlich vieler unendlich dünner Rechtecke.',
        'Stetigkeit auf [a, b] garantiert, dass Ober- und Untersumme gegen denselben Wert konvergieren.',
      ],
      pitfallWarning:
        'Das bestimmte Integral ist eine orientierte Fläche: Liegt f(x) unterhalb der x-Achse, liefert das Integral einen negativen Beitrag!',
    },
  ],
};
