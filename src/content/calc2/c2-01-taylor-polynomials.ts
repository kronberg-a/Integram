import type { Lesson } from '@/types/lesson';

export const LESSON_C2_TAYLOR: Lesson = {
  id: 'c2-01-taylor-polynomials',
  courseId: 'calc2',
  moduleId: 'c2-m4-taylor-ode',
  order: 1,
  title: 'Taylor-Polynome',
  subtitle: 'Wie man transzendente Funktionen wie sin(x) exakt durch Polynome nachbaut',
  estimatedMinutes: 6,
  concepts: ['Lokale Polynom-Approximation', 'Taylor-Koeffizienten f⁽ᵏ⁾(0)/k!'],
  keywords: ['Taylor', 'Reihe', 'Polynom', 'sin(x)', 'Approximation', 'Fakultät', 'Calc 2'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Calculus 2',
      title: 'Wie berechnet dein Handy sin(0,5)?',
      story:
        'Ein Prozessor kann im Kern nur addieren und multiplizieren – also Polynome auswerten. Trotzdem liefert er für sin(0,5) sofort 0,4794255…',
      question:
        'Wie konstruieren wir ein Polynom Tₙ(x), das sich an sin(x) so eng anschmiegt, dass es sin(0,5) auf 5 Nachkommastellen genau trifft?',
      animation: {
        scene: 'taylor-polynomial',
        controls: [
          { id: 'degree', label: 'Grad N', min: 1, max: 9, step: 2, defaultValue: 3 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Das Taylor-Polynom um x₀ = 0',
      explanation:
        'Damit ein Polynom Tₙ(x) eine Funktion f(x) lokal optimal nachahmt, fordern wir, dass bei x = 0 nicht nur der Funktionswert, sondern alle ersten n Ableitungen übereinstimmen.',
      formulaLatex: 'T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k',
      prerequisites: ['f ist bei x₀ = 0 mindestens n-mal differenzierbar'],
      tokenLinks: [
        {
          id: 'target',
          latex: 'f(x) = \\sin x',
          color: 'blue',
          meaning: 'Die blaue Originalfunktion, die wir nachbauen wollen.',
          highlightKey: 'target',
        },
        {
          id: 'poly',
          latex: 'T_n(x)',
          color: 'violet',
          meaning: 'Das violette Taylor-Polynom – je höher N, desto weiter schmiegt es sich an!',
          highlightKey: 'poly',
        },
      ],
      animation: {
        scene: 'taylor-polynomial',
        controls: [
          { id: 'degree', label: 'Grad N', min: 1, max: 9, step: 2, defaultValue: 5 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Warum steht im Nenner genau k! ?',
      goalLatex: 'c_k = \\frac{f^{(k)}(0)}{k!}',
      intro: 'Wir starten mit einem allgemeinen Polynom P(x) = c₀ + c₁x + c₂x² + c₃x³ + … und bestimmen jeden Koeffizienten cₖ.',
      sideCards: [
        {
          id: 'sc-taylor-plot',
          tabLabel: 'Live-Plot',
          kind: 'visual',
          title: 'Grad N live erhöhen',
          body: 'Sieh dir an, wie jeder neue Term (-1)^k x^(2k+1)/(2k+1)! den Fehler bei x = 0,5 drastisch verkleinert.',
          animation: {
            scene: 'taylor-polynomial',
            controls: [
              { id: 'degree', label: 'Grad N', min: 1, max: 9, step: 2, defaultValue: 3 },
            ],
          },
        },
      ],
      steps: [
        {
          id: 's1',
          title: 'Allgemeiner Polynom-Ansatz',
          formulaLatex: 'P(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \\dots',
          ruleTag: 'Ansatz',
          highlightAction: 'neutral',
          whyDetail:
            'Wir suchen die noch unbekannten Zahlen c₀, c₁, c₂, c₃, sodass P(0) = f(0), P′(0) = f′(0), P″(0) = f″(0) usw. gilt.',
        },
        {
          id: 's2',
          title: 'Mehrfach ableiten (Potenzregel)',
          formulaLatex: "P'(x) = c_1 + 2c_2 x + 3c_3 x^2 + \\dots \\\\ P''(x) = 2\\cdot 1\\,c_2 + 3\\cdot 2\\,c_3 x + \\dots \\\\ P^{(3)}(x) = 3\\cdot 2\\cdot 1\\,c_3 + \\dots",
          ruleTag: 'k-mal ableiten',
          highlightAction: 'expand',
          whyDetail:
            'Beim k-fachen Ableiten von xᵏ wandern nacheinander die Exponenten k, (k-1), …, 2, 1 als Faktoren nach vorne. Ihr Produkt ist exakt k! (k-Fakultät). Alle kleineren Potenzen fallen weg.',
        },
        {
          id: 's3',
          title: 'x = 0 einsetzen & nach cₖ auflösen',
          formulaLatex: 'P^{(k)}(0) = k! \\cdot c_k = f^{(k)}(0) \\;\\Longrightarrow\\; c_k = \\frac{f^{(k)}(0)}{k!}',
          ruleTag: 'Durch k! teilen',
          highlightAction: 'factor',
          whyDetail:
            'Setzen wir x = 0 ein, verschwinden alle höheren Terme mit x, x², … – übrig bleibt nur k! · cₖ. Dividieren durch k! liefert sofort die berühmte Taylor-Formel.',
        },
        {
          id: 's4',
          title: 'Auf f(x) = sin(x) anwenden',
          formulaLatex: 'T_5(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} = x - \\frac{x^3}{6} + \\frac{x^5}{120}',
          ruleTag: 'Einsetzen',
          highlightAction: 'limit',
          whyDetail:
            'Die Ableitungen von sin(x) bei 0 wechseln zyklisch: 0, 1, 0, -1, 0, 1, … Deshalb fallen alle geraden Potenzen weg und es bleiben nur die ungeraden Terme mit wechselndem Vorzeichen.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'sin(0,5) auf 5 Stellen genau – nur mit + und ·',
      recapProblem: 'Ursprüngliche Frage: Wie genau trifft T₅(x) den Wert sin(0,5)?',
      solutionStepsLatex: [
        'T_5(0{,}5) = 0{,}5 - \\frac{0{,}125}{6} + \\frac{0{,}03125}{120} \\approx 0{,}479427',
        '\\sin(0{,}5) \\approx 0{,}479426',
      ],
      finalAnswer: 'Schon mit Grad 5 beträgt der Fehler weniger als 0,000002!',
      takeaway:
        'Mit dem Taylor-Polynom können Computer komplizierte Funktionen blitzschnell über wenige Grundrechenarten berechnen.',
      animation: {
        scene: 'taylor-polynomial',
        controls: [
          { id: 'degree', label: 'Grad N', min: 1, max: 9, step: 2, defaultValue: 5 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Taylor-Polynom T₃(x) von sin(x) bauen',
      prompt: 'Setze das Taylor-Polynom 3. Grades von sin(x) um x₀ = 0 aus den Bausteinen zusammen:',
      interaction: {
        kind: 'term-chips',
        chips: ['x', '-', '\\frac{x^3}{6}', '+', '\\frac{x^2}{2}', '\\frac{x^3}{3}'],
        correctSequence: ['x', '-', '\\frac{x^3}{6}'],
      },
      hint: 'Im Nenner steht 3! = 3 · 2 · 1 = 6, nicht 3.',
      solutionExplanation: 'T₃(x) = x - x³/3! = x - x³/6.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Taylor-Polynome gemeistert',
      keyFormulasLatex: [
        { label: 'Taylor-Polynom um 0', latex: 'T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k' },
        { label: 'Sinus-Approximation', latex: '\\sin x \\approx x - \\frac{x^3}{3!} + \\frac{x^5}{5!}' },
      ],
      keyTakeaways: [
        'Der Faktor 1/k! kompensiert exakt die Faktoren, die beim k-fachen Ableiten von xᵏ entstehen.',
        'Höherer Grad vergrößert das Intervall guter Näherung um den Entwicklungspunkt x₀.',
      ],
      pitfallWarning:
        'Nicht jede unendlich oft differenzierbare Funktion stimmt überall mit ihrer Taylor-Reihe überein (Konvergenzradius beachten!).',
    },
  ],
};
