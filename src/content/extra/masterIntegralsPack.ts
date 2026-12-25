import type { Lesson } from '@/types/lesson';

/**
 * Extra – Meister-Integrale (2 vollständige Lektionen):
 * 1. Der Feynman-Trick (Ableiten unter dem Integralzeichen)
 * 2. Das Gauß-Integral ∫ e^(-x²) dx = √π
 */

export const LESSON_EX_FEYNMAN_TRICK: Lesson = {
  id: 'ex-02-feynman-trick',
  courseId: 'tech3',
  moduleId: 'tech-m5-param-limits',
  order: 1,
  title: 'Der Feynman-Trick',
  subtitle: 'Ableiten unter dem Integralzeichen – wie Richard Feynman „unlösbare“ Integrale knackte',
  estimatedMinutes: 7,
  concepts: ['Parameter-Integral $I(\\alpha)$', 'Leibniz-Regel $\\dfrac{d}{d\\alpha}\\int f(x,\\alpha)\\,dx = \\int \\dfrac{\\partial f}{\\partial \\alpha}\\,dx$'],
  keywords: ['Feynman-Trick', 'Leibniz-Regel', 'Parameterintegral', 'Wettbewerbsmathematik', 'Integral'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Physik-Nobelpreisträger-Trick',
      title: 'Wie berechnet man $\\int_0^1 \\dfrac{x^2 - 1}{\\ln(x)}\\,dx$, obwohl es keine Stammfunktion gibt?',
      story:
        'Nobelpreisträger Richard Feynman erzählte in seiner Biografie, wie er Kommilitonen verblüffte: Wann immer alle Standardtechniken (Substitution, partiell, Partialbrüche) versagten, schmuggelte er einen freien Parameter $\\alpha$ ins Integral und leitete nach $\\alpha$ ab!',
      question:
        'Wie verschwindet der lästige Nenner $\\ln(x)$ in $\\int_0^1 \\dfrac{x^{\\alpha} - 1}{\\ln(x)}\\,dx$ durch einen einzigen genialen Ableitungsschritt?',
      animation: {
        scene: 'ftc-area-derivative',
        controls: [{ id: 'x', label: 'Parameter / Grenze', min: 0.3, max: 2.2, step: 0.05, defaultValue: 1.4 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Leibniz-Regel (Ableiten unter dem Integralzeichen)',
      explanation:
        'Hängt ein bestimmtes Integral mit festen Grenzen $[a, b]$ von einem Parameter $\\alpha$ ab, darf man (bei stetiger partieller Ableitung) die Ableitung nach $\\alpha$ direkt in das Integral hineinziehen!',
      formulaLatex: "I(\\alpha) = \\int_a^b f(x, \\alpha)\\,dx \\quad\\Longrightarrow\\quad I'(\\alpha) = \\int_a^b \\dfrac{\\partial}{\\partial \\alpha} f(x, \\alpha)\\,dx",
      prerequisites: ['Ableitung $\\dfrac{\\partial}{\\partial \\alpha}(x^{\\alpha}) = x^{\\alpha} \\cdot \\ln(x)$ (hier ist $x$ die feste Basis!)'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Feynmans Meisterstück Schritt für Schritt',
      goalLatex: "\\int_0^1 \\dfrac{x^2 - 1}{\\ln(x)}\\,dx = \\ln(3)",
      intro: 'Wir ersetzen die $2$ im Exponenten durch den variablen Parameter $\\alpha \\ge 0$ und beobachten das Wunder!',
      steps: [
        {
          id: 's1',
          title: 'Parameter-Integral $I(\\alpha)$ definieren und Startwert $I(0)$ ablesen',
          formulaLatex: "I(\\alpha) := \\int_0^1 \\dfrac{x^{\\alpha} - 1}{\\ln(x)}\\,dx \\qquad \\Longrightarrow \\qquad I(0) = \\int_0^1 \\dfrac{1 - 1}{\\ln(x)}\\,dx = 0",
          ruleTag: 'Parameter einführen',
          whyDetail:
            'Unser gesuchtes Integral ist schlicht $I(2)$. Für $\\alpha = 0$ ist $x^0 - 1 = 0$, also kennen wir sofort den exakten Startwert $I(0) = 0$!',
        },
        {
          id: 's2',
          title: 'Nach $\\alpha$ unter dem Integralzeichen ableiten',
          formulaLatex: "I'(\\alpha) = \\int_0^1 \\dfrac{\\partial}{\\partial \\alpha}\\left(\\dfrac{x^{\\alpha} - 1}{\\ln(x)}\\right) dx = \\int_0^1 \\dfrac{x^{\\alpha} \\cdot \\ln(x)}{\\ln(x)}\\,dx = \\int_0^1 x^{\\alpha}\\,dx",
          ruleTag: 'Feynman-Trick!',
          checkpoint: {
            prompt: 'Warum ist $\\dfrac{\\partial}{\\partial \\alpha}(x^{\\alpha}) = x^{\\alpha} \\cdot \\ln(x)$ und NICHT $\\alpha \\cdot x^{\\alpha - 1}$?',
            options: [
              { id: 'a', labelText: 'Weil wir nach dem EXPONENTEN $\\alpha$ ableiten (Exponentialfunktion $a^{\\alpha}$ mit fester Basis $a = x$)' },
              { id: 'b', labelText: 'Weil die Potenzregel im Integral nicht gilt' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Da $x$ beim Ableiten nach $\\alpha$ fest ist, gilt $(x^{\\alpha})\' = \\ln(x) \\cdot x^{\\alpha}$ – und das $\\ln(x)$ kürzt sich mit dem Nenner weg!',
          },
          whyDetail:
            'Das ist der magische Moment: Das störende $\\ln(x)$ im Nenner kürzt sich vollständig gegen den Faktor $\\ln(x)$ aus der Ableitung von $x^{\\alpha}$ weg!',
        },
        {
          id: 's3',
          title: 'Das triviale Integral $I\'(\\alpha)$ ausrechnen',
          formulaLatex: "I'(\\alpha) = \\int_0^1 x^{\\alpha}\\,dx = \\left[\\dfrac{x^{\\alpha + 1}}{\\alpha + 1}\\right]_0^1 = \\dfrac{1}{\\alpha + 1}",
          ruleTag: 'Potenzregel',
          whyDetail:
            'Einsetzen von $x = 1$ liefert $\\dfrac{1}{\\alpha+1}$, Einsetzen von $x = 0$ liefert $0$ (für $\\alpha > -1$). Plötzlich kennen wir die exakte Ableitung $I\'(\\alpha)$!',
        },
        {
          id: 's4',
          title: 'Wieder nach $\\alpha$ integrieren und $I(0) = 0$ einsetzen',
          formulaLatex: "I(\\alpha) = \\int \\dfrac{1}{\\alpha + 1}\\,d\\alpha = \\ln(\\alpha + 1) + C \\quad\\xrightarrow{I(0)=0}\\quad C = 0 \\;\\Longrightarrow\\; I(\\alpha) = \\ln(\\alpha + 1)",
          ruleTag: 'Zurückintegrieren',
          whyDetail:
            'Aus $I(0) = \\ln(1) + C = 0 + C = 0$ folgt $C = 0$. Damit haben wir sogar unendlich viele Integrale gleichzeitig gelöst: $\\int_0^1 \\dfrac{x^{\\alpha}-1}{\\ln x}\\,dx = \\ln(\\alpha + 1)$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Unendlich viele Integrale mit einem Schlag gelöst!',
      recapProblem: 'Welchen exakten Wert hat $\\int_0^1 \\dfrac{x^2 - 1}{\\ln(x)}\\,dx$?',
      solutionStepsLatex: [
        "I(\\alpha) = \\ln(\\alpha + 1)",
        "I(2) = \\ln(2 + 1) = \\ln(3) \\approx 1{,}0986",
      ],
      finalAnswer: 'Das scheinbar unlösbare Integral hat den verblüffend schlichten Wert $\\ln(3)$!',
      takeaway: 'Der Feynman-Trick besteht aus 4 Schritten: (1) Parameter $\\alpha$ einführen, (2) nach $\\alpha$ ableiten, (3) einfach integrieren, (4) zurückintegrieren + Startwert $I(\\alpha_0)$ bestimmen.',
      animation: {
        scene: 'ftc-area-derivative',
        controls: [{ id: 'x', label: 'Parameter α', min: 0.3, max: 2.2, step: 0.05, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Ergebnis des Feynman-Tricks anwenden',
      prompt: 'Mit unserer gerade bewiesenen Formel $I(\\alpha) = \\int_0^1 \\dfrac{x^{\\alpha} - 1}{\\ln(x)}\\,dx = \\ln(\\alpha + 1)$: Was ist $\\int_0^1 \\dfrac{x^9 - 1}{\\ln(x)}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\ln(10)' },
          { id: 'b', latex: '\\ln(9)' },
          { id: 'c', latex: '\\dfrac{1}{10}' },
          { id: 'd', latex: '9' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze einfach $\\alpha = 9$ in $I(\\alpha) = \\ln(\\alpha + 1)$ ein!',
      solutionExplanation:
        'Für $\\alpha = 9$ ergibt sich sofort $I(9) = \\ln(9 + 1) = \\ln(10) \\approx 2{,}3026$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Feynman-Trick gemeistert',
      keyFormulasLatex: [
        { label: 'Leibniz-Regel', latex: "\\dfrac{d}{d\\alpha}\\int_a^b f(x, \\alpha)\\,dx = \\int_a^b \\dfrac{\\partial f}{\\partial \\alpha}(x, \\alpha)\\,dx" },
      ],
      keyTakeaways: [
        'Wenn ein störender Faktor im Nenner steht (wie $\\ln x$ oder $x$), suche eine Ableitung nach einem Parameter, die diesen Faktor im Zähler erzeugt!',
        'Vergiss im letzten Schritt niemals die Integrationskonstante $C$ über einen leichten Wert $I(\\alpha_0)$ zu bestimmen.',
      ],
      pitfallWarning:
        'Bei uneigentlichen Integralen muss die Konvergenz gleichmäßig sein, bevor man Ableitung und Integral vertauschen darf!',
    },
  ],
};

export const LESSON_EX_GAUSSIAN_INTEGRAL: Lesson = {
  id: 'ex-03-gaussian-integral',
  courseId: 'tech2',
  moduleId: 'tech-m4-nested-multi',
  order: 2,
  title: 'Das Gauß-Integral $\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx$',
  subtitle: 'Der genialste Umweg der Mathematik: Warum ein 1D-Integral über die 2D-Ebene exakt $\\sqrt{\\pi}$ ergibt',
  estimatedMinutes: 7,
  concepts: ['Quadrierungs-Trick $I^2 = \\iint e^{-(x^2+y^2)}\\,dx\\,dy$', 'Lösung per Polarkoordinaten $I = \\sqrt{\\pi}$'],
  keywords: ['Gauß-Integral', 'Normalverteilung', 'Polarkoordinaten', 'Doppelintegral', 'Pi'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Statistik & Quantenphysik',
      title: 'Wie taucht ausgerechnet $\\sqrt{\\pi}$ in der Fläche unter $e^{-x^2}$ auf?',
      story:
        'Die Gaußsche Glockenkurve $f(x) = e^{-x^2}$ ist das Herz der gesamten Wahrscheinlichkeitstheorie und Physik. Es ist mathematisch bewiesen, dass $e^{-x^2}$ KEINE elementare Stammfunktion besitzt! Trotzdem ist die Gesamtfläche von $-\\infty$ bis $+\\infty$ exakt $\\sqrt{\\pi}$.',
      question:
        'Wo versteckt sich ein Kreis in der Funktion $e^{-x^2}$ – und wie lösen wir ein unlösbares 1D-Integral, indem wir es in ein 2D-Integral verwandeln?',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze ±R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Der 2D-Quadrierungs-Trick von Poisson',
      explanation:
        'Statt das 1D-Integral $I$ direkt anzugreifen, berechnen wir sein Quadrat $I^2$ als Produkt zweier identischer Integrale (eins in $x$, eins in $y$). Zusammen bilden sie eine rotationssymmetrische 2D-Glocke $e^{-(x^2+y^2)}$!',
      formulaLatex: "I = \\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx \\quad\\Longrightarrow\\quad I^2 = \\int_{-\\infty}^{\\infty} \\int_{-\\infty}^{\\infty} e^{-(x^2 + y^2)}\\,dx\\,dy = \\pi",
      prerequisites: ['Satz von Fubini', 'Polarkoordinaten $dx\\,dy = r\\,dr\\,d\\theta$'],
      animation: {
        scene: 'polar-jacobian-patch',
        controls: [{ id: 'r', label: 'Radius r', min: 0.4, max: 2.2, step: 0.05, defaultValue: 1.7 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Der wohl berühmteste Beweis der Analysis – lückenlos!',
      goalLatex: "\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}",
      intro: 'Jede einzelne Zeile dieses 5-Schritte-Beweises ist ein kleines Kunstwerk.',
      steps: [
        {
          id: 's1',
          title: 'Das gesuchte Integral $I$ zweimal aufschreiben (mit $x$ und $y$)',
          formulaLatex: "I^2 = \\left(\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx\\right) \\cdot \\left(\\int_{-\\infty}^{\\infty} e^{-y^2}\\,dy\\right)",
          ruleTag: 'Umbenennen',
          whyDetail:
            'Der Name der Integrationsvariable ($x$ oder $y$) ändert den Wert eines bestimmten Integrals nicht. Deshalb ist $\\int e^{-y^2}\\,dy$ exakt gleich $I$.',
        },
        {
          id: 's2',
          title: 'Nach Fubini zu einem 2D-Integral über ganz $\\mathbb{R}^2$ vereinen',
          formulaLatex: "I^2 = \\int_{-\\infty}^{\\infty} \\int_{-\\infty}^{\\infty} e^{-x^2} \\cdot e^{-y^2}\\,dx\\,dy = \\iint_{\\mathbb{R}^2} e^{-(x^2 + y^2)}\\,dx\\,dy",
          ruleTag: 'Potenzgesetz + Fubini',
          whyDetail:
            'Mit $e^a \\cdot e^b = e^{a+b}$ erscheint im Exponenten plötzlich $x^2 + y^2$ – das Quadrat des Abstands vom Ursprung! Die Funktion ist kreissymmetrisch!',
        },
        {
          id: 's3',
          title: 'In Polarkoordinaten wechseln ($x^2 + y^2 = r^2$, $dx\\,dy = r\\,dr\\,d\\theta$)',
          formulaLatex: "I^2 = \\int_0^{2\\pi} \\int_0^{\\infty} e^{-r^2} \\cdot r\\,dr\\,d\\theta",
          ruleTag: 'Polarkoordinaten',
          checkpoint: {
            prompt: 'Warum ist das 2D-Integral plötzlich lösbar, obwohl das 1D-Integral $e^{-x^2}$ es nicht war?',
            options: [
              { id: 'a', labelText: 'Weil die Jacobi-Determinante uns den fehlenden Faktor $r$ schenkt, sodass $u = r^2$ sofort substituiert!' },
              { id: 'b', labelText: 'Weil $e^{-r^2}$ eine andere Funktion als $e^{-x^2}$ ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Ohne den Jacobi-Faktor $r$ stünden wir wieder fest – mit $r$ ist $e^{-r^2} \\cdot r$ eine triviale Substitution!',
          },
          whyDetail:
            'Die gesamte Ebene $\\mathbb{R}^2$ wird genau einmal überstrichen, wenn $\\theta$ von $0$ bis $2\\pi$ und $r$ von $0$ bis $\\infty$ läuft.',
        },
        {
          id: 's4',
          title: 'Inneres Integral mit $u = r^2$ ($du = 2r\\,dr$) lösen',
          formulaLatex: "\\int_0^{\\infty} r \\cdot e^{-r^2}\\,dr = \\lim_{R \\to \\infty} \\left[-\\dfrac{1}{2}e^{-r^2}\\right]_0^R = 0 - \\left(-\\dfrac{1}{2}\\right) = \\dfrac{1}{2}",
          ruleTag: 'Substitution + Lim',
          whyDetail:
            'Für $R \\to \\infty$ geht $e^{-R^2} \\to 0$, und für $r = 0$ ist $e^0 = 1$. Das innere Integral liefert exakt $\\dfrac{1}{2}$.',
        },
        {
          id: 's5',
          title: 'Äußeres Winkelintegral ausführen und Wurzel ziehen',
          formulaLatex: "I^2 = \\int_0^{2\\pi} \\dfrac{1}{2}\\,d\\theta = 2\\pi \\cdot \\dfrac{1}{2} = \\pi \\quad\\Longrightarrow\\quad I = \\sqrt{\\pi}",
          ruleTag: 'Wurzel ziehen',
          whyDetail:
            'Da $e^{-x^2} > 0$ überall positiv ist, muss $I > 0$ sein. Aus $I^2 = \\pi$ folgt also eindeutig $I = +\\sqrt{\\pi}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Der Ursprung von $\\dfrac{1}{\\sqrt{2\\pi}}$ in der Normalverteilung!',
      recapProblem: 'Wie normiert man die Gaußsche Glockenkurve auf Gesamtfläche $1$?',
      solutionStepsLatex: [
        "\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}",
        "\\text{Mit } x = \\dfrac{t}{\\sqrt{2}}: \\quad \\int_{-\\infty}^{\\infty} \\dfrac{1}{\\sqrt{2\\pi}} \\cdot e^{-\\frac{t^2}{2}}\\,dt = 1",
      ],
      finalAnswer: 'Genau wegen dieses 2D-Polarkoordinaten-Beweises steht in jeder Statistik-Formel der Welt der Faktor $\\dfrac{1}{\\sqrt{2\\pi}}$!',
      takeaway: 'Manchmal wird ein 1D-Problem erst dann einfach, wenn man mutig eine Dimension höher geht!',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze ±R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.6 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Symmetrie der Gauß-Glocke nutzen',
      prompt: 'Welchen exakten Wert hat das halbe Gauß-Integral $\\int_0^{\\infty} e^{-x^2}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{\\sqrt{\\pi}}{2}" },
          { id: 'b', latex: "\\sqrt{\\dfrac{\\pi}{2}}" },
          { id: 'c', latex: "\\dfrac{\\pi}{2}" },
          { id: 'd', latex: "\\sqrt{\\pi}" },
        ],
        correctOptionId: 'a',
      },
      hint: '$e^{-x^2}$ ist achsensymmetrisch zur $y$-Achse ($f(-x) = f(x)$), also ist die Fläche für $x \\ge 0$ genau die Hälfte von $\\sqrt{\\pi}$!',
      solutionExplanation:
        'Wegen Achsensymmetrie gilt $\\int_0^{\\infty} e^{-x^2}\\,dx = \\dfrac{1}{2} \\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\dfrac{\\sqrt{\\pi}}{2}$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Das Gauß-Integral gemeistert',
      keyFormulasLatex: [
        { label: 'Gauß-Integral', latex: "\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}" },
        { label: 'Mit Skalierung a > 0', latex: "\\int_{-\\infty}^{\\infty} e^{-a \\cdot x^2}\\,dx = \\sqrt{\\dfrac{\\pi}{a}}" },
      ],
      keyTakeaways: [
        'Obwohl $e^{-x^2}$ keine elementare Stammfunktion hat, ist das bestimmte Integral über $(-\\infty, \\infty)$ exakt $\\sqrt{\\pi}$.',
        'Der Beweis verbindet Fubini, Polarkoordinaten und die Jacobi-Determinante in perfekter Harmonie.',
      ],
      pitfallWarning:
        'Achtung: $\\dfrac{\\sqrt{\\pi}}{2}$ ist NICHT gleich $\\sqrt{\\dfrac{\\pi}{2}}$ – die $2$ steht außerhalb der Wurzel!',
    },
  ],
};

export const EXTRA_MASTER_INTEGRALS_LESSONS: Lesson[] = [
  LESSON_EX_FEYNMAN_TRICK,
  LESSON_EX_GAUSSIAN_INTEGRAL,
];
