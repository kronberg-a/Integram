import type { Lesson } from '@/types/lesson';

/**
 * Calculus 2 – Integrationstechniken & Anwendungen (6 vollständige Lektionen):
 * 1. Partielle Integration (inkl. ∫ ln(x) dx & Phönix-Trick)
 * 2. Partialbruchzerlegung
 * 3. Trigonometrische Substitution
 * 4. Uneigentliche Integrale (p-Kriterium & Gabriels Horn)
 * 5. Rotationskörper & Bogenlänge
 * 6. Numerische Integration (Trapez- & Simpson-Regel)
 */

export const LESSON_C2_INTEGRATION_BY_PARTS: Lesson = {
  id: 'c2-03-integration-by-parts',
  courseId: 'calc2',
  moduleId: 'c2-m1-integration-tech',
  order: 1,
  title: 'Partielle Integration',
  subtitle: 'Die Produktregel rückwärts – inkl. $\\int \\ln(x)\\,dx$ und dem berühmten Phönix-Trick',
  estimatedMinutes: 7,
  concepts: ['Partielle Integration $\\int u\\cdot v\'\\,dx = u\\cdot v - \\int u\'\\cdot v\\,dx$', 'LIATE-Strategie & Phönix-Trick'],
  keywords: ['Partielle Integration', 'Produktregel', 'ln(x)', 'Phönix-Trick', 'LIATE'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Produkte integrieren',
      title: 'Wie integriert man $\\int x \\cdot e^x\\,dx$ oder sogar $\\int \\ln(x)\\,dx$?',
      story:
        'Bei $\\int x \\cdot e^x\\,dx$ hilft keine Substitution – die Ableitung von $x$ ist $1$, nicht $x$. Und bei $\\int \\ln(x)\\,dx$ steht gar kein zweiter Faktor da! Doch genau wie die Substitution die Kettenregel umkehrt, kehrt die partielle Integration die Produktregel um.',
      question:
        'Wie tauschen wir beim Integrieren die Ableitung von einem Faktor auf den anderen – und was ist der Trick bei $\\int \\ln(x)\\,dx$?',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.55 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Formel der partiellen Integration',
      explanation:
        'Wähle einen Faktor $u$ zum Ableiten (er soll einfacher werden, z. B. $x \\to 1$ oder $\\ln x \\to \\dfrac{1}{x}$) und einen Faktor $v\'$ zum Integrieren (z. B. $e^x$ oder die unsichtbare $1$).',
      formulaLatex: "\\int u(x) \\cdot v'(x)\\,dx = u(x) \\cdot v(x) - \\int u'(x) \\cdot v(x)\\,dx",
      prerequisites: ['Produktregel $(u \\cdot v)\' = u\' \\cdot v + u \\cdot v\'$', 'Hauptsatz der Differential- und Integralrechnung'],
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.3 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung aus der Produktregel',
      goalLatex: "\\int_a^b u \\cdot v'\\,dx = \\bigl[u \\cdot v\\bigr]_a^b - \\int_a^b u' \\cdot v\\,dx",
      intro: 'Drei Zeilen reichen – und du wirst die Formel nie wieder vergessen müssen.',
      steps: [
        {
          id: 's1',
          title: 'Mit der Produktregel starten',
          formulaLatex: "\\bigl(u(x) \\cdot v(x)\\bigr)' = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)",
          ruleTag: 'Produktregel',
          whyDetail:
            'Das ist die gewöhnliche Produktregel für zwei stetig differenzierbare Funktionen $u$ und $v$.',
        },
        {
          id: 's2',
          title: 'Beide Seiten von $a$ bis $b$ integrieren',
          formulaLatex: "\\int_a^b \\bigl(u(x) \\cdot v(x)\\bigr)'\\,dx = \\int_a^b u'(x) \\cdot v(x)\\,dx + \\int_a^b u(x) \\cdot v'(x)\\,dx",
          ruleTag: 'Linearität',
          whyDetail:
            'Wir integrieren die linke und rechte Seite. Links hebt das Integral die Ableitung nach dem Hauptsatz (HDI) direkt auf: es bleibt $\\bigl[u(x) \\cdot v(x)\\bigr]_a^b$.',
        },
        {
          id: 's3',
          title: 'Nach $\\int u \\cdot v\'\\,dx$ umstellen',
          formulaLatex: "\\int_a^b u(x) \\cdot v'(x)\\,dx = \\Bigl[u(x) \\cdot v(x)\\Bigr]_a^b - \\int_a^b u'(x) \\cdot v(x)\\,dx",
          ruleTag: 'Umstellen',
          checkpoint: {
            prompt: 'Welcher schlaue Trick macht $\\int \\ln(x)\\,dx$ partiell integrierbar?',
            options: [
              { id: 'a', labelText: 'Schreibe $\\ln(x) = 1 \\cdot \\ln(x)$ mit $v\'(x) = 1$ (also $v(x) = x$) und $u(x) = \\ln(x)$' },
              { id: 'b', labelText: 'Schreibe $\\ln(x) = x \\cdot \\dfrac{1}{x}$' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Dann wird $\\int 1 \\cdot \\ln(x)\\,dx = x \\cdot \\ln(x) - \\int \\dfrac{1}{x} \\cdot x\\,dx = x\\ln(x) - x + C$!',
          },
          whyDetail:
            'Wir subtrahieren $\\int u\' \\cdot v\\,dx$ auf beiden Seiten. Jetzt haben wir das schwierige Integral $\\int u \\cdot v\'$ auf ein einfacheres Integral $\\int u\' \\cdot v$ zurückgeführt!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Sowohl $\\int x \\cdot e^x\\,dx$ als auch $\\int \\ln(x)\\,dx$ gelöst!',
      recapProblem: 'Berechne $\\int x \\cdot e^x\\,dx$ und $\\int \\ln(x)\\,dx$.',
      solutionStepsLatex: [
        "\\int x \\cdot e^x\\,dx = x \\cdot e^x - \\int 1 \\cdot e^x\\,dx = (x - 1) \\cdot e^x + C",
        "\\int 1 \\cdot \\ln(x)\\,dx = x \\cdot \\ln(x) - \\int x \\cdot \\dfrac{1}{x}\\,dx = x \\cdot \\ln(x) - x + C",
      ],
      finalAnswer: 'Und beim „Phönix-Trick“ (z. B. $\\int e^x \\sin x\\,dx$) integriert man zweimal partiell, bis das Startintegral $I$ mit Minus rechts wieder auftaucht und man $2I = \\dots$ nach $I$ auflöst!',
      takeaway: 'LIATE-Regel für die Wahl von $u$ (ableiten): Logarithmen, Inverse Trig, Algebraisch ($x^n$), Trig, Exponential.',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.06 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Partielle Integration anwenden',
      prompt: 'Berechne $\\int x \\cdot \\cos(x)\\,dx$ mit $u(x) = x$ und $v\'(x) = \\cos(x)$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "x \\cdot \\sin(x) + \\cos(x) + C" },
          { id: 'b', latex: "x \\cdot \\sin(x) - \\cos(x) + C" },
          { id: 'c', latex: "-x \\cdot \\sin(x) + \\cos(x) + C" },
          { id: 'd', latex: "\\dfrac{x^2}{2} \\cdot \\sin(x) + C" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Es ist $v(x) = \\sin(x)$, also $x\\sin(x) - \\int 1 \\cdot \\sin(x)\\,dx$. Achte auf das Doppelminus $-(-\\cos x)$!',
      solutionExplanation:
        '$x\\sin(x) - \\int \\sin(x)\\,dx = x\\sin(x) - (-\\cos(x)) + C = x\\sin(x) + \\cos(x) + C$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Partielle Integration gemeistert',
      keyFormulasLatex: [
        { label: 'Partielle Integration', latex: "\\int u \\cdot v'\\,dx = u \\cdot v - \\int u' \\cdot v\\,dx" },
        { label: 'Stammfunktion ln', latex: "\\int \\ln(x)\\,dx = x \\cdot \\ln(x) - x + C" },
      ],
      keyTakeaways: [
        'Partielle Integration ist das direkte Gegenstück zur Produktregel.',
        'Bei $\\int e^x \\sin(x)\\,dx$ führt zweimaliges partielles Integrieren zum Phönix-Trick ($I$ nach links holen).',
      ],
      pitfallWarning:
        'Wählst du $u$ und $v\'$ falsch herum (z. B. $u = e^x, v\' = x$), wird der Exponent von $x$ größer ($x^2$) statt kleiner – dann einfach Rollen tauschen!',
    },
  ],
};

export const LESSON_C2_PARTIAL_FRACTIONS: Lesson = {
  id: 'c2-04-partial-fractions',
  courseId: 'calc2',
  moduleId: 'c2-m1-integration-tech',
  order: 2,
  title: 'Partialbruchzerlegung',
  subtitle: 'Komplexe rationale Brüche in einfache $\\dfrac{A}{x-a}$-Bausteine zerlegen',
  estimatedMinutes: 7,
  concepts: ['Zerlegung in Linearfaktoren', 'Zuhaltemethode & Koeffizientenvergleich'],
  keywords: ['Partialbruchzerlegung', 'rationale Funktion', 'Linearfaktoren', 'Logarithmus', 'Integration'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Logistisches Wachstum',
      title: 'Wie integriert man $\\int \\dfrac{1}{x^2 - 1}\\,dx$?',
      story:
        'In der Biologie und Physik (logistisches Wachstum, chemische Reaktionen 2. Ordnung) taucht ständig das Integral $\\int \\dfrac{1}{x^2 - 1}\\,dx$ auf. Weder Substitution noch partielle Integration helfen hier weiter!',
      question:
        'Wie zerlegen wir einen komplizierten Bruch rückwärts in eine Summe aus einfachen Brüchen der Form $\\dfrac{A}{x - 1} + \\dfrac{B}{x + 1}$?',
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 0.85 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Partialbruchzerlegung (Bruchaddition rückwärts)',
      explanation:
        'Hat der Nenner verschiedene reelle Nullstellen $x_1, x_2$, zerlegt man den echt gebrochenen Bruch in eine Summe aus Einzelbrüchen. Jeder einzelne Baustein lässt sich sofort als Logarithmus integrieren!',
      formulaLatex: "\\dfrac{P(x)}{(x - x_1)(x - x_2)} = \\dfrac{A}{x - x_1} + \\dfrac{B}{x - x_2}",
      prerequisites: ['Zählergrad $<$ Nennergrad (sonst zuerst Polynomdivision!)', 'Nenner faktorisieren'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Zerlegung von $\\dfrac{1}{x^2 - 1}$',
      goalLatex: "\\int \\dfrac{1}{x^2 - 1}\\,dx = \\dfrac{1}{2} \\cdot \\ln\\left|\\dfrac{x - 1}{x + 1}\\right| + C",
      intro: 'Wir führen jeden einzelnen algebraischen Schritt sauber aus – inklusive des schnellen Einsetz-Tricks.',
      steps: [
        {
          id: 's1',
          title: 'Nenner mit 3. Binomischer Formel faktorisieren',
          formulaLatex: "\\dfrac{1}{x^2 - 1} = \\dfrac{1}{(x - 1)(x + 1)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 1}",
          ruleTag: 'Ansatz',
          whyDetail:
            'Weil $x^2 - 1 = (x - 1)(x + 1)$ zwei einfache Nullstellen $x_1 = 1$ und $x_2 = -1$ besitzt, machen wir den Ansatz mit zwei unbekannten Konstanten $A$ und $B$.',
        },
        {
          id: 's2',
          title: 'Mit dem Hauptnenner $(x - 1)(x + 1)$ multiplizieren',
          formulaLatex: "1 = A \\cdot (x + 1) + B \\cdot (x - 1)",
          ruleTag: 'Bruchfrei machen',
          whyDetail:
            'Wir multiplizieren die gesamte Gleichung mit $(x - 1)(x + 1)$. Links kürzt sich der ganze Nenner weg; rechts kürzt sich bei $A$ der Faktor $(x-1)$ und bei $B$ der Faktor $(x+1)$.',
        },
        {
          id: 's3',
          title: 'Nullstellen $x = 1$ und $x = -1$ einsetzen (Einsetzmethode)',
          formulaLatex: "x = 1 \\Rightarrow 1 = 2A \\Rightarrow A = \\dfrac{1}{2} \\qquad \\text{und} \\qquad x = -1 \\Rightarrow 1 = -2B \\Rightarrow B = -\\dfrac{1}{2}",
          ruleTag: 'Bestimmung A, B',
          checkpoint: {
            prompt: 'Warum ist das Einsetzen von $x = 1$ in $1 = A(x+1) + B(x-1)$ so genial?',
            options: [
              { id: 'a', labelText: 'Weil $B \\cdot (1 - 1) = 0$ wegfällt und sofort eine Gleichung nur für $A$ übrig bleibt' },
              { id: 'b', labelText: 'Weil $A$ immer gleich $1$ ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Die Einsetzmethode (Heaviside-Zuhaltemethode) liefert $A$ und $B$ in Sekunden ohne Gleichungssystem!',
          },
          whyDetail:
            'Die Polynomgleichung $1 = A(x+1) + B(x-1)$ gilt für ALLE $x \\in \\mathbb{R}$, also insbesondere auch für $x = 1$ und $x = -1$.',
        },
        {
          id: 's4',
          title: 'Gliedweise integrieren & Logarithmengesetz anwenden',
          formulaLatex: "\\int \\left(\\dfrac{1}{2(x-1)} - \\dfrac{1}{2(x+1)}\\right)\\,dx = \\dfrac{1}{2}\\ln|x-1| - \\dfrac{1}{2}\\ln|x+1| + C = \\dfrac{1}{2}\\ln\\left|\\dfrac{x-1}{x+1}\\right| + C",
          ruleTag: 'Integration',
          whyDetail:
            'Jeder Einzelbruch hat die Stammfunktion $\\ln|x - a|$. Am Ende fassen wir $\\ln(u) - \\ln(v) = \\ln\\left(\\dfrac{u}{v}\\right)$ kompakt zusammen.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Jede rationale Funktion wird integrierbar!',
      recapProblem: 'Wie integrieren wir $\\int \\dfrac{1}{x^2 - 1}\\,dx$?',
      solutionStepsLatex: [
        "\\dfrac{1}{x^2 - 1} = \\dfrac{1}{2} \\cdot \\dfrac{1}{x - 1} - \\dfrac{1}{2} \\cdot \\dfrac{1}{x + 1}",
        "\\int \\dfrac{1}{x^2 - 1}\\,dx = \\dfrac{1}{2} \\cdot \\ln\\left|\\dfrac{x - 1}{x + 1}\\right| + C",
      ],
      finalAnswer: 'Durch Partialbruchzerlegung verwandelt sich das unlösbare Produkt im Nenner in zwei triviale Logarithmen.',
      takeaway: 'Wenn der Zählergrad $\\ge$ Nennergrad ist (z. B. $\\dfrac{x^3}{x^2 - 1}$), führe IMMER zuerst eine Polynomdivision durch!',
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Partialbruchzerlegung finden',
      prompt: 'Wie lautet die korrekte Zerlegung von $\\dfrac{1}{x(x + 1)}$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{1}{x} - \\dfrac{1}{x + 1}" },
          { id: 'b', latex: "\\dfrac{1}{x} + \\dfrac{1}{x + 1}" },
          { id: 'c', latex: "\\dfrac{1}{x + 1} - \\dfrac{1}{x}" },
          { id: 'd', latex: "\\dfrac{2}{x} - \\dfrac{1}{x + 1}" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Mache einfach die Rückprobe: Bringe $\\dfrac{1}{x} - \\dfrac{1}{x+1}$ auf den Hauptnenner $x(x+1)$!',
      solutionExplanation:
        '$\\dfrac{1}{x} - \\dfrac{1}{x+1} = \\dfrac{(x+1) - x}{x(x+1)} = \\dfrac{1}{x(x+1)}$. Das ergibt übrigens auch die Teleskopsumme!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Partialbruchzerlegung im Griff',
      keyFormulasLatex: [
        { label: 'Einfache Nullstellen', latex: "\\dfrac{P(x)}{(x-a)(x-b)} = \\dfrac{A}{x-a} + \\dfrac{B}{x-b}" },
        { label: 'Doppelte Nullstelle', latex: "\\dfrac{P(x)}{(x-a)^2} = \\dfrac{A}{x-a} + \\dfrac{B}{(x-a)^2}" },
      ],
      keyTakeaways: [
        'Bei doppelter Nullstelle $(x-a)^2$ braucht man BEIDE Brüche: $\\dfrac{A}{x-a}$ UND $\\dfrac{B}{(x-a)^2}$.',
        'Bei nicht weiter zerlegbarem quadratischen Nenner $x^2 + 1$ führt die Integration auf $\\arctan(x)$.',
      ],
      pitfallWarning:
        'Vergiss niemals den Grad-Check am Anfang: Ist der Zählergrad größer oder gleich dem Nennergrad, scheitert der Ansatz ohne vorherige Polynomdivision!',
    },
  ],
};

export const LESSON_C2_TRIG_SUBSTITUTION: Lesson = {
  id: 'c2-05-trig-substitution',
  courseId: 'calc2',
  moduleId: 'c2-m1-integration-tech',
  order: 3,
  title: 'Trigonometrische Substitution',
  subtitle: 'Warum die Fläche des Einheitskreises $\\int_{-1}^{1} \\sqrt{1 - x^2}\\,dx = \\dfrac{\\pi}{2}$ ergibt',
  estimatedMinutes: 7,
  concepts: ['Substitution $x = \\sin(\\theta)$ für $\\sqrt{1 - x^2}$', 'Doppelwinkel-Trick $\\cos^2(\\theta) = \\dfrac{1 + \\cos(2\\theta)}{2}$'],
  keywords: ['trigonometrische Substitution', 'Kreisfläche', 'Wurzelintegral', 'Pythagoras', 'arcsin'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Der Einheitskreis',
      title: 'Wie beweist die Integralrechnung, dass die Kreisfläche exakt $\\pi r^2$ ist?',
      story:
        'Die obere Hälfte des Einheitskreises hat die Gleichung $y = \\sqrt{1 - x^2}$. Jeder weiß, dass ihre Fläche $\\dfrac{\\pi}{2}$ beträgt – aber versuch einmal, $\\int_{-1}^{1} \\sqrt{1 - x^2}\\,dx$ direkt zu integrieren! Die Wurzel blockiert jede normale Regel.',
      question:
        'Wie lassen wir die störende Wurzel $\\sqrt{1 - x^2}$ mit dem trigonometrischen Pythagoras in einem einzigen Zug verschwinden?',
      animation: {
        scene: 'trig-sub-semicircle',
        controls: [{ id: 'x', label: 'Grenze x = sin(θ)', min: -0.95, max: 1.0, step: 0.05, defaultValue: 0.7 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die trigonometrische Substitution $x = \\sin(\\theta)$',
      explanation:
        'Steht $\\sqrt{1 - x^2}$ im Integral, ersetzen wir $x = \\sin(\\theta)$ mit $\\theta \\in \\left[-\\dfrac{\\pi}{2},\\,\\dfrac{\\pi}{2}\\right]$. Dann wird die Wurzel zu $\\sqrt{1 - \\sin^2(\\theta)} = \\cos(\\theta)$ – die Wurzel ist weg!',
      formulaLatex: "x = \\sin(\\theta) \\;\\Longrightarrow\\; dx = \\cos(\\theta)\\,d\\theta \\quad \\text{und} \\quad \\sqrt{1 - x^2} = \\cos(\\theta)",
      prerequisites: ['$\\sin^2(\\theta) + \\cos^2(\\theta) = 1$', 'Substitutionsregel mit Grenzen-Transformation'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Berechnung der Halbkreisfläche $\\int_{-1}^{1} \\sqrt{1 - x^2}\\,dx$',
      goalLatex: "\\int_{-1}^{1} \\sqrt{1 - x^2}\\,dx = \\dfrac{\\pi}{2}",
      intro: 'Wir verfolgen jeden Schritt bis zur Zahl $\\pi$ – komplett ohne Geometrie-Vorwissen über Kreisflächen!',
      steps: [
        {
          id: 's1',
          title: 'Substitution $x = \\sin(\\theta)$ und neue Grenzen bestimmen',
          formulaLatex: "x = -1 \\Rightarrow \\theta = -\\dfrac{\\pi}{2}, \\qquad x = 1 \\Rightarrow \\theta = +\\dfrac{\\pi}{2}, \\qquad dx = \\cos(\\theta)\\,d\\theta",
          ruleTag: 'Substitution',
          whyDetail:
            'Auf dem Intervall $\\left[-\\dfrac{\\pi}{2},\\,\\dfrac{\\pi}{2}\\right]$ ist $\\cos(\\theta) \\ge 0$. Deshalb gilt ohne Betragsstriche exakt $\\sqrt{\\cos^2(\\theta)} = +\\cos(\\theta)$.',
        },
        {
          id: 's2',
          title: 'In das Integral einsetzen',
          formulaLatex: "\\int_{-1}^{1} \\sqrt{1 - x^2}\\,dx = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\underbrace{\\cos(\\theta)}_{\\sqrt{1-x^2}} \\cdot \\underbrace{\\cos(\\theta)\\,d\\theta}_{dx} = \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\cos^2(\\theta)\\,d\\theta",
          ruleTag: 'Wurzel beseitigt',
          whyDetail:
            'Ein $\\cos(\\theta)$ kommt aus der Wurzel, das zweite $\\cos(\\theta)$ kommt aus dem Differential $dx = \\cos(\\theta)\\,d\\theta$. Zusammen ergibt das $\\cos^2(\\theta)$.',
        },
        {
          id: 's3',
          title: 'Doppelwinkel-Identität für $\\cos^2(\\theta)$ anwenden',
          formulaLatex: "\\cos^2(\\theta) = \\dfrac{1 + \\cos(2\\theta)}{2} \\;\\Longrightarrow\\; \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\dfrac{1 + \\cos(2\\theta)}{2}\\,d\\theta",
          ruleTag: 'Doppelwinkel',
          checkpoint: {
            prompt: 'Warum ersetzen wir $\\cos^2(\\theta)$ durch $\\dfrac{1 + \\cos(2\\theta)}{2}$?',
            options: [
              { id: 'a', labelText: 'Weil wir $\\cos(2\\theta)$ sofort integrieren können, eine Potenz $\\cos^2(\\theta)$ aber nicht direkt' },
              { id: 'b', labelText: 'Weil $\\cos(2\\theta)$ immer gleich $0$ ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Exakt! Die Linearisierung verwandelt das Quadrat in eine gewöhnliche Cosinus-Schwingung.',
          },
          whyDetail:
            'Aus $\\cos(2\\theta) = \\cos^2(\\theta) - \\sin^2(\\theta) = 2\\cos^2(\\theta) - 1$ folgt direkt $\\cos^2(\\theta) = \\dfrac{1 + \\cos(2\\theta)}{2}$.',
        },
        {
          id: 's4',
          title: 'Stammfunktion bilden und Grenzen einsetzen',
          formulaLatex: "= \\left[\\dfrac{\\theta}{2} + \\dfrac{\\sin(2\\theta)}{4}\\right]_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} = \\left(\\dfrac{\\pi}{4} + 0\\right) - \\left(-\\dfrac{\\pi}{4} + 0\\right) = \\dfrac{\\pi}{2}",
          ruleTag: 'Hauptsatz (HDI)',
          whyDetail:
            'Weil $\\sin(\\pi) = 0$ und $\\sin(-\\pi) = 0$ ist, verschwindet der Sinus-Term an beiden Grenzen komplett. Übrig bleibt $\\dfrac{\\pi}{4} - \\left(-\\dfrac{\\pi}{4}\\right) = \\dfrac{\\pi}{2}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Die Kreisfläche $\\pi r^2$ analytisch bewiesen!',
      recapProblem: 'Wie groß ist die Fläche des gesamten Einheitskreises?',
      solutionStepsLatex: [
        "A_{\\text{Halbkreis}} = \\int_{-1}^{1} \\sqrt{1 - x^2}\\,dx = \\dfrac{\\pi}{2}",
        "A_{\\text{Kreis}} = 2 \\cdot \\dfrac{\\pi}{2} = \\pi \\quad (\\text{und für Radius } r: \\; \\pi \\cdot r^2)",
      ],
      finalAnswer: 'Die trigonometrische Substitution liefert den exakten analytischen Beweis der Kreisflächenformel!',
      takeaway: 'Merke die 3 Standard-Substitutionen: $\\sqrt{a^2 - x^2} \\to x = a\\sin\\theta$, $\\sqrt{a^2 + x^2} \\to x = a\\tan\\theta$, $\\sqrt{x^2 - a^2} \\to x = \\dfrac{a}{\\cos\\theta}$.',
      animation: {
        scene: 'trig-sub-semicircle',
        controls: [{ id: 'x', label: 'Grenze x = sin(θ)', min: -0.95, max: 1.0, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Passende Substitution wählen',
      prompt: 'Welche Substitution vereinfacht $\\int \\dfrac{1}{1 + x^2}\\,dx$ (wegen $1 + \\tan^2\\theta = \\dfrac{1}{\\cos^2\\theta}$)?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'x = \\tan(\\theta)' },
          { id: 'b', latex: 'x = \\sin(\\theta)' },
          { id: 'c', latex: 'x = e^{\\theta}' },
          { id: 'd', latex: 'x = \\ln(\\theta)' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Mit $x = \\tan(\\theta)$ gilt $dx = \\dfrac{1}{\\cos^2(\\theta)}\\,d\\theta$ und $1 + x^2 = \\dfrac{1}{\\cos^2(\\theta)}$ – beides kürzt sich exakt zu $1$!',
      solutionExplanation:
        'Mit $x = \\tan(\\theta)$ wird das Integral zu $\\int 1\\,d\\theta = \\theta + C = \\arctan(x) + C$!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Trigonometrische Substitution verstanden',
      keyFormulasLatex: [
        { label: 'Typ 1', latex: "\\sqrt{a^2 - x^2} \\;\\longrightarrow\\; x = a\\sin(\\theta)" },
        { label: 'Typ 2', latex: "a^2 + x^2 \\;\\longrightarrow\\; x = a\\tan(\\theta)" },
      ],
      keyTakeaways: [
        'Trigonometrische Substitution nutzt Pythagoras-Identitäten, um Wurzeln algebraisch zu vernichten.',
        'Vergiss niemals das Differential $dx$ – sonst fehlt der entscheidende Faktor $\\cos(\\theta)$!',
      ],
      pitfallWarning:
        'Achte auf das Vorzeichen der Wurzel $\\sqrt{\\cos^2(\\theta)} = |\\cos(\\theta)|$: Nur auf $\\left[-\\dfrac{\\pi}{2},\\,\\dfrac{\\pi}{2}\\right]$ darfst du die Betragsstriche weglassen!',
    },
  ],
};

export const LESSON_C2_IMPROPER_INTEGRALS: Lesson = {
  id: 'c2-06-improper-integrals',
  courseId: 'calc2',
  moduleId: 'c2-m2-improper-geom',
  order: 1,
  title: 'Uneigentliche Integrale',
  subtitle: 'Unendlich lange Flächen mit endlichem Inhalt – das $p$-Kriterium & Gabriels Horn',
  estimatedMinutes: 7,
  concepts: ['Grenzwert-Definition $\\lim_{R \\to \\infty} \\int_1^R f(x)\\,dx$', 'Das $p$-Kriterium ($p > 1$ konvergiert)'],
  keywords: ['uneigentliches Integral', 'Konvergenz', 'Divergenz', 'p-Kriterium', 'Gabriels Horn'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Paradoxon der Unendlichkeit',
      title: 'Wie kann eine unendlich lange Fläche endlich sein – und wann explodiert sie?',
      story:
        'Bewege den Exponent-Regler $p$ bei $\\dfrac{1}{x^p}$ über die magische Schwelle $p = 1$! Für $p = 2$ (also $\\dfrac{1}{x^2}$) ist die unendlich lange Fläche von $1$ bis $\\infty$ exakt gleich $1$. Für $p = 1$ (also $\\dfrac{1}{x}$) wächst sie über alle Grenzen ins Unendliche!',
      question:
        'Woher kommt diese rasiermesserscharfe Grenze bei $p = 1$ – und wie definiert man ein Integral bis $\\infty$ überhaupt mathematisch sauber?',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Exponent p', min: 0.5, max: 3.0, step: 0.05, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Uneigentliche Integrale & das $p$-Kriterium',
      explanation:
        'Man darf $\\infty$ niemals einfach wie eine Zahl in eine Stammfunktion einsetzen! Stattdessen integriert man bis zu einer endlichen Grenze $R$ und bildet anschließend den Grenzwert $R \\to \\infty$.',
      formulaLatex: "\\int_1^{\\infty} f(x)\\,dx := \\lim_{R \\to \\infty} \\int_1^R f(x)\\,dx \\qquad \\text{und} \\qquad \\int_1^{\\infty} \\dfrac{1}{x^p}\\,dx = \\begin{cases} \\dfrac{1}{p - 1} & (p > 1) \\\\[6pt] \\infty & (p \\le 1) \\end{cases}",
      prerequisites: ['Potenzregel der Integration', 'Grenzwerte für $R \\to \\infty$'],
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Exponent p', min: 0.5, max: 3.0, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenloser Beweis des $p$-Kriteriums',
      goalLatex: "\\int_1^{\\infty} \\dfrac{1}{x^p}\\,dx \\text{ konvergiert} \\;\\Longleftrightarrow\\; p > 1",
      intro: 'Wir untersuchen alle Fälle ($p = 1$, $p > 1$ und $p < 1$) sauber über den Limes $R \\to \\infty$.',
      steps: [
        {
          id: 's1',
          title: 'Fall 1: Der Grenzfall $p = 1$',
          formulaLatex: "\\int_1^{\\infty} \\dfrac{1}{x}\\,dx = \\lim_{R \\to \\infty} \\int_1^R \\dfrac{1}{x}\\,dx = \\lim_{R \\to \\infty} \\bigl[\\ln(x)\\bigr]_1^R = \\lim_{R \\to \\infty} \\bigl(\\ln(R) - 0\\bigr) = \\infty",
          ruleTag: 'Divergenz p = 1',
          whyDetail:
            'Obwohl $\\ln(R)$ extrem langsam wächst, wächst der Logarithmus unbeschränkt gegen $+\\infty$. Deshalb divergiert das Integral von $\\dfrac{1}{x}$!',
        },
        {
          id: 's2',
          title: 'Fall 2: Allgemeines $p \\neq 1$ als Potenz $x^{-p}$ integrieren',
          formulaLatex: "\\int_1^R x^{-p}\\,dx = \\left[\\dfrac{x^{1-p}}{1-p}\\right]_1^R = \\dfrac{R^{1-p} - 1}{1 - p}",
          ruleTag: 'Potenzregel',
          whyDetail:
            'Für $p \\neq 1$ ist $1 - p \\neq 0$, also dürfen wir die normale Potenzregel anwenden und $x = R$ minus $x = 1$ einsetzen.',
        },
        {
          id: 's3',
          title: 'Grenzwert $R \\to \\infty$ für $p > 1$ vs. $p < 1$ unterscheiden',
          formulaLatex: "p > 1 \\Rightarrow 1 - p < 0 \\Rightarrow \\lim_{R\\to\\infty} R^{1-p} = 0 \\;\\Longrightarrow\\; \\dfrac{0 - 1}{1 - p} = \\dfrac{1}{p - 1}",
          ruleTag: 'Konvergenz p > 1',
          checkpoint: {
            prompt: 'Was passiert im selben Term $\\dfrac{R^{1-p} - 1}{1-p}$, wenn $p = 0{,}5 < 1$ ist?',
            options: [
              { id: 'a', labelText: 'Dann ist $1 - p = +0{,}5 > 0$, also $R^{0{,}5} = \\sqrt{R} \\to \\infty$ (divergent!)' },
              { id: 'b', labelText: 'Es konvergiert gegen $-2$' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Für $p < 1$ steht $R$ mit positivem Exponenten im Zähler und wächst unbeschränkt gegen $+\\infty$.',
          },
          whyDetail:
            'Ist $p > 1$, so ist der Exponent $1 - p$ negativ: $R^{1-p} = \\dfrac{1}{R^{p-1}} \\to 0$ für $R \\to \\infty$. Übrig bleibt der endliche Wert $\\dfrac{-1}{1-p} = \\dfrac{1}{p-1}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Gabriels Horn: Endliches Volumen, unendliche Oberfläche!',
      recapProblem: 'Was passiert, wenn wir $y = \\dfrac{1}{x}$ für $x \\ge 1$ um die $x$-Achse rotieren?',
      solutionStepsLatex: [
        "V = \\pi \\int_1^{\\infty} \\left(\\dfrac{1}{x}\\right)^2\\,dx = \\pi \\int_1^{\\infty} \\dfrac{1}{x^2}\\,dx = \\pi \\cdot \\dfrac{1}{2 - 1} = \\pi \\quad (\\text{endlich!})",
        "A_{\\text{Querschnitt}} = \\int_1^{\\infty} \\dfrac{1}{x}\\,dx = \\infty \\quad (\\text{und auch Oberfläche } O = \\infty!)",
      ],
      finalAnswer: 'Du kannst Gabriels Horn mit genau $\\pi$ Litern Farbe füllen – aber du könntest seine Oberfläche niemals anstreichen!',
      takeaway: 'Auch Polstellen im Inneren (z. B. $\\int_0^1 \\dfrac{1}{\\sqrt{x}}\\,dx$) sind uneigentliche Integrale – dort löst man sie über $\\lim_{\\varepsilon \\to 0^+} \\int_{\\varepsilon}^1$.',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Exponent p', min: 0.5, max: 3.0, step: 0.05, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Uneigentliches Exponentialintegral',
      prompt: 'Berechne das uneigentliche Integral $\\int_0^{\\infty} e^{-2x}\\,dx$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{1}{2}" },
          { id: 'b', latex: "2" },
          { id: 'c', latex: "1" },
          { id: 'd', latex: "\\infty" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Die Stammfunktion ist $-\\dfrac{1}{2} e^{-2x}$. Bilde $\\lim_{R\\to\\infty} \\left(-\\dfrac{1}{2}e^{-2R} - \\left(-\\dfrac{1}{2}e^0\\right)\\right)$.',
      solutionExplanation:
        'Da $e^{-2R} \\to 0$ für $R \\to \\infty$ geht, bleibt $0 - \\left(-\\dfrac{1}{2}\\right) = \\dfrac{1}{2}$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Uneigentliche Integrale beherrscht',
      keyFormulasLatex: [
        { label: 'Definition', latex: "\\int_a^{\\infty} f(x)\\,dx = \\lim_{R \\to \\infty} \\int_a^R f(x)\\,dx" },
        { label: 'p-Kriterium', latex: "\\int_1^{\\infty} \\dfrac{1}{x^p}\\,dx < \\infty \\iff p > 1" },
      ],
      keyTakeaways: [
        'Jedes uneigentliche Integral ist ein Grenzwert gewöhnlicher bestimmter Integrale.',
        'Auch bei $0$ gibt es ein $p$-Kriterium – genau umgekehrt: $\\int_0^1 \\dfrac{1}{x^p}\\,dx$ konvergiert genau für $p < 1$!',
      ],
      pitfallWarning:
        'Achtung bei Polstellen IM Intervall wie $\\int_{-1}^{1} \\dfrac{1}{x^2}\\,dx$: Einfach $\\left[-\\dfrac{1}{x}\\right]_{-1}^1 = -2$ zu rechnen ist FALSCH! Die Fläche ist positiv und divergiert gegen $+\\infty$!',
    },
  ],
};

export const LESSON_C2_SOLIDS_ARCLENGTH: Lesson = {
  id: 'c2-07-solids-arclength',
  courseId: 'calc2',
  moduleId: 'c2-m2-improper-geom',
  order: 2,
  title: 'Rotationskörper & Bogenlänge',
  subtitle: 'Volumen durch dünne Kreisscheiben und Kurvenlänge durch unendlich kleine Pythagoras-Dreiecke',
  estimatedMinutes: 7,
  concepts: ['Rotationsvolumen $V = \\pi \\int_a^b (f(x))^2\\,dx$', 'Bogenlänge $L = \\int_a^b \\sqrt{1 + (f\'(x))^2}\\,dx$'],
  keywords: ['Rotationskörper', 'Volumen', 'Bogenlänge', 'Pythagoras', 'Scheibenmethode'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · 3D-Geometrie & Design',
      title: 'Welches Volumen hat ein Paraboloid – und wie lang ist eine gekrümmte Kurve?',
      story:
        'Lässt du die Wurzelkurve $y = \\sqrt{x}$ um die $x$-Achse rotieren, entsteht ein 3D-Scheinwerferspiegel. Zieh die orange Kreisscheibe $x_0$ entlang der Achse! Jede Scheibe hat den Radius $r = f(x_0)$ und die Kreisfläche $\\pi \\cdot r^2$.',
      question:
        'Wie summieren wir unendlich dünne Scheiben zu einem exakten 3D-Volumen – und wie messen wir die exakte Länge einer geschwungenen Kurve?',
      animation: {
        scene: 'solid-of-revolution',
        controls: [{ id: 'x0', label: 'Scheibe x₀', min: 0.3, max: 3.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Scheibenmethode (Volumen) & Bogenlängenformel',
      explanation:
        'Ein Rotationskörper zerfällt in dünne Zylinder der Dicke $dx$ und Grundfläche $\\pi (f(x))^2$. Eine Kurve zerfällt in winzige Hypotenusen $ds = \\sqrt{dx^2 + dy^2} = \\sqrt{1 + (f\'(x))^2}\\,dx$.',
      formulaLatex: "V = \\pi \\int_a^b \\bigl(f(x)\\bigr)^2\\,dx \\qquad \\text{und} \\qquad L = \\int_a^b \\sqrt{1 + \\bigl(f'(x)\\bigr)^2}\\,dx",
      prerequisites: ['Kreisfläche $A = \\pi r^2$', 'Satz des Pythagoras $ds^2 = dx^2 + dy^2$'],
      animation: {
        scene: 'solid-of-revolution',
        controls: [{ id: 'x0', label: 'Scheibe x₀', min: 0.3, max: 3.8, step: 0.1, defaultValue: 2.8 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Beide Formeln anschaulich & lückenlos hergeleitet',
      goalLatex: "dV = \\pi \\cdot (f(x))^2\\,dx \\qquad \\text{und} \\qquad ds = \\sqrt{1 + (f'(x))^2}\\,dx",
      intro: 'Hinter beiden Formeln steckt dieselbe Kernidee der Integralrechnung: Zerlegen in winzige elementargeometrische Stücke!',
      steps: [
        {
          id: 's1',
          title: 'Volumen einer einzelnen Scheibe der Dicke $\\Delta x$',
          formulaLatex: "\\Delta V_i = A_{\\text{Kreis}} \\cdot \\Delta x = \\pi \\cdot \\bigl(f(x_i)\\bigr)^2 \\cdot \\Delta x",
          ruleTag: 'Zylinder-Scheibe',
          whyDetail:
            'Eine dünne Scheibe an der Stelle $x_i$ ist näherungsweise ein flacher Kreiszylinder mit Radius $r = f(x_i)$ und Höhe $\\Delta x$. Ihr Volumen ist Grundfläche mal Höhe: $\\pi \\cdot (f(x_i))^2 \\cdot \\Delta x$.',
        },
        {
          id: 's2',
          title: 'Alle Scheiben summieren ($\\Delta x \\to 0$)',
          formulaLatex: "V = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} \\pi \\cdot \\bigl(f(x_i)\\bigr)^2 \\cdot \\Delta x = \\pi \\int_a^b \\bigl(f(x)\\bigr)^2\\,dx",
          ruleTag: 'Riemann-Summe',
          whyDetail:
            'Wir ziehen die Konstante $\\pi$ vor das Integral. Fertig ist die Volumenformel für JEDEN Rotationskörper um die $x$-Achse!',
        },
        {
          id: 's3',
          title: 'Bogenlänge: Kurve durch winzige Sehnen $\\Delta s_i$ annähern',
          formulaLatex: "\\Delta s_i = \\sqrt{(\\Delta x)^2 + (\\Delta y_i)^2} = \\sqrt{1 + \\left(\\dfrac{\\Delta y_i}{\\Delta x}\\right)^2} \\cdot \\Delta x",
          ruleTag: 'Pythagoras',
          checkpoint: {
            prompt: 'Welcher Satz ersetzt $\\dfrac{\\Delta y_i}{\\Delta x}$ exakt durch eine Ableitung $f\'(c_i)$?',
            options: [
              { id: 'a', labelText: 'Der Mittelwertsatz der Differentialrechnung!' },
              { id: 'b', labelText: 'Die Produktregel' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Nach dem MWS existiert ein $c_i$ im Teilintervall mit $\\dfrac{\\Delta y_i}{\\Delta x} = f\'(c_i)$.',
          },
          whyDetail:
            'Wir klammern $(\\Delta x)^2$ unter der Wurzel aus und ziehen $\\sqrt{(\\Delta x)^2} = \\Delta x$ (für $\\Delta x > 0$) vor die Wurzel. Im Grenzwert wird $\\dfrac{\\Delta y_i}{\\Delta x}$ zu $f\'(x)$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Volumen des Paraboloids $y = \\sqrt{x}$ auf $[0, 4]$',
      recapProblem: 'Welches Volumen hat der Rotationskörper von $f(x) = \\sqrt{x}$ auf $[0, 4]$?',
      solutionStepsLatex: [
        "V = \\pi \\int_0^4 \\bigl(\\sqrt{x}\\bigr)^2\\,dx = \\pi \\int_0^4 x\\,dx",
        "= \\pi \\cdot \\left[\\dfrac{x^2}{2}\\right]_0^4 = \\pi \\cdot \\dfrac{16}{2} = 8\\pi \\approx 25{,}13",
      ],
      finalAnswer: 'Das Volumen des Paraboloids ist exakt $8\\pi$ – genau halb so groß wie der umschließende Zylinder ($\\pi \\cdot 2^2 \\cdot 4 = 16\\pi$)!',
      takeaway: 'Mit derselben Scheibenmethode auf $f(x) = \\sqrt{R^2 - x^2}$ beweist man in 2 Zeilen die Kugelvolumenformel $V = \\dfrac{4}{3}\\pi R^3$!',
      animation: {
        scene: 'solid-of-revolution',
        controls: [{ id: 'x0', label: 'Scheibe x₀', min: 0.3, max: 3.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Kegelvolumen herleiten',
      prompt: 'Rotiere die Gerade $f(x) = x$ auf $[0, 3]$ um die $x$-Achse (Kegel mit $r = 3, h = 3$). Welches Volumen ergibt sich?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '9\\pi' },
          { id: 'b', latex: '27\\pi' },
          { id: 'c', latex: '\\dfrac{9}{2}\\pi' },
          { id: 'd', latex: '3\\pi' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Berechne $V = \\pi \\int_0^3 x^2\\,dx = \\pi \\cdot \\left[\\dfrac{x^3}{3}\\right]_0^3$.',
      solutionExplanation:
        '$V = \\pi \\cdot \\dfrac{3^3}{3} = 9\\pi$. Das stimmt exakt mit der Schulformel $\\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3}\\pi \\cdot 9 \\cdot 3 = 9\\pi$ überein!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: '3D-Volumen & Bogenlänge sitzen',
      keyFormulasLatex: [
        { label: 'Rotationsvolumen', latex: "V = \\pi \\int_a^b \\bigl(f(x)\\bigr)^2\\,dx" },
        { label: 'Bogenlänge', latex: "L = \\int_a^b \\sqrt{1 + \\bigl(f'(x)\\bigr)^2}\\,dx" },
      ],
      keyTakeaways: [
        'Jedes Integral-Geometrieproblem entsteht durch Summieren eines infinitesimalen Elements ($dV$ oder $ds$).',
        'Bei einem Hohlkörper zwischen zwei Kurven zieht man die innere Scheibe ab: $\\pi\\int_a^b \\bigl(f(x)^2 - g(x)^2\\bigr)\\,dx$.',
      ],
      pitfallWarning:
        'Achtung bei Hohlkörpern: Es gilt $f(x)^2 - g(x)^2$, NICHT $(f(x) - g(x))^2$!',
    },
  ],
};

export const LESSON_C2_NUMERICAL_INTEGRATION: Lesson = {
  id: 'c2-08-numerical-integration',
  courseId: 'calc2',
  moduleId: 'c2-m2-improper-geom',
  order: 3,
  title: 'Numerische Integration',
  subtitle: 'Wenn keine Stammfunktion existiert: Trapez- & Simpson-Regel für Computer und Physik',
  estimatedMinutes: 6,
  concepts: ['Trapezregel (lineare Stücke)', 'Simpson-Regel (Parabelbögen, Fehler $\\mathcal{O}(h^4)$)'],
  keywords: ['numerische Integration', 'Trapezregel', 'Simpson-Regel', 'Approximation', 'Informatik'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Informatik & Numerik',
      title: 'Wie berechnet ein Computer $\\int_0^1 e^{-x^2}\\,dx$ ohne Stammfunktion?',
      story:
        'Für viele extrem wichtige Funktionen wie die Gauß-Glocke $e^{-x^2}$ oder $\\dfrac{\\sin(x)}{x}$ existiert bewiesenermaßen KEINE elementare Stammfunktion! Wie liefern Python, Taschenrechner und Physik-Simulationen trotzdem 12 exakte Nachkommastellen?',
      question:
        'Warum sind Trapeze und vor allem Parabelbögen (Simpson-Regel) tausendmal genauer als einfache Rechtecke?',
      animation: {
        scene: 'gaussian-bell-integral',
        params: { mode: 'trapezoid' },
        controls: [{ id: 'n', label: 'Trapeze n', min: 2, max: 20, step: 1, defaultValue: 4 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Trapezregel & Simpson-Regel',
      explanation:
        'Die Trapezregel verbindet benachbarte Kurvenpunkte durch schräge Geraden statt waagerechter Rechtecke. Die Simpson-Regel legt sogar durch je $3$ Punkte eine exakte Parabel – mit dem Gewichtsmuster $1, 4, 2, 4, \\dots, 4, 1$!',
      formulaLatex: "T_n = \\dfrac{h}{2}\\bigl(f_0 + 2f_1 + \\dots + 2f_{n-1} + f_n\\bigr) \\qquad S_n = \\dfrac{h}{3}\\bigl(f_0 + 4f_1 + 2f_2 + \\dots + 4f_{n-1} + f_n\\bigr)",
      prerequisites: ['Schrittweite $h = \\dfrac{b - a}{n}$', 'Für Simpson-Regel muss $n$ gerade sein!'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung der Simpson-Formel $\\dfrac{b-a}{6}\\bigl(f(a) + 4f(m) + f(b)\\bigr)$',
      goalLatex: "\\int_{-h}^{h} P_2(x)\\,dx = \\dfrac{h}{3} \\cdot \\bigl(f(-h) + 4 \\cdot f(0) + f(h)\\bigr)",
      intro: 'Wir legen eine Parabel $P_2(x) = A x^2 + B x + C$ durch die drei Punkte $(-h, y_0)$, $(0, y_1)$, $(h, y_2)$ und integrieren sie exakt!',
      steps: [
        {
          id: 's1',
          title: 'Parabel $P_2(x) = Ax^2 + Bx + C$ von $-h$ bis $h$ integrieren',
          formulaLatex: "\\int_{-h}^{h} (Ax^2 + Bx + C)\\,dx = \\left[\\dfrac{A}{3}x^3 + \\dfrac{B}{2}x^2 + Cx\\right]_{-h}^{h} = \\dfrac{2A}{3}h^3 + 2Ch = \\dfrac{h}{3}\\bigl(2Ah^2 + 6C\\bigr)",
          ruleTag: 'Exakte Integration',
          whyDetail:
            'Weil $Bx$ ungerade ist, hebt sich $\\dfrac{B}{2}h^2 - \\dfrac{B}{2}(-h)^2 = 0$ exakt weg. Wir klammern $\\dfrac{h}{3}$ aus, damit wir gleich die Funktionswerte einsetzen können.',
        },
        {
          id: 's2',
          title: 'Stützwerte $y_0 = P_2(-h)$, $y_1 = P_2(0)$, $y_2 = P_2(h)$ kombinieren',
          formulaLatex: "y_0 + 4y_1 + y_2 = (Ah^2 - Bh + C) + 4C + (Ah^2 + Bh + C) = 2Ah^2 + 6C",
          ruleTag: 'Algebra-Wunder',
          checkpoint: {
            prompt: 'Vergleiche den Ausdruck $2Ah^2 + 6C$ aus Schritt 1 und Schritt 2 – was fällt auf?',
            options: [
              { id: 'a', labelText: 'Sie sind zu 100 % identisch! Wir müssen $A, B, C$ also gar nicht erst ausrechnen!' },
              { id: 'b', labelText: 'Es fehlt noch ein Faktor $B$' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Deshalb gilt $\\int_{-h}^h P_2(x)\\,dx = \\dfrac{h}{3}(y_0 + 4y_1 + y_2)$ direkt aus den drei Funktionswerten!',
          },
          whyDetail:
            'Die Terme $-Bh$ und $+Bh$ heben sich auf, und $C + 4C + C = 6C$. Da dieser Ausdruck exakt dem Term in der Klammer von Schritt 1 entspricht, ist die Simpson-Formel bewiesen!',
        },
        {
          id: 's3',
          title: 'Sogar kubische Polynome ($x^3$) werden exakt integriert!',
          formulaLatex: "\\text{Fehler Trapez: } \\mathcal{O}(h^2) \\qquad \\text{vs.} \\qquad \\text{Fehler Simpson: } \\mathcal{O}(h^4)",
          ruleTag: 'Fehlerordnung',
          whyDetail:
            'Weil $x^3$ auf $[-h, h]$ ungerade ist, liefert die Simpson-Regel sogar für Grad $3$ den Fehler $0$! Halbiert man die Schrittweite $h$, sinkt der Fehler bei Simpson um den Faktor $2^4 = 16$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: '$\\int_0^1 e^{-x^2}\\,dx$ mit nur 3 Punkten auf 3 Stellen genau!',
      recapProblem: 'Schätze $\\int_0^1 e^{-x^2}\\,dx$ mit der einfachen Simpson-Regel ($n = 2$, also $h = 0{,}5$).',
      solutionStepsLatex: [
        "S_2 = \\dfrac{0{,}5}{3} \\cdot \\left(e^0 + 4 \\cdot e^{-0{,}25} + e^{-1}\\right)",
        "\\approx \\dfrac{1}{6} \\cdot (1 + 4 \\cdot 0{,}7788 + 0{,}3679) \\approx 0{,}7472 \\quad (\\text{Exakt: } 0{,}7468)",
      ],
      finalAnswer: 'Mit nur 3 Funktionsauswertungen liegt Simpson bereits auf $0{,}0004$ am exakten Wert – Rechtecke bräuchten dafür über $1000$ Schritte!',
      takeaway: 'Die Simpson-Regel ist einer der elegantesten Algorithmen der Numerik: kaum mehr Rechenaufwand als Trapeze, aber Fehlerordnung $h^4$.',
      animation: {
        scene: 'gaussian-bell-integral',
        params: { mode: 'trapezoid' },
        controls: [{ id: 'n', label: 'Trapeze n', min: 2, max: 20, step: 1, defaultValue: 10 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'edge-case',
      title: 'Fehlerverhalten bei Schrittweiten-Halbierung',
      prompt: 'Du halbierst die Schrittweite $h \\to \\dfrac{h}{2}$ bei der Simpson-Regel (Fehler $\\propto h^4$). Um welchen Faktor wird der Fehler ungefähr kleiner?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Um den Faktor 16' },
          { id: 'b', text: 'Um den Faktor 4' },
          { id: 'c', text: 'Um den Faktor 2' },
          { id: 'd', text: 'Um den Faktor 8' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $\\dfrac{h}{2}$ in $h^4$ ein: $\\left(\\dfrac{h}{2}\\right)^4 = \\dfrac{h^4}{16}$.',
      solutionExplanation:
        'Bei Fehlerordnung $\\mathcal{O}(h^4)$ reduziert jede Halbierung der Schrittweite den Fehler um den Faktor $2^4 = 16$!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Numerische Integration gemeistert',
      keyFormulasLatex: [
        { label: 'Trapezregel', latex: "T_n = \\dfrac{h}{2}\\bigl(f_0 + 2f_1 + \\dots + 2f_{n-1} + f_n\\bigr)" },
        { label: 'Simpson-Regel', latex: "S_n = \\dfrac{h}{3}\\bigl(f_0 + 4f_1 + 2f_2 + \\dots + 4f_{n-1} + f_n\\bigr)" },
      ],
      keyTakeaways: [
        'Trapezregel: linear, Fehler $\\mathcal{O}(h^2)$. Simpson-Regel: quadratisch/kubisch exakt, Fehler $\\mathcal{O}(h^4)$.',
        'Bei zusammengesetzter Simpson-Regel wechseln sich im Inneren die Gewichte $4, 2, 4, 2, \\dots, 4$ ab.',
      ],
      pitfallWarning:
        'Die Simpson-Regel benötigt zwingend eine GERADE Anzahl $n$ an Teilintervallen (also eine ungerade Anzahl an Stützpunkten)!',
    },
  ],
};

export const CALC2_INTEGRALS_LESSONS: Lesson[] = [
  LESSON_C2_INTEGRATION_BY_PARTS,
  LESSON_C2_PARTIAL_FRACTIONS,
  LESSON_C2_TRIG_SUBSTITUTION,
  LESSON_C2_IMPROPER_INTEGRALS,
  LESSON_C2_SOLIDS_ARCLENGTH,
  LESSON_C2_NUMERICAL_INTEGRATION,
];
