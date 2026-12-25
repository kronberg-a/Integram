import type { Lesson } from '@/types/lesson';

export const LESSON_C3_TANGENT_PLANE: Lesson = {
  id: 'c3-02-tangent-plane',
  courseId: 'calc3',
  moduleId: 'c3-m1-multivariable',
  order: 2,
  title: 'Tangentialebene im 3D-Raum',
  subtitle: 'Wie man eine gekrümmte 3D-Fläche lokal durch eine flache Ebene linearisiert',
  estimatedMinutes: 6,
  concepts: ['Tangentialebene $E$', 'Lineare Approximation im $\\mathbb{R}^3$'],
  keywords: ['Tangentialebene', '3D', 'Linearisierung', 'Totales Differential', 'Calc 3'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · 3D-Geometrie',
      title: 'Wie nähert man einen gekrümmten 3D-Berg flach an?',
      story:
        'In Calculus 1 schmiegt sich an jede glatte Kurve lokal eine gerade Tangente an. Auf einer 3D-Fläche $z = f(x, y)$ reicht eine einzelne Gerade nicht mehr aus.',
      question:
        'Welche flache Ebene berührt die Fläche $z = f(x, y)$ am Punkt $(x_0, y_0, z_0)$ exakt tangential in ALLE Richtungen gleichzeitig?',
      animation: {
        scene: 'tangent-plane-3d',
        controls: [
          { id: 'x0', label: 'Punkt x₀', min: -1.1, max: 1.1, step: 0.1, defaultValue: 0.8 },
          { id: 'angle', label: '3D-Drehung', min: 0.1, max: 2.2, step: 0.05, defaultValue: 0.65 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Gleichung der Tangentialebene',
      explanation:
        'Die Tangentialebene startet bei der Höhe $z_0 = f(x_0, y_0)$ und addiert die Steigung in $x$-Richtung mal $(x - x_0)$ plus die Steigung in $y$-Richtung mal $(y - y_0)$.',
      formulaLatex: 'z = f(x_0, y_0) + \\dfrac{\\partial f}{\\partial x}(x_0, y_0) \\cdot (x - x_0) + \\dfrac{\\partial f}{\\partial y}(x_0, y_0) \\cdot (y - y_0)',
      prerequisites: ['$f$ ist an der Stelle $(x_0, y_0)$ total differenzierbar'],
      animation: {
        scene: 'tangent-plane-3d',
        controls: [{ id: 'x0', label: 'Punkt x₀', min: -1.1, max: 1.1, step: 0.1, defaultValue: 0.8 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung der Tangentialebenen-Gleichung',
      goalLatex: 'E(x, y) = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)',
      intro: 'Wir bestimmen die drei Unbekannten $a, b, c$ einer allgemeinen Ebene $z = c + a(x - x_0) + b(y - y_0)$ exakt.',
      steps: [
        {
          id: 's1',
          title: 'Allgemeine Ebene durch $(x_0, y_0)$ ansetzen',
          formulaLatex: 'E(x, y) = c + a \\cdot (x - x_0) + b \\cdot (y - y_0)',
          ruleTag: 'Ebenen-Ansatz',
          whyDetail:
            'Jede nicht-senkrechte Ebene im $\\mathbb{R}^3$ ist eine lineare Funktion in $x$ und $y$. Durch das Schreiben von $(x - x_0)$ und $(y - y_0)$ lassen sich alle drei Koeffizienten direkt am Punkt $(x_0, y_0)$ ablesen.',
        },
        {
          id: 's2',
          title: 'Berührbedingung: $E(x_0, y_0) = f(x_0, y_0)$',
          formulaLatex: 'E(x_0, y_0) = c + a \\cdot 0 + b \\cdot 0 = c \\;\\Longrightarrow\\; c = f(x_0, y_0)',
          ruleTag: 'Punkt einsetzen',
          whyDetail:
            'Die Ebene muss durch den Punkt $(x_0, y_0, f(x_0, y_0))$ verlaufen. Beim Einsetzen fallen $a(x_0 - x_0) = 0$ und $b(y_0 - y_0) = 0$ sofort weg, sodass $c = f(x_0, y_0)$ feststeht.',
        },
        {
          id: 's3',
          title: 'Partielle Ableitungen vergleichen',
          formulaLatex: '\\dfrac{\\partial E}{\\partial x} = a = \\dfrac{\\partial f}{\\partial x}(x_0, y_0) \\quad \\text{und} \\quad \\dfrac{\\partial E}{\\partial y} = b = \\dfrac{\\partial f}{\\partial y}(x_0, y_0)',
          ruleTag: 'Steigungen abgleichen',
          whyDetail:
            'Damit die Ebene die beiden Schnittkurven in $x$- und $y$-Richtung exakt berührt, müssen ihre partiellen Ableitungen $a$ und $b$ genau mit $\\dfrac{\\partial f}{\\partial x}(x_0, y_0)$ und $\\dfrac{\\partial f}{\\partial y}(x_0, y_0)$ übereinstimmen.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: '3D-Fläche lokal linearisiert!',
      recapProblem: 'Wie lautet die Tangentialebene an $f(x, y) = 0{,}35(x^2 + y^2)$ bei $(0{,}8, 0{,}5)$?',
      solutionStepsLatex: [
        'f_x(0{,}8, 0{,}5) = 0{,}7 \\cdot 0{,}8 = 0{,}56, \\quad f_y(0{,}8, 0{,}5) = 0{,}7 \\cdot 0{,}5 = 0{,}35',
        'z = 0{,}3115 + 0{,}56(x - 0{,}8) + 0{,}35(y - 0{,}5)',
      ],
      finalAnswer: 'Die orange Ebene berührt das Paraboloid im grünen Punkt exakt tangential.',
      takeaway: 'Die Tangentialebene ist das exakte 3D-Gegenstück zur 1D-Tangente $y = f(x_0) + f\'(x_0)(x - x_0)$.',
      animation: {
        scene: 'tangent-plane-3d',
        controls: [{ id: 'x0', label: 'Punkt x₀', min: -1.1, max: 1.1, step: 0.1, defaultValue: 0.8 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Tangentialebene am Ursprung',
      prompt: 'Welche Gleichung hat die Tangentialebene an $f(x, y) = x^2 + y^2$ am Tiefpunkt $(0, 0)$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'z = 0' },
          { id: 'b', latex: 'z = x + y' },
          { id: 'c', latex: 'z = 2x + 2y' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Berechne $f(0, 0) = 0$, $f_x(0, 0) = 2 \\cdot 0 = 0$ und $f_y(0, 0) = 2 \\cdot 0 = 0$.',
      solutionExplanation: 'Am Tiefpunkt $(0, 0)$ liegt die Tangentialebene vollkommen waagerecht: $z = 0 + 0\\cdot x + 0\\cdot y = 0$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Tangentialebene im 3D-Raum gemeistert',
      keyFormulasLatex: [
        { label: 'Tangentialebene', latex: 'z = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)' },
      ],
      keyTakeaways: [
        'Die Tangentialebene ist die bestmögliche lineare Näherung einer 3D-Fläche in der Nähe von $(x_0, y_0)$.',
        'Alle partiellen Tangenten im Punkt $(x_0, y_0)$ liegen vollständig in dieser Ebene.',
      ],
      pitfallWarning:
        'Vergiss niemals die Verschiebung $(x - x_0)$ und $(y - y_0)$ – sonst läuft deine Ebene nicht durch den Berührpunkt!',
    },
  ],
};
