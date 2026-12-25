import type { Lesson } from '@/types/lesson';

export const LESSON_P0_EULER_NUMBER: Lesson = {
  id: 'p0-01-euler-number',
  courseId: 'precalc',
  moduleId: 'p0-m1-foundations',
  order: 1,
  title: 'Die Eulersche Zahl e',
  subtitle: 'Warum stetige Verzinsung nicht ins Unendliche wächst, sondern exakt bei $e \\approx 2{,}71828$ landet',
  estimatedMinutes: 5,
  concepts: ['Zinseszins-Folge $(1 + \\dfrac{1}{n})^n$', 'Eulersche Zahl $e$ als Grenzwert'],
  keywords: ['Euler', 'e', 'Zinseszins', 'Grenzwert', 'Exponentialfunktion', 'Precalculus'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Wachstum',
      title: 'Wird man durch häufigere Zinsen unendlich reich?',
      story:
        'Eine Bank bietet $100\\%$ Jahreszins auf $1\\,\\text{€}$. Zahlst du einmal pro Jahr Zinsen, hast du $2\\,\\text{€}$. Bei monatlicher Verzinsung gibt es $12$-mal jeweils $\\dfrac{1}{12}$ Zins.',
      question:
        'Wächst das Guthaben bei immer kürzeren Zinsperioden $n \\to \\infty$ über alle Grenzen – oder gibt es eine feste Obergrenze?',
      animation: {
        scene: 'euler-compound',
        controls: [{ id: 'n', label: 'Perioden n', min: 1, max: 50, step: 1, defaultValue: 4 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Zinseszins-Folge $a_n$',
      explanation:
        'Teilt man das Jahr in $n$ gleich lange Abschnitte, erhält man in jedem Abschnitt den Zinssatz $\\dfrac{1}{n}$. Da Zinsen wieder mitverzinst werden, multipliziert sich das Startkapital $n$-mal mit $\\left(1 + \\dfrac{1}{n}\\right)$.',
      formulaLatex: 'a_n = \\left(1 + \\dfrac{1}{n}\\right)^n',
      prerequisites: ['$n \\in \\mathbb{N}$ (natürliche Zahl $\\ge 1$)'],
      animation: {
        scene: 'euler-compound',
        controls: [{ id: 'n', label: 'Perioden n', min: 1, max: 50, step: 1, defaultValue: 12 }],
      },
    },
    {
      id: 'c2',
      type: 'concept',
      conceptIndex: 2,
      title: 'Definition der Eulerschen Zahl $e$',
      explanation:
        'Die Folge $a_n$ wächst zwar streng monoton, bleibt aber stets unter $3$. Nach dem Monotoniekriterium besitzt sie einen eindeutigen Grenzwert – die irrationale Zahl $e$.',
      formulaLatex: 'e := \\lim_{n \\to \\infty} \\left(1 + \\dfrac{1}{n}\\right)^n \\approx 2{,}71828',
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Warum bleibt $\\left(1 + \\dfrac{1}{n}\\right)^n$ immer kleiner als $3$?',
      goalLatex: '\\left(1 + \\dfrac{1}{n}\\right)^n < 3 \\quad \\text{für alle } n \\in \\mathbb{N}',
      intro: 'Wir schätzen jeden Term der Binomischen Entwicklung lückenlos nach oben ab.',
      steps: [
        {
          id: 's1',
          title: 'Binomischen Lehrsatz anwenden',
          formulaLatex: '\\left(1 + \\dfrac{1}{n}\\right)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\cdot 1^{n-k} \\cdot \\left(\\dfrac{1}{n}\\right)^k = \\sum_{k=0}^{n} \\binom{n}{k} \\cdot \\dfrac{1}{n^k}',
          ruleTag: 'Binomischer Lehrsatz',
          whyDetail:
            'Jede Potenz $1^{n-k}$ ist gleich $1$ und fällt als Faktor weg. Übrig bleibt der Binomialkoeffizient $\\binom{n}{k}$ multipliziert mit dem Bruch $\\dfrac{1}{n^k}$.',
        },
        {
          id: 's2',
          title: 'Binomialkoeffizienten vollständig ausschreiben',
          formulaLatex: '\\binom{n}{k} \\cdot \\dfrac{1}{n^k} = \\dfrac{1}{k!} \\cdot \\dfrac{n \\cdot (n-1) \\cdot \\dots \\cdot (n-k+1)}{n \\cdot n \\cdot \\dots \\cdot n}',
          ruleTag: 'Definition',
          whyDetail:
            'Wir schreiben $\\binom{n}{k} = \\dfrac{n(n-1)\\cdots(n-k+1)}{k!}$ aus und verteilen die $k$ Faktoren $n$ aus dem Nenner $n^k$ unter die $k$ Faktoren im Zähler.',
        },
        {
          id: 's3',
          title: 'Jeden einzelnen Bruch durch $1$ abschätzen',
          formulaLatex: '\\dfrac{n}{n} \\cdot \\dfrac{n-1}{n} \\cdots \\dfrac{n-k+1}{n} \\le 1 \\cdot 1 \\cdots 1 = 1 \\;\\Longrightarrow\\; \\binom{n}{k}\\dfrac{1}{n^k} \\le \\dfrac{1}{k!}',
          ruleTag: 'Abschätzung',
          whyDetail:
            'Da jeder Zähler kleiner oder gleich $n$ ist, ist jeder einzelne Bruch $\\le 1$. Das Produkt ist also höchstens $1$, und damit ist der gesamte $k$-te Summand höchstens $\\dfrac{1}{k!}$.',
        },
        {
          id: 's4',
          title: 'Fakultät $k!$ mit Zweierpotenz $2^{k-1}$ vergleichen',
          formulaLatex: 'k! = 1 \\cdot 2 \\cdot 3 \\cdots k \\ge 1 \\cdot 2 \\cdot 2 \\cdots 2 = 2^{k-1} \\;\\Longrightarrow\\; \\dfrac{1}{k!} \\le \\dfrac{1}{2^{k-1}}',
          ruleTag: 'Kehrwert',
          whyDetail:
            'Für $k \\ge 2$ ist jeder Faktor ab $2$ mindestens so groß wie $2$. Weil $k!$ im Nenner steht, dreht sich das Zeichen beim Kehrwert um: $\\dfrac{1}{k!} \\le \\dfrac{1}{2^{k-1}}$.',
        },
        {
          id: 's5',
          title: 'Geometrische Summe ergibt Schranke $3$',
          formulaLatex: '\\left(1 + \\dfrac{1}{n}\\right)^n \\le 1 + 1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dots + \\dfrac{1}{2^{n-1}} < 1 + 2 = 3',
          ruleTag: 'Obergrenze',
          whyDetail:
            'Die Summe $1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dots$ nähert sich von unten der Zahl $2$. Zusammen mit dem ersten Summanden $1$ bleibt die gesamte Folge garantiert streng unter $3$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Bei $e \\approx 2{,}72\\,\\text{€}$ ist Schluss!',
      recapProblem: 'Ursprüngliche Frage: Wächst das Guthaben bei stetiger Verzinsung ins Unendliche?',
      solutionStepsLatex: [
        '\\lim_{n \\to \\infty} \\left(1 + \\dfrac{1}{n}\\right)^n = e \\approx 2{,}71828\\,\\text{€}',
      ],
      finalAnswer: 'Selbst bei unendlich vielen Zinsperioden pro Sekunde wächst $1\\,\\text{€}$ niemals über $e \\approx 2{,}72\\,\\text{€}$ hinaus.',
      takeaway:
        'Genau diese Zahl $e$ macht später in Calculus 1 die Ableitung der Exponentialfunktion einzigartig: $(e^x)\' = e^x$.',
      animation: {
        scene: 'euler-compound',
        controls: [{ id: 'n', label: 'Perioden n', min: 1, max: 50, step: 1, defaultValue: 50 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Halbjährliche Verzinsung ($n = 2$)',
      prompt: 'Berechne $a_2 = \\left(1 + \\dfrac{1}{2}\\right)^2$ exakt:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{9}{4} = 2{,}25' },
          { id: 'b', latex: '2{,}00' },
          { id: 'c', latex: '\\dfrac{5}{2} = 2{,}50' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Rechne zuerst $1 + \\dfrac{1}{2} = \\dfrac{3}{2}$ und quadriere Zähler und Nenner getrennt.',
      solutionExplanation: '$\\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{3^2}{2^2} = \\dfrac{9}{4} = 2{,}25$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Die Eulersche Zahl $e$ verstanden',
      keyFormulasLatex: [
        { label: 'Grenzwert-Definition', latex: 'e = \\lim_{n \\to \\infty} \\left(1 + \\dfrac{1}{n}\\right)^n \\approx 2{,}71828' },
      ],
      keyTakeaways: [
        'Die Folge $a_n$ wächst monoton, ist aber streng durch $3$ nach oben beschränkt.',
        'Stetiges Wachstum führt ganz natürlich auf die Basis $e$.',
      ],
      pitfallWarning:
        'Man darf nicht zuerst innen $\\dfrac{1}{n} \\to 0$ setzen und dann $1^\\infty = 1$ schließen! $1^\\infty$ ist ein unbestimmter Ausdruck – hier ergibt er $e$.',
    },
  ],
};
