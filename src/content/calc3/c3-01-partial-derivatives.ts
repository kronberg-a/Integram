import type { Lesson } from '@/types/lesson';

export const LESSON_C3_PARTIAL_DERIVATIVES: Lesson = {
  id: 'c3-01-partial-derivatives',
  courseId: 'calc3',
  moduleId: 'c3-m1-multivariable',
  order: 1,
  title: 'Partielle Ableitungen & 3D-Schnitte',
  subtitle: 'Wie man Steigungen auf einer 3D-Fläche f(x, y) misst',
  estimatedMinutes: 6,
  concepts: ['Partielle Ableitung ∂f/∂x', 'Gradient ∇f (Richtung steilsten Anstiegs)'],
  keywords: ['Partielle Ableitung', '3D', 'Gradient', 'Höhenlinien', 'Mehrdimensional', 'Calc 3'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Calculus 3',
      title: 'Wie steil ist ein 3D-Berg nach Osten?',
      story:
        'Eine Landschaft wird durch z = f(x, y) = x² + y² beschrieben. Auf einer 3D-Fläche gibt es an jedem Punkt unendlich viele Richtungen – also keine einzelne Tangente mehr!',
      question:
        'Wie messen wir gezielt die Steigung in x-Richtung (Osten), wenn wir auf der Höhe y = y₀ bleiben?',
      animation: {
        scene: 'partial-derivative-3d',
        controls: [
          { id: 'y0', label: 'Schnitt y₀', min: -1.2, max: 1.2, step: 0.1, defaultValue: 0.6 },
          { id: 'angle', label: '3D-Drehung', min: 0.1, max: 2.2, step: 0.05, defaultValue: 0.65 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die partielle Ableitung ∂f/∂x',
      explanation:
        'Wir frieren y = y₀ einfach als Konstante ein! Dadurch schneiden wir eine 2D-Kurve aus der 3D-Fläche und bilden dort die gewöhnliche 1D-Ableitung nach x.',
      formulaLatex: '\\frac{\\partial f}{\\partial x}(x_0, y_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h}',
      prerequisites: ['y₀ wird während des gesamten Grenzwerts wie eine feste Zahl behandelt'],
      tokenLinks: [
        {
          id: 'slice',
          latex: 'y = y_0',
          color: 'emerald',
          meaning: 'Die Schnittkurve auf der 3D-Fläche bei konstantem y₀.',
          highlightKey: 'slice',
        },
        {
          id: 'tangent',
          latex: '\\frac{\\partial f}{\\partial x}',
          color: 'amber',
          meaning: 'Die gelbe Tangente an diese Schnittkurve in x-Richtung.',
          highlightKey: 'tangent',
        },
      ],
      animation: {
        scene: 'partial-derivative-3d',
        controls: [
          { id: 'y0', label: 'Schnitt y₀', min: -1.2, max: 1.2, step: 0.1, defaultValue: 0.6 },
        ],
      },
      sideCards: [
        {
          id: 'sc-contour-2d',
          tabLabel: '2D-Höhenlinien',
          kind: 'visual',
          title: '2D-Perspektive: Höhenlinien & Gradient',
          body: 'Von oben betrachtet sind die Kreise die Höhenlinien von f(x, y) = x² + y². Der gelbe Gradientenvektor ∇f = (2x, 2y) steht immer senkrecht darauf und zeigt steil bergauf!',
          animation: {
            scene: 'gradient-field-3d',
            controls: [
              { id: 'x', label: 'Punkt x', min: -1.5, max: 1.5, step: 0.1, defaultValue: 1.0 },
              { id: 'y', label: 'Punkt y', min: -1.2, max: 1.2, step: 0.1, defaultValue: 0.6 },
            ],
          },
        },
      ],
    },
    {
      id: 'c2',
      type: 'concept',
      conceptIndex: 2,
      title: 'Der Gradient ∇f',
      explanation:
        'Packt man beide partiellen Ableitungen in einen Vektor, erhält man den Gradienten. Er zeigt im 2D-Grundriss immer exakt in Richtung des steilsten Anstiegs.',
      formulaLatex: '\\nabla f(x, y) = \\begin{pmatrix} \\frac{\\partial f}{\\partial x} \\\\[4pt] \\frac{\\partial f}{\\partial y} \\end{pmatrix}',
      animation: {
        scene: 'gradient-field-3d',
        controls: [
          { id: 'x', label: 'Punkt x', min: -1.5, max: 1.5, step: 0.1, defaultValue: 1.0 },
          { id: 'y', label: 'Punkt y', min: -1.2, max: 1.2, step: 0.1, defaultValue: 0.6 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung von ∂/∂x (x² + y²) = 2x',
      goalLatex: '\\frac{\\partial}{\\partial x}(x^2 + y^2) = 2x',
      intro: 'Wir zeigen über die Grenzwertdefinition, warum der reine y²-Term komplett verschwindet.',
      sideCards: [
        {
          id: 'sc-3d-view',
          tabLabel: '3D-Fläche',
          kind: 'visual',
          title: 'Schnittkurve parallel prüfen',
          body: 'Bewege y₀: Die Schnittkurve rutscht zwar nach oben (um y₀²), aber ihre Steigung 2x in x-Richtung ändert sich überhaupt nicht!',
          animation: {
            scene: 'partial-derivative-3d',
            controls: [
              { id: 'y0', label: 'Schnitt y₀', min: -1.2, max: 1.2, step: 0.1, defaultValue: 0.6 },
            ],
          },
        },
      ],
      steps: [
        {
          id: 's1',
          title: 'Nur x um h verschieben (y bleibt konstant)',
          formulaLatex: '\\frac{\\partial f}{\\partial x} = \\lim_{h\\to 0} \\frac{((x+h)^2 + y^2) - (x^2 + y^2)}{h}',
          ruleTag: 'Definition ∂f/∂x',
          highlightAction: 'neutral',
          whyDetail:
            'Bei der partiellen Ableitung nach x variiert ausschließlich die erste Koordinate (x → x + h). Die zweite Koordinate y bleibt absolut unverändert.',
        },
        {
          id: 's2',
          title: 'Ausmultiplizieren & y² kürzt sich weg',
          formulaLatex: '= \\lim_{h\\to 0} \\frac{x^2 + 2xh + h^2 + y^2 - x^2 - y^2}{h} = \\lim_{h\\to 0} \\frac{2xh + h^2}{h}',
          ruleTag: 'y² - y² = 0',
          highlightAction: 'cancel',
          whyDetail:
            'Weil y konstant ist, tritt +y² und -y² identisch auf und fällt sofort weg – genau wie jede gewöhnliche Konstante in Calculus 1.',
        },
        {
          id: 's3',
          title: 'h kürzen & Grenzwert h → 0',
          formulaLatex: '= \\lim_{h\\to 0} (2x + h) = 2x',
          ruleTag: 'Grenzwert',
          highlightAction: 'limit',
          whyDetail:
            'Da h ≠ 0 im Grenzwertprozess gilt, kürzen wir h und lassen h → 0 streben. Analog liefert ∂f/∂y = 2y.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Steigung nach Osten & steilster Aufstieg gefunden',
      recapProblem: 'Ursprüngliche Frage: Wie steil ist f(x, y) = x² + y² am Punkt (1, 0.6)?',
      solutionStepsLatex: [
        '\\frac{\\partial f}{\\partial x}(1, 0{,}6) = 2 \\cdot 1 = 2',
        '\\nabla f(1, 0{,}6) = \\begin{pmatrix} 2 \\\\ 1{,}2 \\end{pmatrix}',
      ],
      finalAnswer: 'Nach Osten beträgt die Steigung 2; steil bergauf geht es in Richtung (2, 1.2).',
      takeaway:
        'Mit partiellen Ableitungen zerlegst du jedes 3D-Steigungsproblem wieder in vertraute 1D-Ableitungen.',
      animation: {
        scene: 'gradient-field-3d',
        controls: [
          { id: 'x', label: 'Punkt x', min: -1.5, max: 1.5, step: 0.1, defaultValue: 1.0 },
          { id: 'y', label: 'Punkt y', min: -1.2, max: 1.2, step: 0.1, defaultValue: 0.6 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Partielle Ableitung mit gemischtem Term',
      prompt: 'Bestimme ∂f/∂x für f(x, y) = x²y + 5y³ (Achtung: y ist konstant!):',
      interaction: {
        kind: 'term-chips',
        chips: ['2x', 'y', '+', '15y^2', 'x^2'],
        correctSequence: ['2x', 'y'],
      },
      hint: '5y³ enthält kein x – seine Ableitung nach x ist 0. Bei x²y bleibt der Faktor y einfach stehen.',
      solutionExplanation:
        'Da y als Konstante gilt, ist ∂/∂x(x²y) = 2xy und ∂/∂x(5y³) = 0. Ergebnis: 2xy.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Partielle Ableitungen gemeistert',
      keyFormulasLatex: [
        { label: 'Gradient', latex: '\\nabla f(x,y) = (f_x, f_y)^\\top' },
      ],
      keyTakeaways: [
        'Bei ∂f/∂x bleiben alle anderen Variablen (y, z, …) eingefroren wie Konstanten.',
        'Der Gradient ∇f steht immer senkrecht auf den Höhenlinien und zeigt steil bergauf.',
      ],
      pitfallWarning:
        'Die Existenz beider partieller Ableitungen allein garantiert im ℝ² noch nicht einmal Stetigkeit – dafür braucht man die totale Differenzierbarkeit!',
    },
  ],
};
