import type { Lesson } from '@/types/lesson';

export const LINALG_WAVE1_LESSONS: Lesson[] = [
  // =========================================================================
  // 1. SKALARPRODUKT & ORTHOGONALE PROJEKTION
  // =========================================================================
  {
    id: 'la-01-dot-product',
    courseId: 'linalg',
    moduleId: 'la-m1-vectors',
    order: 1,
    title: 'Skalarprodukt & Projektion',
    subtitle: 'Warum a₁b₁ + a₂b₂ heimlich den Winkel und den Schatten eines Vektors misst',
    estimatedMinutes: 5,
    concepts: ['Kosinussatz-Brücke zum Skalarprodukt', 'Orthogonale Projektion'],
    keywords: ['Skalarprodukt', 'Projektion', 'Kosinussatz', 'Orthogonalität', 'Cauchy-Schwarz'],
    cards: [
      {
        id: 'la-dot-problem',
        type: 'problem',
        badge: 'Vektor-Brücke',
        title: 'Wie riecht Algebra einen Winkel?',
        story:
          'Ziehe die beiden Vektoren $\\vec{a}$ (blau) und $\\vec{b}$ (grün) per Finger über das Koordinatensystem. Sobald sie senkrecht stehen, springt $a_1 b_1 + a_2 b_2$ exakt auf $0$!',
        question:
          'Warum stimmt das einfache Koordinatenprodukt $a_1 b_1 + a_2 b_2$ exakt mit dem geometrischen Ausdruck $\\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta$ überein?',
        animation: {
          scene: 'la-dot-projection',
          controls: [
            { id: 'ax', label: 'a₁', min: -3, max: 3, step: 0.5, defaultValue: 2.0 },
            { id: 'ay', label: 'a₂', min: -2, max: 3, step: 0.5, defaultValue: 2.0 },
            { id: 'bx', label: 'b₁', min: -3, max: 3, step: 0.5, defaultValue: 2.5 },
            { id: 'by', label: 'b₂', min: -2, max: 3, step: 0.5, defaultValue: 0.5 },
          ],
        },
      },
      {
        id: 'la-dot-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Zwei Gesichter des Skalarprodukts',
        explanation:
          'Das Skalarprodukt ordnet zwei Vektoren eine **Zahl** (Skalar) zu. Algebraisch ist es super schnell zu rechnen, geometrisch misst es die signierte Länge des Schattens von $\\vec{a}$ auf $\\vec{b}$ mal $\\|\\vec{b}\\|$.',
        formulaLatex: '\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta',
        prerequisites: ['Kosinussatz'],
        sideCards: [
          {
            id: 'la-dot-viviani-bridge',
            tabLabel: 'Viviani & Physik',
            kind: 'deep-dive',
            title: 'Lotabstand & physikalische Arbeit',
            body: 'Ist $\\vec{n}$ ein Einheitsvektor ($\\|\\vec{n}\\| = 1$), misst $\\vec{a}\\cdot\\vec{n} = \\|\\vec{a}\\|\\cos\\theta$ direkt den **vorzeichenbehafteten Lotabstand** (Hessesche Normalform & Vektorbeweis des Satzes von Viviani!). In der Physik ist Arbeit $W = \\vec{F}\\cdot\\vec{s}$ genau der Kraftanteil entlang des Weges.',
            formulaLatex: 'd = (\\vec{p} - \\vec{a})\\cdot\\vec{n}, \\qquad W = \\vec{F}\\cdot\\vec{s}',
          },
        ],
      },
      {
        id: 'la-dot-derivation',
        type: 'derivation',
        title: 'Herleitung über den Kosinussatz',
        goalLatex: 'a_1 b_1 + a_2 b_2 = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta',
        intro:
          'Wir berechnen das Quadrat der dritten Dreiecksseite $\\|\\vec{a} - \\vec{b}\\|^2$ auf zwei Arten: einmal geometrisch (Kosinussatz) und einmal in Koordinaten.',
        steps: [
          {
            id: 'la-dot-s0',
            title: 'Kosinussatz im Vektor-Dreieck',
            formulaLatex: '\\|\\vec{a} - \\vec{b}\\|^2 = \\|\\vec{a}\\|^2 + \\|\\vec{b}\\|^2 - 2\\cdot\\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta',
            ruleTag: 'Kosinussatz',
            whyDetail:
              'Die Vektoren $\\vec{a}$, $\\vec{b}$ und ihr Differenzvektor $\\vec{a} - \\vec{b}$ bilden ein Dreieck mit dem eingeschlossenen Winkel $\\theta$ zwischen $\\vec{a}$ und $\\vec{b}$.',
            highlightAction: 'expand',
            animation: {
              scene: 'la-dot-projection',
              params: { stage: 0 },
              controls: [
                { id: 'ax', label: 'a₁', min: -3, max: 3, step: 0.5, defaultValue: 2.0 },
                { id: 'ay', label: 'a₂', min: -2, max: 3, step: 0.5, defaultValue: 2.0 },
              ],
            },
          },
          {
            id: 'la-dot-s1',
            title: 'Linke Seite in Koordinaten ausmultiplizieren',
            formulaLatex: '(a_1 - b_1)^2 + (a_2 - b_2)^2 = (a_1^2 + a_2^2) + (b_1^2 + b_2^2) - 2(a_1 b_1 + a_2 b_2)',
            ruleTag: 'Binomische Formel',
            whyDetail:
              'Mit $\\|\\vec{a}\\|^2 = a_1^2 + a_2^2$ und $\\|\\vec{b}\\|^2 = b_1^2 + b_2^2$ sortieren wir die Quadrate zusammen und klammern $-2$ aus den Mischtermen aus.',
            highlightAction: 'expand',
            animation: {
              scene: 'la-dot-projection',
              params: { stage: 1 },
            },
          },
          {
            id: 'la-dot-s2',
            title: 'Quadrate kürzen & durch −2 teilen',
            formulaLatex: '-2(a_1 b_1 + a_2 b_2) = -2\\cdot\\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta \\;\\Longrightarrow\\; a_1 b_1 + a_2 b_2 = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta',
            ruleTag: 'Kürzen',
            whyDetail:
              'Die Terme $\\|\\vec{a}\\|^2$ und $\\|\\vec{b}\\|^2$ stehen auf beiden Seiten identisch und fallen weg. Division durch $-2$ liefert die berühmte Äquivalenz.',
            highlightAction: 'cancel',
            checkpoint: {
              prompt: 'Was folgt sofort, wenn $\\vec{a} \\perp \\vec{b}$ (also $\\theta = 90^\\circ$) gilt?',
              options: [
                { id: 'zero', labelLatex: '\\vec{a}\\cdot\\vec{b} = 0' },
                { id: 'one', labelLatex: '\\vec{a}\\cdot\\vec{b} = 1' },
                { id: 'prod', labelLatex: '\\vec{a}\\cdot\\vec{b} = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|' },
              ],
              correctOptionId: 'zero',
              explanation: 'Da $\\cos(90^\\circ) = 0$ ist, verschwindet das Skalarprodukt senkrechter Vektoren exakt!',
            },
            animation: {
              scene: 'la-dot-projection',
              params: { stage: 2 },
            },
          },
          {
            id: 'la-dot-s3',
            title: 'Formel für die orthogonale Projektion',
            formulaLatex: '\\operatorname{proj}_{\\vec{b}}\\vec{a} = \\left(\\|\\vec{a}\\|\\cos\\theta\\right)\\cdot\\dfrac{\\vec{b}}{\\|\\vec{b}\\|} = \\dfrac{\\vec{a}\\cdot\\vec{b}}{\\|\\vec{b}\\|^2}\\cdot\\vec{b}',
            ruleTag: 'Projektion',
            whyDetail:
              'Die signierte Länge des Schattens ist $\\|\\vec{a}\\|\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{\\|\\vec{b}\\|}$. Multipliziert mit dem Einheitsvektor $\\dfrac{\\vec{b}}{\\|\\vec{b}\\|}$ entsteht im Nenner $\\|\\vec{b}\\|^2$.',
            highlightAction: 'substitute',
            animation: {
              scene: 'la-dot-projection',
              params: { stage: 3 },
            },
          },
        ],
      },
      {
        id: 'la-dot-resolution',
        type: 'resolution',
        title: 'Auflösung: Algebra = Geometrie',
        recapProblem: 'Warum erkennt $a_1 b_1 + a_2 b_2$ den Winkel zwischen zwei Pfeilen?',
        solutionStepsLatex: [
          '\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta',
          '\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{\\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|}',
        ],
        finalAnswer: 'Die Mischterme aus $(a_i - b_i)^2$ im Kosinussatz sind exakt $-2\\,\\vec{a}\\cdot\\vec{b}$.',
        takeaway: 'Nie wieder Winkel messen — zwei Multiplikationen und eine Addition reichen!',
        animation: {
          scene: 'la-dot-projection',
          params: { stage: 3 },
        },
      },
      {
        id: 'la-dot-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Orthogonalität testen',
        prompt: 'Für welchen Wert von $k$ stehen $\\vec{a} = \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$ und $\\vec{b} = \\begin{pmatrix} k \\\\ -6 \\end{pmatrix}$ senkrecht aufeinander?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '4', latex: 'k = 4' },
            { id: 'neg4', latex: 'k = -4' },
            { id: '2', latex: 'k = 2' },
            { id: '9', latex: 'k = 9' },
          ],
          correctOptionId: '4',
        },
        hint: 'Setze $\\vec{a}\\cdot\\vec{b} = 3k + 2\\cdot(-6) = 0$.',
        solutionExplanation: '$3k - 12 = 0 \\implies 3k = 12 \\implies k = 4$.',
      },
      {
        id: 'la-dot-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Vorzeichen des Skalarprodukts',
        prompt: 'Wann ist $\\vec{a}\\cdot\\vec{b} < 0$ (im Canvas färbt sich die Projektion rot)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'obtuse', text: 'Wenn der Winkel θ stumpf ist (90° < θ ≤ 180°).' },
            { id: 'acute', text: 'Wenn der Winkel θ spitz ist (0° ≤ θ < 90°).' },
            { id: 'perp', text: 'Wenn θ = 90° ist.' },
          ],
          correctOptionId: 'obtuse',
        },
        hint: 'Die Längen $\\|\\vec{a}\\|$ und $\\|\\vec{b}\\|$ sind positiv — das Vorzeichen kommt allein von $\\cos\\theta$.',
        solutionExplanation: 'Für stumpfe Winkel ($90^\\circ < \\theta \\le 180^\\circ$) ist $\\cos\\theta < 0$, die Vektoren zeigen also grob in entgegengesetzte Richtungen.',
      },
      {
        id: 'la-dot-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Cauchy-Schwarz-Schranke',
        prompt: 'Kann es zwei Vektoren mit $\\|\\vec{a}\\| = 3$, $\\|\\vec{b}\\| = 4$ und $\\vec{a}\\cdot\\vec{b} = 13$ geben?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: 'Nein! Wegen |cos θ| ≤ 1 gilt immer |a·b| ≤ ‖a‖·‖b‖ = 12.' },
            { id: 'yes', text: 'Ja, im 3D-Raum ist das möglich.' },
            { id: 'neg', text: 'Nur wenn beide Vektoren negative Einträge haben.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Prüfe $\\cos\\theta = \\dfrac{13}{3\\cdot 4} = \\dfrac{13}{12} > 1$.',
        solutionExplanation:
          'Die Cauchy-Schwarz-Ungleichung $|\\vec{a}\\cdot\\vec{b}| \\le \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|$ gilt in jeder Dimension! Hier wäre $13 > 12$ unmöglich.',
      },
      {
        id: 'la-dot-summary',
        type: 'summary',
        title: 'Merksatz: Skalarprodukt & Projektion',
        keyTakeaways: [
          '$\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 = \\|\\vec{a}\\|\\|\\vec{b}\\|\\cos\\theta$ verbindet Algebra und Winkel.',
          '$\\vec{a}\\cdot\\vec{b} = 0$ ist der schnellste Test auf Orthogonalität ($90^\\circ$).',
          'Die Projektion $\\operatorname{proj}_{\\vec{b}}\\vec{a} = \\dfrac{\\vec{a}\\cdot\\vec{b}}{\\|\\vec{b}\\|^2}\\vec{b}$ zerlegt Vektoren in Parallel- und Lotanteil.',
        ],
        keyFormulasLatex: [
          { label: 'Skalarprodukt', latex: '\\vec{a}\\cdot\\vec{b} = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\cos\\theta' },
          { label: 'Projektion', latex: '\\operatorname{proj}_{\\vec{b}}\\vec{a} = \\dfrac{\\vec{a}\\cdot\\vec{b}}{\\|\\vec{b}\\|^2}\\cdot\\vec{b}' },
        ],
        pitfallWarning:
          'Bei der Projektion steht im Nenner $\\|\\vec{b}\\|^2$ (das Quadrat!), nicht nur $\\|\\vec{b}\\|$ — und $\\vec{b} = \\vec{0}$ ist ausgeschlossen.',
      },
    ],
  },

  // =========================================================================
  // 2. MATRIZEN ALS LINEARE ABBILDUNGEN
  // =========================================================================
  {
    id: 'la-02-matrix-transform',
    courseId: 'linalg',
    moduleId: 'la-m2-matrices',
    order: 2,
    title: 'Matrizen als lineare Abbildungen',
    subtitle: 'Warum jede Matrix einfach nur sagt, wohin die Basisvektoren e₁ und e₂ wandern',
    estimatedMinutes: 5,
    concepts: ['Linearität & Basiszerlegung', 'Spalten = Bilder der Basisvektoren'],
    keywords: ['Matrix', 'lineare Abbildung', 'Basisvektoren', 'Gitter', 'Drehmatrix'],
    cards: [
      {
        id: 'la-mat-problem',
        type: 'problem',
        badge: 'Gitter-Transformation',
        title: 'Vergiss „Zeile mal Spalte“!',
        story:
          'Ziehe den blauen Vektor $\\vec{e}_1\'$ und den grünen Vektor $\\vec{e}_2\'$ mit dem Finger über das Koordinatensystem. Das gesamte Gitter — und der orange Bildvektor $A\\vec{x}$ — verformen sich live mit!',
        question:
          'Warum reichen genau die zwei Bildvektoren $\\vec{e}_1\'$ und $\\vec{e}_2\'$ aus, um das Bild $A\\vec{x}$ von **jedem** Punkt $\\vec{x}$ der gesamten Ebene festzulegen?',
        animation: {
          scene: 'la-matrix-grid',
          controls: [
            { id: 'a', label: 'e₁′ x (a)', min: -2.5, max: 2.5, step: 0.5, defaultValue: 1.5 },
            { id: 'c', label: 'e₁′ y (c)', min: -2.5, max: 2.5, step: 0.5, defaultValue: 0.5 },
            { id: 'b', label: 'e₂′ x (b)', min: -2.5, max: 2.5, step: 0.5, defaultValue: -0.5 },
            { id: 'd', label: 'e₂′ y (d)', min: -2.5, max: 2.5, step: 0.5, defaultValue: 1.5 },
          ],
        },
      },
      {
        id: 'la-mat-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die Spalten-Sicht auf Matrizen',
        explanation:
          'Eine $2\\times 2$-Matrix $A$ beschreibt eine **lineare Abbildung** (Geraden bleiben Geraden, der Ursprung bleibt fest). Ihre beiden Spalten sind exakt die neuen Positionen der Einheitsvektoren $\\vec{e}_1 = \\binom{1}{0}$ und $\\vec{e}_2 = \\binom{0}{1}$.',
        formulaLatex: 'A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = \\Big(\\; T(\\vec{e}_1) \\;\\Big|\\; T(\\vec{e}_2) \\;\\Big)',
        prerequisites: ['Linearität', 'Basisvektoren'],
        sideCards: [
          {
            id: 'la-mat-rotation',
            tabLabel: 'Drehmatrix',
            kind: 'deep-dive',
            title: 'Die Drehmatrix ohne Auswendiglernen',
            body: 'Dreht man die Ebene um den Winkel $\\theta$ gegen den Uhrzeigersinn, landet $\\vec{e}_1 = \\binom{1}{0}$ bei $\\binom{\\cos\\theta}{\\sin\\theta}$ und $\\vec{e}_2 = \\binom{0}{1}$ bei $\\binom{-\\sin\\theta}{\\cos\\theta}$. Schreibt man beide als Spalten nebeneinander, steht sofort die fertige Drehmatrix da!',
            formulaLatex: 'R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'la-mat-derivation',
        type: 'derivation',
        title: 'Herleitung des Matrix-Vektor-Produkts',
        goalLatex: 'T\\!\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = x_1\\begin{pmatrix} a \\\\ c \\end{pmatrix} + x_2\\begin{pmatrix} b \\\\ d \\end{pmatrix}',
        intro:
          'Die Rechenregel für $A\\vec{x}$ ist kein willkürliches Gesetz, sondern folgt zwingend aus den zwei Axiomen der Linearität!',
        steps: [
          {
            id: 'la-mat-s0',
            title: 'Jeden Vektor in Basisvektoren zerlegen',
            formulaLatex: '\\vec{x} = \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = x_1\\cdot\\vec{e}_1 + x_2\\cdot\\vec{e}_2',
            ruleTag: 'Basisvektoren',
            whyDetail:
              'Mit $\\vec{e}_1 = \\binom{1}{0}$ und $\\vec{e}_2 = \\binom{0}{1}$ lässt sich jeder Punkt der Ebene eindeutig als Linearkombination schreiben.',
            highlightAction: 'expand',
            animation: {
              scene: 'la-matrix-grid',
              params: { stage: 0 },
              controls: [
                { id: 'a', label: 'a', min: -2.5, max: 2.5, step: 0.5, defaultValue: 1.5 },
                { id: 'c', label: 'c', min: -2.5, max: 2.5, step: 0.5, defaultValue: 0.5 },
              ],
            },
          },
          {
            id: 'la-mat-s1',
            title: 'Linearität anwenden',
            formulaLatex: 'T(x_1\\vec{e}_1 + x_2\\vec{e}_2) = x_1\\cdot T(\\vec{e}_1) + x_2\\cdot T(\\vec{e}_2)',
            ruleTag: 'Linearität',
            whyDetail:
              'Weil $T$ linear ist, dürfen Summen auseinandergezogen und Zahlenfaktoren $x_1, x_2$ nach vorne gezogen werden.',
            highlightAction: 'factor',
            checkpoint: {
              prompt: 'Welche Eigenschaft garantiert $T(x_1\\vec{e}_1 + x_2\\vec{e}_2) = x_1 T(\\vec{e}_1) + x_2 T(\\vec{e}_2)$?',
              options: [
                { id: 'lin', labelText: 'Linearität (Additivität & Homogenität).' },
                { id: 'orth', labelText: 'Dass alle Winkel erhalten bleiben.' },
                { id: 'unit', labelText: 'Dass alle Längen gleich 1 bleiben.' },
              ],
              correctOptionId: 'lin',
              explanation:
                'Genau! Selbst Scherungen oder Streckungen ändern Winkel und Längen — aber solange $T$ linear ist, gilt diese Zerlegung exakt.',
            },
            animation: {
              scene: 'la-matrix-grid',
              params: { stage: 1 },
            },
          },
          {
            id: 'la-mat-s2',
            title: 'Bildvektoren als Spalten einsetzen',
            formulaLatex: 'T(\\vec{x}) = x_1\\begin{pmatrix} a \\\\ c \\end{pmatrix} + x_2\\begin{pmatrix} b \\\\ d \\end{pmatrix} = \\begin{pmatrix} a x_1 + b x_2 \\\\ c x_1 + d x_2 \\end{pmatrix}',
            ruleTag: 'Spalten-Kombination',
            whyDetail:
              'Setzen wir $T(\\vec{e}_1) = \\binom{a}{c}$ und $T(\\vec{e}_2) = \\binom{b}{d}$ ein und addieren komponentenweise, entsteht exakt die bekannte Matrix-Vektor-Formel!',
            highlightAction: 'substitute',
            animation: {
              scene: 'la-matrix-grid',
              params: { stage: 2 },
            },
          },
        ],
      },
      {
        id: 'la-mat-resolution',
        type: 'resolution',
        title: 'Auflösung: Das Gitter folgt den zwei Basisvektoren',
        recapProblem: 'Warum legten $\\vec{e}_1\'$ und $\\vec{e}_2\'$ das gesamte Bildgitter fest?',
        solutionStepsLatex: [
          'A\\vec{x} = x_1\\cdot\\vec{e}_1\' + x_2\\cdot\\vec{e}_2\'',
        ],
        finalAnswer: 'Jeder Vektor $\\vec{x}$ behält im neuen Gitter genau dieselben Koordinaten $(x_1, x_2)$ bezüglich $\\vec{e}_1\'$ und $\\vec{e}_2\'$.',
        takeaway: 'Lies eine Matrix immer spaltenweise: Spalte 1 = wohin geht $\\vec{e}_1$, Spalte 2 = wohin geht $\\vec{e}_2$.',
        animation: {
          scene: 'la-matrix-grid',
          params: { stage: 2 },
        },
      },
      {
        id: 'la-mat-ex-1',
        type: 'exercise',
        category: 'visual',
        title: 'Matrix aus der Geometrie ablesen',
        prompt: 'Welche Matrix dreht die Ebene um $90^\\circ$ gegen den Uhrzeigersinn ($\\vec{e}_1 \\mapsto \\binom{0}{1}$, $\\vec{e}_2 \\mapsto \\binom{-1}{0}$)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'rot90', latex: '\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}' },
            { id: 'rotm90', latex: '\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}' },
            { id: 'id', latex: '\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}' },
          ],
          correctOptionId: 'rot90',
        },
        hint: 'Schreibe das Bild von $\\vec{e}_1$ in die 1. Spalte und das Bild von $\\vec{e}_2$ in die 2. Spalte.',
        solutionExplanation: 'Spalte 1 ist $\\binom{0}{1}$, Spalte 2 ist $\\binom{-1}{0}$ → $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$.',
      },
      {
        id: 'la-mat-ex-2',
        type: 'exercise',
        category: 'calculation',
        title: 'Spalten-Kombination rechnen',
        prompt: 'Berechne $\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$:',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'a', latex: '\\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}' },
            { id: 'b', latex: '\\begin{pmatrix} 5 \\\\ 5 \\end{pmatrix}' },
            { id: 'c', latex: '\\begin{pmatrix} 3 \\\\ 7 \\end{pmatrix}' },
          ],
          correctOptionId: 'a',
        },
        hint: 'Rechne $2\\cdot\\binom{2}{1} + 1\\cdot\\binom{-1}{3}$.',
        solutionExplanation: '$2\\binom{2}{1} + 1\\binom{-1}{3} = \\binom{4-1}{2+3} = \\binom{3}{5}$.',
      },
      {
        id: 'la-mat-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Dimensionskollaps',
        prompt: 'Was passiert mit der gesamten 2D-Ebene, wenn Spalte 2 ein Vielfaches von Spalte 1 ist, z. B. $A = \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'line', text: 'Die gesamte 2D-Ebene wird auf eine einzige 1D-Gerade gequetscht.' },
            { id: 'area2', text: 'Alle Flächen verdoppeln sich einfach.' },
            { id: 'rot', text: 'Die Ebene wird um 45° gedreht.' },
          ],
          correctOptionId: 'line',
        },
        hint: 'Jedes $A\\vec{x} = x_1\\binom{1}{1} + x_2\\binom{2}{2} = (x_1 + 2x_2)\\binom{1}{1}$ ist ein Vielfaches desselben Vektors!',
        solutionExplanation:
          'Sind die Spalten linear abhängig (kollinear), kollabiert die gesamte 2D-Ebene auf eine 1D-Gerade — man verliert eine Dimension und kann die Abbildung nicht mehr umkehren.',
      },
      {
        id: 'la-mat-summary',
        type: 'summary',
        title: 'Merksatz: Matrizen als Abbildungen',
        keyTakeaways: [
          'Die Spalten einer Matrix sind exakt die Bildvektoren der Standardbasis $\\vec{e}_1, \\vec{e}_2$.',
          'Das Matrix-Vektor-Produkt $A\\vec{x}$ ist einfach die Linearkombination $x_1\\vec{e}_1\' + x_2\\vec{e}_2\'$.',
          'Sind die Spalten kollinear, kollabiert der Raum in eine niedrigere Dimension.',
        ],
        keyFormulasLatex: [
          { label: 'Spalten-Prinzip', latex: 'A\\vec{x} = x_1\\cdot T(\\vec{e}_1) + x_2\\cdot T(\\vec{e}_2)' },
        ],
        pitfallWarning:
          'Nicht Spalten und Zeilen verwechseln: Das Bild von $\\vec{e}_1 = \\binom{1}{0}$ steht immer in der **1. Spalte**, nicht in der 1. Zeile!',
      },
    ],
  },

  // =========================================================================
  // 3. DETERMINANTE ALS ORIENTIERTER FLÄCHENFAKTOR
  // =========================================================================
  {
    id: 'la-03-determinant',
    courseId: 'linalg',
    moduleId: 'la-m2-matrices',
    order: 3,
    title: 'Determinante = orientierte Fläche',
    subtitle: 'Warum ad − bc genau der Flächen-Skalierungsfaktor einer Matrix ist',
    estimatedMinutes: 6,
    concepts: ['Determinante als Flächenfaktor', 'Orientierung & Singularität (det = 0)'],
    keywords: ['Determinante', 'Parallelogramm', 'Orientierung', 'singuläre Matrix', 'Jacobi'],
    cards: [
      {
        id: 'la-det-problem',
        type: 'problem',
        badge: 'Flächenfaktor',
        title: 'Wann kippt die Welt auf links?',
        story:
          'Ziehe die beiden Spaltenvektoren $\\vec{v}_1$ (blau) und $\\vec{v}_2$ (grün). Beobachte die Fläche des Parallelogramms — und ziehe $\\vec{v}_2$ einmal rechts an $\\vec{v}_1$ vorbei!',
        question:
          'Warum misst die berühmte Formel $a\\cdot d - b\\cdot c$ exakt die Fläche des aufgespannten Parallelogramms — und was bedeutet ein **negatives** Vorzeichen?',
        animation: {
          scene: 'la-determinant-area',
          controls: [
            { id: 'a', label: 'v₁ x (a)', min: -1, max: 3.5, step: 0.5, defaultValue: 2.5 },
            { id: 'c', label: 'v₁ y (c)', min: -1, max: 3.0, step: 0.5, defaultValue: 0.5 },
            { id: 'b', label: 'v₂ x (b)', min: -1, max: 3.5, step: 0.5, defaultValue: 1.0 },
            { id: 'd', label: 'v₂ y (d)', min: -1, max: 3.0, step: 0.5, defaultValue: 2.0 },
          ],
        },
      },
      {
        id: 'la-det-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Geometrische Bedeutung von det(A)',
        explanation:
          'Das Einheitsquadrat hat Fläche $1$. Unter einer Matrix $A$ wird jede Fläche der Ebene mit $|\\det(A)|$ skaliert. Das Vorzeichen zeigt die **Orientierung**: positiv = erhalten, negativ = gespiegelt („auf links gedreht“), null = Dimensionskollaps!',
        formulaLatex: '\\det\\!\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = a\\cdot d - b\\cdot c',
        prerequisites: ['Orientierung', 'Singuläre Matrix'],
        sideCards: [
          {
            id: 'la-det-jacobi-bridge',
            tabLabel: 'Calc-3-Brücke',
            kind: 'deep-dive',
            title: 'Warum bei Polarkoordinaten plötzlich r·dr·dθ steht',
            body: 'In **Calculus 3** (`c3-05-polar-jacobian`) verformt der Koordinatenwechsel $(r, \\theta) \\mapsto (r\\cos\\theta, r\\sin\\theta)$ jedes winzige Rechteck $dr\\times d\\theta$ lokal wie seine Jacobi-Matrix $J$. Deren Determinante ist $\\det(J) = r(\\cos^2\\theta + \\sin^2\\theta) = r$ — genau der lokale Flächenfaktor!',
            formulaLatex: '\\det(J) = \\det\\begin{pmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{pmatrix} = r',
          },
        ],
      },
      {
        id: 'la-det-derivation',
        type: 'derivation',
        title: 'Geometrische Herleitung von ad − bc',
        goalLatex: 'A_{\\text{Parallelogramm}} = a\\cdot d - b\\cdot c',
        intro:
          'Wir legen ein großes achsenparalleles Rechteck um das Parallelogramm und ziehen die einfachen äußeren Dreiecke und Eckrechtecke sauber ab.',
        steps: [
          {
            id: 'la-det-s0',
            title: 'Umschriebenes Rechteck aufstellen',
            formulaLatex: 'A_{\\text{Rechteck}} = (a + b)\\cdot(c + d) = a c + a d + b c + b d',
            ruleTag: 'Flächen-Additivität',
            whyDetail:
              'Für $\\vec{v}_1 = \\binom{a}{c}$ und $\\vec{v}_2 = \\binom{b}{d}$ im 1. Quadranten (mit $\\vec{v}_2$ links von $\\vec{v}_1$) hat der äußerste Eckpunkt $\\vec{v}_1 + \\vec{v}_2$ die Koordinaten $(a+b, c+d)$.',
            highlightAction: 'expand',
            animation: {
              scene: 'la-determinant-area',
              params: { stage: 0 },
              controls: [
                { id: 'a', label: 'a', min: 0.5, max: 3.5, step: 0.5, defaultValue: 2.5 },
                { id: 'c', label: 'c', min: 0.0, max: 2.5, step: 0.5, defaultValue: 0.5 },
                { id: 'b', label: 'b', min: 0.0, max: 3.0, step: 0.5, defaultValue: 1.0 },
                { id: 'd', label: 'd', min: 0.5, max: 3.0, step: 0.5, defaultValue: 2.0 },
              ],
            },
          },
          {
            id: 'la-det-s1',
            title: 'Die 6 weißen/orangen Randstücke abziehen',
            formulaLatex: 'A_{\\text{Rand}} = 2\\cdot\\left(\\dfrac{1}{2}a c\\right) + 2\\cdot\\left(\\dfrac{1}{2}b d\\right) + 2\\cdot(b c) = a c + b d + 2 b c',
            ruleTag: 'Dreiecks- & Rechteckflächen',
            whyDetail:
              'Rund um das Parallelogramm liegen genau 2 kongruente Dreiecke mit Katheten $(a, c)$, 2 kongruente Dreiecke mit Katheten $(b, d)$ sowie 2 kleine Eckrechtecke der Größe $b\\times c$.',
            highlightAction: 'expand',
            checkpoint: {
              prompt: 'Warum taucht das Produkt $b\\cdot c$ gleich **zweimal** im Rand auf?',
              options: [
                { id: 'two', labelText: 'Es gibt zwei kongruente Eckrechtecke (oben links und unten rechts).' },
                { id: 'half', labelText: 'Weil ein Dreieck die Fläche 2bc hat.' },
                { id: 'err', labelText: 'Das ist ein Tippfehler — es taucht nur einmal auf.' },
              ],
              correctOptionId: 'two',
              explanation:
                'Genau! Oben links (über $\\vec{v}_2$) und unten rechts (neben $\\vec{v}_1$) bleibt jeweils ein kleines Rechteck der Fläche $b\\cdot c$ stehen.',
            },
            animation: {
              scene: 'la-determinant-area',
              params: { stage: 1 },
            },
          },
          {
            id: 'la-det-s2',
            title: 'Differenz bilden & Terme kürzen',
            formulaLatex: 'A_{\\text{Para}} = (a c + a d + b c + b d) - (a c + b d + 2 b c) = a\\cdot d - b\\cdot c',
            ruleTag: 'Kürzen',
            whyDetail:
              'Sowohl $ac$ als auch $bd$ heben sich vollständig weg, und aus $+bc - 2bc$ bleibt exakt $-bc$. Übrig bleibt die Determinante $ad - bc$!',
            highlightAction: 'cancel',
            animation: {
              scene: 'la-determinant-area',
              params: { stage: 2 },
            },
          },
          {
            id: 'la-det-s3',
            title: 'Orientierung: Spaltentausch dreht das Vorzeichen',
            formulaLatex: '\\det\\!\\begin{pmatrix} b & a \\\\ d & c \\end{pmatrix} = b\\cdot c - a\\cdot d = -\\det(A)',
            ruleTag: 'Orientierung',
            whyDetail:
              'Vertauscht man $\\vec{v}_1$ und $\\vec{v}_2$, liegt $\\vec{v}_2$ nun rechts von $\\vec{v}_1$ — die Ebene wurde gespiegelt! Genau deshalb dreht die Determinante ihr Vorzeichen um.',
            highlightAction: 'substitute',
            animation: {
              scene: 'la-determinant-area',
              params: { stage: 3 },
            },
          },
        ],
      },
      {
        id: 'la-det-resolution',
        type: 'resolution',
        title: 'Auflösung: Fläche + Orientierung in einer Zahl',
        recapProblem: 'Was steckt hinter $ad - bc$ und dem Farbwechsel von grün nach rot?',
        solutionStepsLatex: [
          '\\det(A) = a\\cdot d - b\\cdot c',
          '\\det(A\\cdot B) = \\det(A)\\cdot\\det(B)',
        ],
        finalAnswer: '$|\\det(A)|$ ist der Flächenfaktor, das Vorzeichen misst die Orientierung der Ebene.',
        takeaway: 'Sobald du $\\det(A) = 0$ siehst, weißt du sofort: Die Fläche schrumpft auf $0$ — die Matrix ist nicht invertierbar!',
        animation: {
          scene: 'la-determinant-area',
          params: { stage: 2 },
        },
      },
      {
        id: 'la-det-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Determinante berechnen',
        prompt: 'Berechne $\\det\\!\\begin{pmatrix} 3 & 2 \\\\ 1 & 4 \\end{pmatrix}$:',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '10', latex: '10' },
            { id: '14', latex: '14' },
            { id: 'neg10', latex: '-10' },
            { id: '5', latex: '5' },
          ],
          correctOptionId: '10',
        },
        hint: 'Hauptdiagonale minus Nebendiagonale: $3\\cdot 4 - 2\\cdot 1$.',
        solutionExplanation: '$\\det(A) = 3\\cdot 4 - 2\\cdot 1 = 12 - 2 = 10$. Jede Fläche wird verzehnfacht.',
      },
      {
        id: 'la-det-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Verkettung zweier Abbildungen',
        prompt: 'Matrix $B$ verdreifacht alle Flächen ($\\det B = 3$), Matrix $A$ spiegelt und verdoppelt ($\\det A = -2$). Welchen Flächenfaktor hat $A\\cdot B$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'm6', latex: '-6' },
            { id: '1', latex: '1' },
            { id: '6', latex: '6' },
          ],
          correctOptionId: 'm6',
        },
        hint: 'Flächenfaktoren multiplizieren sich hintereinander: $\\det(AB) = \\det(A)\\cdot\\det(B)$.',
        solutionExplanation: '$\\det(AB) = (-2)\\cdot 3 = -6$: Flächen werden versechsfacht und die Orientierung wird umgekehrt.',
      },
      {
        id: 'la-det-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Singuläre Matrix (det = 0)',
        prompt: 'Für welchen Wert von $k$ ist $A = \\begin{pmatrix} 2 & k \\\\ 3 & 6 \\end{pmatrix}$ **nicht invertierbar** (Fläche kollabiert auf $0$)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '4', latex: 'k = 4' },
            { id: '9', latex: 'k = 9' },
            { id: '0', latex: 'k = 0' },
            { id: 'neg4', latex: 'k = -4' },
          ],
          correctOptionId: '4',
        },
        hint: 'Setze $\\det(A) = 2\\cdot 6 - 3k = 0$.',
        solutionExplanation: '$12 - 3k = 0 \\implies k = 4$. Dann ist Spalte 2 exakt das Doppelte von Spalte 1!',
      },
      {
        id: 'la-det-summary',
        type: 'summary',
        title: 'Merksatz: Determinante',
        keyTakeaways: [
          '$\\det\\begin{pmatrix}a & b\\\\ c & d\\end{pmatrix} = a\\cdot d - b\\cdot c$ ist die orientierte Fläche des Spalten-Parallelogramms.',
          '$\\det(A) < 0$ bedeutet Orientierungsumkehr (Spiegelung); $\\det(A) = 0$ bedeutet Dimensionskollaps (nicht invertierbar).',
          'Bei Verkettungen multiplizieren sich die Faktoren: $\\det(AB) = \\det(A)\\cdot\\det(B)$.',
        ],
        keyFormulasLatex: [
          { label: '2×2-Determinante', latex: '\\det\\!\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = a\\cdot d - b\\cdot c' },
          { label: 'Multiplikativität', latex: '\\det(A\\cdot B) = \\det(A)\\cdot\\det(B)' },
        ],
        pitfallWarning:
          'Achtung: $\\det(A + B) \\neq \\det(A) + \\det(B)$! Die Determinante ist multiplikativ, aber **nicht** additiv.',
      },
    ],
  },
];
