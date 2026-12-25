import type { Lesson } from '@/types/lesson';

export const LINALG_WAVE2_LESSONS: Lesson[] = [
  // =========================================================================
  // 4. KREUZPRODUKT & SPATPRODUKT
  // =========================================================================
  {
    id: 'la-04-cross-product',
    courseId: 'linalg',
    moduleId: 'la-m1-vectors',
    order: 4,
    title: 'Kreuzprodukt & Spatprodukt',
    subtitle: 'Senkrechter 3D-Vektor, Parallelogrammfläche und orientiertes Raumvolumen',
    estimatedMinutes: 6,
    concepts: ['Kreuzprodukt & Rechte-Hand-Regel', 'Spatprodukt = 3D-Volumen'],
    keywords: ['Kreuzprodukt', 'Spatprodukt', 'Volumen', 'Normalenvektor', 'Antikommutativ'],
    cards: [
      {
        id: 'la-cross-problem',
        type: 'problem',
        badge: '3D-Geometrie',
        title: 'Ein Pfeil, der Fläche und Richtung zugleich trägt',
        story:
          'Ziehe im 3D-Raum den Winkel $\\theta$ zwischen $\\vec{a}$ und $\\vec{b}$. Der orange Pfeil $\\vec{a}\\times\\vec{b}$ steht immer exakt senkrecht auf der Ebene — und sobald $\\theta$ negativ wird, kippt er nach unten!',
        question:
          'Wie leitet man die scheinbar komplizierte Koordinatenformel von $\\vec{a}\\times\\vec{b}$ her — und warum gilt $\\|\\vec{a}\\times\\vec{b}\\| = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot|\\sin\\theta|$?',
        animation: {
          scene: 'la-cross-product-3d',
          controls: [
            { id: 'theta', label: 'Winkel θ (rad)', min: -2.6, max: 2.6, step: 0.1, defaultValue: 1.05 },
          ],
        },
      },
      {
        id: 'la-cross-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Das Kreuzprodukt im ℝ³',
        explanation:
          'Im Gegensatz zum Skalarprodukt liefert das Kreuzprodukt zweier 3D-Vektoren wieder einen **Vektor**, der senkrecht auf beiden steht und dessen Länge gleich der Fläche des aufgespannten Parallelogramms ist.',
        formulaLatex: '\\vec{a}\\times\\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}, \\qquad \\|\\vec{a}\\times\\vec{b}\\| = \\|\\vec{a}\\|\\|\\vec{b}\\|\\sin\\theta',
        prerequisites: ['Orientierung'],
        sideCards: [
          {
            id: 'la-cross-triple',
            tabLabel: 'Spatprodukt',
            kind: 'deep-dive',
            title: 'Spatprodukt = orientiertes 3D-Volumen',
            body: 'Multipliziert man $\\vec{a}\\times\\vec{b}$ skalar mit einem dritten Vektor $\\vec{c}$, erhält man $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = \\text{Grundfläche}\\cdot\\text{Höhe} = \\det(\\vec{a}, \\vec{b}, \\vec{c})$ — exakt das orientierte Volumen des aufgespannten Spats!',
            formulaLatex: 'V_{\\text{Spat}} = |(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}| = |\\det(\\vec{a}, \\vec{b}, \\vec{c})|',
          },
        ],
      },
      {
        id: 'la-cross-derivation',
        type: 'derivation',
        title: 'Herleitung über Determinante & Lagrange-Identität',
        goalLatex: '\\|\\vec{a}\\times\\vec{b}\\|^2 = \\|\\vec{a}\\|^2\\|\\vec{b}\\|^2\\sin^2\\theta',
        intro:
          'Zuerst prüfen wir die Orthogonalität der Koordinatenformel, dann beweisen wir die Flächenformel über die Lagrange-Identität!',
        steps: [
          {
            id: 'la-cross-s0',
            title: 'Orthogonalität prüfen: (a × b) · a = 0',
            formulaLatex: '(\\vec{a}\\times\\vec{b})\\cdot\\vec{a} = a_1(a_2 b_3 - a_3 b_2) + a_2(a_3 b_1 - a_1 b_3) + a_3(a_1 b_2 - a_2 b_1) = 0',
            ruleTag: 'Kürzen',
            whyDetail:
              'Beim Ausmultiplizieren heben sich alle 6 Produkte paarweise exakt weg ($a_1 a_2 b_3 - a_1 a_2 b_3 = 0$ usw.). Analog gilt $(\\vec{a}\\times\\vec{b})\\cdot\\vec{b} = 0$.',
            highlightAction: 'cancel',
            animation: { scene: 'la-cross-product-3d' },
          },
          {
            id: 'la-cross-s1',
            title: 'Lagrange-Identität (Quadrat der Länge)',
            formulaLatex: '\\|\\vec{a}\\times\\vec{b}\\|^2 + (\\vec{a}\\cdot\\vec{b})^2 = (a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2) = \\|\\vec{a}\\|^2\\|\\vec{b}\\|^2',
            ruleTag: 'Binomische Formel',
            whyDetail:
              'Multipliziert man $(a_2 b_3 - a_3 b_2)^2 + (a_3 b_1 - a_1 b_3)^2 + (a_1 b_2 - a_2 b_1)^2$ aus und addiert $(a_1 b_1 + a_2 b_2 + a_3 b_3)^2$, kürzen sich alle Mischterme exakt weg!',
            highlightAction: 'expand',
            checkpoint: {
              prompt: 'Was entsteht, wenn wir $(\\vec{a}\\cdot\\vec{b})^2 = \\|\\vec{a}\\|^2\\|\\vec{b}\\|^2\\cos^2\\theta$ auf die rechte Seite bringen?',
              options: [
                { id: 'sin2', labelLatex: '\\|\\vec{a}\\|^2\\|\\vec{b}\\|^2(1 - \\cos^2\\theta) = \\|\\vec{a}\\|^2\\|\\vec{b}\\|^2\\sin^2\\theta' },
                { id: 'tan2', labelLatex: '\\|\\vec{a}\\|^2\\|\\vec{b}\\|^2\\tan^2\\theta' },
              ],
              correctOptionId: 'sin2',
              explanation: 'Mit dem trigonometrischen Pythagoras $1 - \\cos^2\\theta = \\sin^2\\theta$ folgt direkt die Flächenformel!',
            },
            animation: { scene: 'la-cross-product-3d' },
          },
          {
            id: 'la-cross-s2',
            title: 'Wurzel ziehen → Parallelogrammfläche',
            formulaLatex: '\\|\\vec{a}\\times\\vec{b}\\| = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\sin\\theta = A_{\\text{Parallelogramm}}',
            ruleTag: 'Trigonometrischer Pythagoras',
            whyDetail:
              'Da für $0 \\le \\theta \\le \\pi$ gilt $\\sin\\theta \\ge 0$, ist die Länge des Kreuzprodukts exakt Grundseite $\\|\\vec{a}\\|$ mal Höhe $\\|\\vec{b}\\|\\sin\\theta$.',
            highlightAction: 'substitute',
            animation: { scene: 'la-cross-product-3d' },
          },
        ],
      },
      {
        id: 'la-cross-resolution',
        type: 'resolution',
        title: 'Auflösung: Fläche + Normalenrichtung in einem Vektor',
        recapProblem: 'Was misst $\\vec{a}\\times\\vec{b}$ in 3D?',
        solutionStepsLatex: [
          '(\\vec{a}\\times\\vec{b}) \\perp \\vec{a}, \\; (\\vec{a}\\times\\vec{b}) \\perp \\vec{b}',
          '\\|\\vec{a}\\times\\vec{b}\\| = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\sin\\theta',
        ],
        finalAnswer: 'Richtung = senkrecht (Rechte-Hand-Regel), Länge = Fläche des Parallelogramms.',
        takeaway: 'Vertauscht man die Reihenfolge, dreht sich der Pfeil um: $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$.',
        animation: { scene: 'la-cross-product-3d' },
      },
      {
        id: 'la-cross-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Standardbasis-Kreuzprodukt',
        prompt: 'Was ergibt $\\vec{e}_1 \\times \\vec{e}_2 = \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix} \\times \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'e3', latex: '\\vec{e}_3 = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}' },
            { id: 'me3', latex: '-\\vec{e}_3 = \\begin{pmatrix} 0 \\\\ 0 \\\\ -1 \\end{pmatrix}' },
            { id: 'zero', latex: '\\vec{0}' },
          ],
          correctOptionId: 'e3',
        },
        hint: 'Rechte-Hand-Regel: Zeigefinger $+x$, Mittelfinger $+y$ → Daumen zeigt in Richtung $+z$.',
        solutionExplanation: 'Die dritte Komponente ist $1\\cdot 1 - 0\\cdot 0 = 1$, die anderen beiden sind $0$ → $\\vec{e}_3$.',
      },
      {
        id: 'la-cross-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Antikommutativität',
        prompt: 'Wie hängt $\\vec{b}\\times\\vec{a}$ mit $\\vec{a}\\times\\vec{b}$ zusammen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'neg', latex: '\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})' },
            { id: 'eq', latex: '\\vec{b}\\times\\vec{a} = \\vec{a}\\times\\vec{b}' },
          ],
          correctOptionId: 'neg',
        },
        hint: 'Dreht man $\\theta$ zu $-\\theta$, wechselt $\\sin\\theta$ das Vorzeichen.',
        solutionExplanation: 'Das Kreuzprodukt ist **antikommutativ**: Vertauschen dreht die Orientierung (den Pfeil) genau um.',
      },
      {
        id: 'la-cross-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Wann ist a × b = 0?',
        prompt: 'Wann ergibt das Kreuzprodukt zweier Vektoren den Nullvektor $\\vec{0}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'par', text: 'Genau dann, wenn a und b parallel (kollinear) sind oder einer der Nullvektor ist.' },
            { id: 'perp', text: 'Genau dann, wenn a und b senkrecht aufeinander stehen.' },
          ],
          correctOptionId: 'par',
        },
        hint: 'Wann wird $\\sin\\theta = 0$ (Parallelogrammfläche $= 0$)?',
        solutionExplanation: '$\\sin\\theta = 0 \\iff \\theta = 0^\\circ$ oder $180^\\circ$ — also parallele Vektoren! (Bei $90^\\circ$ ist das Kreuzprodukt maximal, das *Skalarprodukt* ist dort $0$!)',
      },
      {
        id: 'la-cross-summary',
        type: 'summary',
        title: 'Merksatz: Kreuz- & Spatprodukt',
        keyTakeaways: [
          '$\\vec{a}\\times\\vec{b}$ steht senkrecht auf $\\vec{a}$ und $\\vec{b}$ und hat die Länge der Parallelogrammfläche.',
          'Antikommutativ: $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$, und $\\vec{a}\\times\\vec{a} = \\vec{0}$.',
          'Das Spatprodukt $|(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|$ ist das Volumen des 3D-Spats.',
        ],
        keyFormulasLatex: [
          { label: 'Fläche', latex: '\\|\\vec{a}\\times\\vec{b}\\| = \\|\\vec{a}\\|\\cdot\\|\\vec{b}\\|\\cdot\\sin\\theta' },
          { label: 'Volumen', latex: 'V = |(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|' },
        ],
        pitfallWarning:
          'Das Kreuzprodukt ist **nur im $\\mathbb{R}^3$** (und $\\mathbb{R}^7$) definiert und ist **nicht assoziativ**: $(\\vec{a}\\times\\vec{b})\\times\\vec{c} \\neq \\vec{a}\\times(\\vec{b}\\times\\vec{c})$!',
      },
    ],
  },

  // =========================================================================
  // 5. GERADEN, EBENEN & HESSESCHE NORMALFORM
  // =========================================================================
  {
    id: 'la-05-lines-planes',
    courseId: 'linalg',
    moduleId: 'la-m1-vectors',
    order: 5,
    title: 'Ebenen & Hessesche Normalform',
    subtitle: 'Wie ein einziger Normalenvektor eine Ebene beschreibt und sofort jeden Lotabstand liefert',
    estimatedMinutes: 5,
    concepts: ['Normalenform einer Ebene', 'Hessesche Normalform (Lotabstand)'],
    keywords: ['Ebene', 'Normalenform', 'Hessesche Normalform', 'Abstand', 'Projektion'],
    cards: [
      {
        id: 'la-plane-problem',
        type: 'problem',
        badge: 'Abstand in 1 Zeile',
        title: 'Der kürzeste Weg zur Ebene',
        story:
          'Ziehe Punkt $Q$ frei über die grüne Ebene $E$ mit Einheitsnormalenvektor $\\vec{n}_0$. Der orange Lotabstand $d$ wird live über ein einziges Skalarprodukt berechnet!',
        question:
          'Wie entsteht aus der Ebenengleichung $\\vec{n}\\cdot(\\vec{x}-\\vec{p}) = 0$ die blitzschnelle Abstandsformel $d(Q, E) = \\dfrac{|\\vec{n}\\cdot(\\vec{q}-\\vec{p})|}{\\|\\vec{n}\\|}$?',
        animation: {
          scene: 'la-plane-distance',
          controls: [
            { id: 'qx', label: 'Q (x)', min: -2.2, max: 3.2, step: 0.1, defaultValue: 2.0 },
            { id: 'qy', label: 'Q (y)', min: -1.2, max: 3.2, step: 0.1, defaultValue: 2.2 },
          ],
        },
      },
      {
        id: 'la-plane-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Normalenform & Hessesche Normalform',
        explanation:
          'Alle Punkte $\\vec{x}$ einer Ebene $E$ durch den Stützpunkt $P$ zeichnen sich dadurch aus, dass der Verbindungsvektor $\\vec{x}-\\vec{p}$ senkrecht auf dem Normalenvektor $\\vec{n}$ steht. Normiert man $\\vec{n}$ auf Länge $1$ ($\\vec{n}_0 = \\dfrac{\\vec{n}}{\\|\\vec{n}\\|}$), erhält man die **Hessesche Normalform**.',
        formulaLatex: 'E:\\; \\vec{n}\\cdot(\\vec{x} - \\vec{p}) = 0, \\qquad d(Q, E) = \\left|\\vec{n}_0\\cdot(\\vec{q} - \\vec{p})\\right| = \\dfrac{|\\vec{n}\\cdot(\\vec{q} - \\vec{p})|}{\\|\\vec{n}\\|}',
        prerequisites: ['Kosinussatz'],
      },
      {
        id: 'la-plane-derivation',
        type: 'derivation',
        title: 'Herleitung der Hesseschen Abstandsformel',
        goalLatex: 'd(Q, E) = \\dfrac{|\\vec{n}\\cdot(\\vec{q} - \\vec{p})|}{\\|\\vec{n}\\|}',
        intro:
          'Der Lotabstand von $Q$ zur Ebene ist nichts anderes als die Länge der orthogonalen Projektion des Verbindungsvektors $\\vec{q}-\\vec{p}$ auf die Normale $\\vec{n}$!',
        steps: [
          {
            id: 'la-plane-s0',
            title: 'Verbindungsvektor in Ebenen- und Lotanteil zerlegen',
            formulaLatex: '\\vec{q} - \\vec{p} = (\\vec{f} - \\vec{p}) + (\\vec{q} - \\vec{f})',
            ruleTag: 'Vektor-Addition',
            whyDetail:
              'Sei $F$ der Lotfußpunkt von $Q$ auf der Ebene $E$. Dann liegt $\\vec{f}-\\vec{p}$ komplett **in** der Ebene (also senkrecht zu $\\vec{n}$), und $\\vec{q}-\\vec{f} = \\pm d\\cdot\\vec{n}_0$ steht exakt senkrecht auf der Ebene.',
            highlightAction: 'expand',
            animation: { scene: 'la-plane-distance' },
          },
          {
            id: 'la-plane-s1',
            title: 'Skalarprodukt mit der Einheitsnormalen n₀ bilden',
            formulaLatex: '\\vec{n}_0\\cdot(\\vec{q} - \\vec{p}) = \\underbrace{\\vec{n}_0\\cdot(\\vec{f} - \\vec{p})}_{=\\,0} + \\vec{n}_0\\cdot(\\pm d\\cdot\\vec{n}_0)',
            ruleTag: 'Orthogonalität',
            whyDetail:
              'Weil $\\vec{f}-\\vec{p} \\perp \\vec{n}_0$ gilt, fällt der gesamte unbekannte Ebenenanteil spurlos weg — wir müssen den Lotfußpunkt $F$ gar nicht erst berechnen!',
            highlightAction: 'cancel',
            checkpoint: {
              prompt: 'Welchen Wert hat $\\vec{n}_0\\cdot\\vec{n}_0 = \\|\\vec{n}_0\\|^2$?',
              options: [
                { id: '1', labelLatex: '1 \\text{ (Einheitsvektor)}' },
                { id: '0', labelLatex: '0' },
                { id: 'n', labelLatex: '\\|\\vec{n}\\|' },
              ],
              correctOptionId: '1',
              explanation: 'Da $\\vec{n}_0 = \\dfrac{\\vec{n}}{\\|\\vec{n}\\|}$ die Länge $1$ hat, gilt $\\vec{n}_0\\cdot\\vec{n}_0 = 1$!',
            },
            animation: { scene: 'la-plane-distance' },
          },
          {
            id: 'la-plane-s2',
            title: 'Betrag nehmen & n₀ einsetzen',
            formulaLatex: 'd = |\\vec{n}_0\\cdot(\\vec{q} - \\vec{p})| = \\dfrac{|\\vec{n}\\cdot(\\vec{q} - \\vec{p})|}{\\|\\vec{n}\\|}',
            ruleTag: 'Hessesche Normalform',
            whyDetail:
              'Der Betrag entfernt das Vorzeichen (welches anzeigt, auf welcher Seite der Ebene $Q$ liegt).',
            highlightAction: 'substitute',
            animation: { scene: 'la-plane-distance' },
          },
        ],
      },
      {
        id: 'la-plane-resolution',
        type: 'resolution',
        title: 'Auflösung: Kein Lotfußpunkt nötig',
        recapProblem: 'Warum reicht ein einziges Skalarprodukt für den Ebenenabstand?',
        solutionStepsLatex: [
          'd(Q, E) = \\dfrac{|n_1 q_1 + n_2 q_2 + n_3 q_3 - c|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}',
        ],
        finalAnswer: 'Das Skalarprodukt mit $\\vec{n}_0$ filtert automatisch nur die zur Ebene senkrechte Komponente heraus.',
        takeaway: 'Einfach Punkt $Q$ in die Koordinatenform einsetzen, Betrag nehmen und durch $\\|\\vec{n}\\|$ teilen!',
        animation: { scene: 'la-plane-distance' },
      },
      {
        id: 'la-plane-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Abstand zur Ebene berechnen',
        prompt: 'Berechne den Abstand von $Q(3|4|0)$ zur Ebene $E: 3x_1 + 4x_2 - 5 = 0$.',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '4', latex: '4' },
            { id: '20', latex: '20' },
            { id: '5', latex: '5' },
          ],
          correctOptionId: '4',
        },
        hint: 'Zähler: $|3\\cdot 3 + 4\\cdot 4 - 5| = 20$. Nenner: $\\|\\vec{n}\\| = \\sqrt{3^2 + 4^2} = 5$.',
        solutionExplanation: '$d = \\dfrac{|9 + 16 - 5|}{5} = \\dfrac{20}{5} = 4$.',
      },
      {
        id: 'la-plane-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Bedeutung des Vorzeichens vor dem Betrag',
        prompt: 'Was verrät das Vorzeichen von $\\vec{n}_0\\cdot(\\vec{q}-\\vec{p})$ **ohne** Betragsstriche?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'side', text: 'Auf welcher Seite der Ebene der Punkt Q liegt (in Richtung n₀ oder entgegengesetzt).' },
            { id: 'angle', text: 'Den Winkel der Ebene zur x-Achse.' },
          ],
          correctOptionId: 'side',
        },
        hint: 'Genau dieses Vorzeichen war auch der Schlüssel im Edge-Case des Satzes von Viviani!',
        solutionExplanation: 'Positiv = Halbraum in Richtung $\\vec{n}_0$, negativ = gegenüberliegender Halbraum, $0$ = direkt auf der Ebene.',
      },
      {
        id: 'la-plane-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Vergessene Normierung',
        prompt: 'Jemand schreibt für $E: 2x + 2y + z = 3$ einfach $d = |2q_1 + 2q_2 + q_3 - 3|$. Um welchen Faktor ist dieses Ergebnis falsch?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '3', text: 'Um den Faktor ‖n‖ = √(4 + 4 + 1) = 3 zu groß!' },
            { id: '9', text: 'Um den Faktor 9 zu groß.' },
            { id: 'ok', text: 'Gar nicht falsch — man muss nicht teilen.' },
          ],
          correctOptionId: '3',
        },
        hint: 'Berechne $\\|\\vec{n}\\| = \\sqrt{2^2 + 2^2 + 1^2}$.',
        solutionExplanation: 'Ohne Division durch $\\|\\vec{n}\\| = 3$ erhält man genau das 3-Fache des wahren Abstands.',
      },
      {
        id: 'la-plane-summary',
        type: 'summary',
        title: 'Merksatz: Hessesche Normalform',
        keyTakeaways: [
          'Normalenform einer Ebene: $\\vec{n}\\cdot(\\vec{x}-\\vec{p}) = 0$.',
          'Hessesche Abstandsformel: $d(Q, E) = \\dfrac{|\\vec{n}\\cdot(\\vec{q}-\\vec{p})|}{\\|\\vec{n}\\|}$.',
        ],
        keyFormulasLatex: [
          { label: 'Hessesche Normalform', latex: 'd(Q, E) = \\dfrac{|\\vec{n}\\cdot(\\vec{q} - \\vec{p})|}{\\|\\vec{n}\\|}' },
        ],
        pitfallWarning:
          'Immer zuerst alle Terme auf **eine Seite** bringen ($n_1 x_1 + n_2 x_2 + n_3 x_3 - c = 0$) und durch $\\|\\vec{n}\\|$ teilen!',
      },
    ],
  },

  // =========================================================================
  // 6. MATRIXMULTIPLIKATION ALS VERKETTUNG
  // =========================================================================
  {
    id: 'la-06-matrix-mult',
    courseId: 'linalg',
    moduleId: 'la-m2-matrices',
    order: 6,
    title: 'Matrixmultiplikation als Verkettung',
    subtitle: 'Warum AB nicht kommutativ ist und wie „erst B, dann A“ die Rechenregel erzwingt',
    estimatedMinutes: 5,
    concepts: ['Verkettung linearer Abbildungen (A ∘ B)', 'Nicht-Kommutativität AB ≠ BA'],
    keywords: ['Matrixmultiplikation', 'Verkettung', 'Komposition', 'nicht kommutativ', 'Drehung', 'Scherung'],
    cards: [
      {
        id: 'la-mult-problem',
        type: 'problem',
        badge: 'Reihenfolge zählt!',
        title: 'Erst scheren, dann drehen ≠ Erst drehen, dann scheren',
        story:
          'Ziehe im Canvas an Scherung $k$ und Drehwinkel $\\theta$. Das blaue Parallelogramm zeigt $R\\cdot S$ (erst scheren, dann drehen), das orange $S\\cdot R$ (umgekehrt)!',
        question:
          'Warum funktioniert die Matrixmultiplikation genau so wie sie definiert ist — und warum gilt im Allgemeinen $A\\cdot B \\neq B\\cdot A$?',
        animation: {
          scene: 'la-matrix-compose',
          controls: [
            { id: 'k', label: 'Scherung k', min: -1.8, max: 1.8, step: 0.2, defaultValue: 1.0 },
            { id: 'theta', label: 'Drehwinkel θ (rad)', min: 0, max: 3.14, step: 0.15, defaultValue: 1.57 },
          ],
        },
      },
      {
        id: 'la-mult-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Produkt von Matrizen = Hintereinanderausführung',
        explanation:
          'Das Matrixprodukt $C = A\\cdot B$ ist genau die eine Matrix, die denselben Effekt hat, als würde man **zuerst $B$** und **danach $A$** auf jeden Vektor $\\vec{x}$ anwenden (wie bei $f(g(x))$ von rechts nach links!).',
        formulaLatex: '(A\\cdot B)\\vec{x} = A\\big(B\\vec{x}\\big) \\;\\Longrightarrow\\; A\\cdot B = \\Big(\\; A\\vec{b}_1 \\;\\Big|\\; A\\vec{b}_2 \\;\\Big)',
        prerequisites: ['Linearität', 'Basisvektoren'],
      },
      {
        id: 'la-mult-derivation',
        type: 'derivation',
        title: 'Herleitung der Multiplikationsregel',
        goalLatex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} e & f \\\\ g & h \\end{pmatrix} = \\begin{pmatrix} ae+bg & af+bh \\\\ ce+dg & cf+dh \\end{pmatrix}',
        intro:
          'Wir verfolgen einfach, wohin die beiden Einheitsvektoren $\\vec{e}_1$ und $\\vec{e}_2$ wandern, wenn sie nacheinander durch $B$ und $A$ laufen!',
        steps: [
          {
            id: 'la-mult-s0',
            title: 'Spalte 1 von AB = Bild von e₁ nach B und dann A',
            formulaLatex: '(A\\cdot B)\\vec{e}_1 = A(B\\vec{e}_1) = A\\begin{pmatrix} e \\\\ g \\end{pmatrix} = \\begin{pmatrix} ae + bg \\\\ ce + dg \\end{pmatrix}',
            ruleTag: 'Basisvektoren',
            whyDetail:
              '$B$ schickt $\\vec{e}_1$ auf seine 1. Spalte $\\binom{e}{g}$. Danach wendet $A$ das Matrix-Vektor-Produkt darauf an → das ist exakt die 1. Spalte von $AB$!',
            highlightAction: 'expand',
            animation: { scene: 'la-matrix-compose' },
          },
          {
            id: 'la-mult-s1',
            title: 'Spalte 2 von AB = Bild von e₂ nach B und dann A',
            formulaLatex: '(A\\cdot B)\\vec{e}_2 = A(B\\vec{e}_2) = A\\begin{pmatrix} f \\\\ h \\end{pmatrix} = \\begin{pmatrix} af + bh \\\\ cf + dh \\end{pmatrix}',
            ruleTag: 'Spalten-Kombination',
            whyDetail:
              'Genauso wandert $\\vec{e}_2$ zuerst auf die 2. Spalte $\\binom{f}{h}$ von $B$ und wird dann mit $A$ abgebildet → 2. Spalte von $AB$.',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Bei $(A\\cdot B)\\vec{x}$: Welche Matrix wird **zuerst** auf $\\vec{x}$ angewendet?',
              options: [
                { id: 'b', labelText: 'B (die rechte Matrix, genau wie bei f(g(x))).' },
                { id: 'a', labelText: 'A (die linke Matrix).' },
              ],
              correctOptionId: 'b',
              explanation: 'Genau! $(A\\cdot B)\\vec{x} = A(B\\vec{x})$ liest man wie Funktionsverkettungen von rechts nach links.',
            },
            animation: { scene: 'la-matrix-compose' },
          },
          {
            id: 'la-mult-s2',
            title: 'Konkretes Gegenbeispiel: R₉₀ · S ≠ S · R₉₀',
            formulaLatex: '\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix} \\neq \\begin{pmatrix} 1 & -1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}',
            ruleTag: 'Gegenbeispiel',
            whyDetail:
              'Bereits eine $90^\\circ$-Drehung und eine einfache Scherung liefern in umgekehrter Reihenfolge komplett verschiedene Matrizen!',
            highlightAction: 'cancel',
            animation: { scene: 'la-matrix-compose' },
          },
        ],
      },
      {
        id: 'la-mult-resolution',
        type: 'resolution',
        title: 'Auflösung: Verkettung erklärt alles',
        recapProblem: 'Warum ist Matrixmultiplikation nicht kommutativ?',
        solutionStepsLatex: [
          'A\\cdot B = (A\\vec{b}_1 \\mid A\\vec{b}_2)',
          'R_{90^\\circ}\\cdot S \\neq S\\cdot R_{90^\\circ}',
        ],
        finalAnswer: 'Transformationen im Raum hängen von der Reihenfolge ab — genau wie „Socken anziehen, dann Schuhe“ ≠ „Schuhe, dann Socken“.',
        takeaway: 'Matrixmultiplikation ist assoziativ $(AB)C = A(BC)$, aber im Allgemeinen NICHT kommutativ!',
        animation: { scene: 'la-matrix-compose' },
      },
      {
        id: 'la-mult-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Produkt berechnen',
        prompt: 'Berechne $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$:',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ok', latex: '\\begin{pmatrix} 4 & 6 \\\\ 1 & 3 \\end{pmatrix}' },
            { id: 'w1', latex: '\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}' },
            { id: 'w2', latex: '\\begin{pmatrix} 2 & 6 \\\\ 1 & 3 \\end{pmatrix}' },
          ],
          correctOptionId: 'ok',
        },
        hint: 'Eintrag oben links: $1\\cdot 2 + 2\\cdot 1 = 4$; oben rechts: $1\\cdot 0 + 2\\cdot 3 = 6$.',
        solutionExplanation: 'Ergebnis ist $\\begin{pmatrix} 4 & 6 \\\\ 1 & 3 \\end{pmatrix}$.',
      },
      {
        id: 'la-mult-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Wann kommutieren zwei 2D-Drehungen?',
        prompt: 'Gilt für zwei 2D-Drehmatrizen $R_\\alpha\\cdot R_\\beta = R_\\beta\\cdot R_\\alpha$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'yes', text: 'Ja! In 2D addieren sich Drehwinkel einfach zu α + β = β + α.' },
            { id: 'no', text: 'Nein, auch 2D-Drehungen kommutieren nie.' },
          ],
          correctOptionId: 'yes',
        },
        hint: 'Erst um $30^\\circ$ und dann um $45^\\circ$ drehen ergibt insgesamt $75^\\circ$ — genau wie umgekehrt! (Achtung: In 3D kommutieren Drehungen um verschiedene Achsen NICHT mehr!)',
        solutionExplanation: 'In 2D kommutieren Drehungen um den Ursprung: $R_\\alpha R_\\beta = R_{\\alpha+\\beta} = R_\\beta R_\\alpha$.',
      },
      {
        id: 'la-mult-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Nullteiler bei Matrizen!',
        prompt: 'Bei Zahlen folgt aus $a\\cdot b = 0$ immer $a = 0$ oder $b = 0$. Gilt das auch für Matrizen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: 'Nein! Zwei Nicht-Nullmatrizen können als Produkt die Nullmatrix ergeben!' },
            { id: 'yes', text: 'Ja, das gilt immer.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Teste $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$ (Projektion auf x-Achse nach Projektion auf y-Achse!).',
        solutionExplanation: 'Projiziert $B$ alles auf die $y$-Achse und $A$ danach auf die $x$-Achse, landet die gesamte Ebene im Ursprung $\\vec{0}$ → $AB = 0$, obwohl $A \\neq 0$ und $B \\neq 0$!',
      },
      {
        id: 'la-mult-summary',
        type: 'summary',
        title: 'Merksatz: Matrixmultiplikation',
        keyTakeaways: [
          '$(A\\cdot B)\\vec{x} = A(B\\vec{x})$: zuerst $B$, dann $A$.',
          'Im Allgemeinen gilt $AB \\neq BA$, aber immer $(AB)C = A(BC)$.',
          'Selbst $AB = 0$ erlaubt $A \\neq 0$ und $B \\neq 0$ (Nullteiler!).',
        ],
        keyFormulasLatex: [
          { label: 'Spaltenregel', latex: 'A\\cdot B = \\big(A\\vec{b}_1 \\mid A\\vec{b}_2\\big)' },
        ],
        pitfallWarning:
          'Wegen $AB \\neq BA$ gilt bei Matrizen auch $(A + B)^2 = A^2 + AB + BA + B^2 \\neq A^2 + 2AB + B^2$!',
      },
    ],
  },

  // =========================================================================
  // 7. INVERSE MATRIX, KERN & RANG
  // =========================================================================
  {
    id: 'la-07-inverse-kernel',
    courseId: 'linalg',
    moduleId: 'la-m2-matrices',
    order: 7,
    title: 'Inverse Matrix, Kern & Rang',
    subtitle: 'Wann man eine Abbildung rückgängig machen kann — und was im Kern verschwindet',
    estimatedMinutes: 6,
    concepts: ['Inverse Matrix A⁻¹', 'Kern, Bild & Rang-Nullitäts-Satz'],
    keywords: ['Inverse Matrix', 'Kern', 'Rang', 'Rang-Nullitäts-Satz', 'LGS'],
    cards: [
      {
        id: 'la-inv-problem',
        type: 'problem',
        badge: 'Rückwärtsgang & Kollaps',
        title: 'Wohin verschwinden die Vektoren bei det = 0?',
        story:
          'Ziehe Parameter $b$ in $A = \\begin{pmatrix} 2 & b \\\\ 1 & 1 \\end{pmatrix}$ in Richtung $b = 2$. Sobald $\\det(A) = 0$ wird, klappt das Parallelogramm zusammen — und eine rote Gerade $\\ker(A)$ leuchtet auf!',
        question:
          'Wie berechnet man die Umkehrmatrix $A^{-1}$ exakt — und was bedeutet die rote Gerade $\\ker(A)$ für lineare Gleichungssysteme $A\\vec{x} = \\vec{y}$?',
        animation: {
          scene: 'la-inverse-kernel',
          controls: [
            { id: 'b', label: 'Eintrag b (Kollaps bei 2)', min: -1.5, max: 3.0, step: 0.1, defaultValue: 0.5 },
          ],
        },
      },
      {
        id: 'la-inv-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Inverse, Kern & Rang-Nullitäts-Satz',
        explanation:
          'Die **Inverse** $A^{-1}$ macht $A$ exakt rückgängig ($A^{-1}A = I$). Der **Kern** $\\ker(A) = \\{\\vec{x} : A\\vec{x} = \\vec{0}\\}$ sammelt alle Vektoren, die auf $\\vec{0}$ gequetscht werden. Die Dimension des Bildes heißt **Rang** $\\operatorname{rg}(A)$.',
        formulaLatex: 'A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}, \\qquad \\operatorname{rg}(A) + \\dim\\ker(A) = n',
        prerequisites: ['Singuläre Matrix'],
      },
      {
        id: 'la-inv-derivation',
        type: 'derivation',
        title: 'Herleitung der 2×2-Inversen',
        goalLatex: 'A\\cdot A^{-1} = I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}',
        intro:
          'Wir multiplizieren $A$ mit der Adjunkten $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ und sehen sofort, warum genau $\\det(A) = ad - bc$ im Nenner stehen muss!',
        steps: [
          {
            id: 'la-inv-s0',
            title: 'Adjunkte Matrix testen',
            formulaLatex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} = \\begin{pmatrix} ad - bc & -ab + ba \\\\ cd - dc & -cb + da \\end{pmatrix}',
            ruleTag: 'Spalten-Kombination',
            whyDetail:
              'Hauptdiagonale tauschen ($a \\leftrightarrow d$) und Nebendiagonale negieren ($-b, -c$) sorgt dafür, dass sich beide Nebendiagonaleinträge exakt zu $0$ wegkürzen!',
            highlightAction: 'expand',
            animation: { scene: 'la-inverse-kernel' },
          },
          {
            id: 'la-inv-s1',
            title: 'Determinante ausklammern',
            formulaLatex: '\\begin{pmatrix} ad - bc & 0 \\\\ 0 & ad - bc \\end{pmatrix} = (ad - bc)\\cdot\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\det(A)\\cdot I',
            ruleTag: 'Distributivgesetz',
            whyDetail:
              'Auf der Hauptdiagonale steht zweimal exakt die Determinante $ad - bc$.',
            highlightAction: 'factor',
            checkpoint: {
              prompt: 'Wann dürfen wir durch $\\det(A)$ dividieren, um $A^{-1}$ zu erhalten?',
              options: [
                { id: 'neq0', labelLatex: '\\text{Genau dann, wenn } \\det(A) = ad - bc \\neq 0' },
                { id: 'pos', labelLatex: '\\text{Nur wenn } \\det(A) > 0' },
              ],
              correctOptionId: 'neq0',
              explanation: 'Auch bei $\\det(A) < 0$ existiert die Inverse (Spiegelungen sind umkehrbar!) — nur $\\det(A) = 0$ ist verboten.',
            },
            animation: { scene: 'la-inverse-kernel' },
          },
          {
            id: 'la-inv-s2',
            title: 'Division durch det(A) liefert A⁻¹',
            formulaLatex: 'A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
            ruleTag: 'Kürzen',
            whyDetail:
              'Damit ist $A\\cdot A^{-1} = I$ bewiesen! Für $\\det(A) = 0$ dagegen wird mindestens eine Dimension im Kern $\\ker(A)$ vernichtet — es gibt keinen Weg zurück.',
            highlightAction: 'cancel',
            animation: { scene: 'la-inverse-kernel' },
          },
        ],
      },
      {
        id: 'la-inv-resolution',
        type: 'resolution',
        title: 'Auflösung: Dimensions-Erhaltung',
        recapProblem: 'Was zeigt der Rang-Nullitäts-Satz bei $b = 2$?',
        solutionStepsLatex: [
          'b \\neq 2:\\; \\operatorname{rg}(A) = 2,\\; \\dim\\ker(A) = 0 \\implies A^{-1} \\text{ existiert}',
          'b = 2:\\; \\operatorname{rg}(A) = 1,\\; \\dim\\ker(A) = 1 \\implies \\text{1D-Kern } \\operatorname{span}\\!\\binom{1}{-1}',
        ],
        finalAnswer: 'Jede Dimension, die das Bild verliert, landet exakt im Kern: $\\operatorname{rg}(A) + \\dim\\ker(A) = n$.',
        takeaway: 'Ein quadratisches LGS $A\\vec{x}=\\vec{y}$ ist genau dann für jedes $\\vec{y}$ eindeutig lösbar, wenn $\\det(A) \\neq 0$ (bzw. $\\ker(A) = \\{\\vec{0}\\}$).',
        animation: { scene: 'la-inverse-kernel' },
      },
      {
        id: 'la-inv-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Inverse berechnen',
        prompt: 'Wie lautet die Inverse von $A = \\begin{pmatrix} 4 & 7 \\\\ 1 & 2 \\end{pmatrix}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ok', latex: '\\begin{pmatrix} 2 & -7 \\\\ -1 & 4 \\end{pmatrix}' },
            { id: 'w1', latex: '\\begin{pmatrix} 4 & -7 \\\\ -1 & 2 \\end{pmatrix}' },
            { id: 'w2', latex: '\\dfrac{1}{15}\\begin{pmatrix} 2 & -7 \\\\ -1 & 4 \\end{pmatrix}' },
          ],
          correctOptionId: 'ok',
        },
        hint: 'Zuerst $\\det(A) = 4\\cdot 2 - 7\\cdot 1 = 1$, dann Hauptdiagonale tauschen und Nebendiagonale negieren.',
        solutionExplanation: 'Wegen $\\det(A) = 1$ ist $A^{-1} = \\begin{pmatrix} 2 & -7 \\\\ -1 & 4 \\end{pmatrix}$.',
      },
      {
        id: 'la-inv-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Rang-Nullitäts-Satz in 3D',
        prompt: 'Eine $3\\times 3$-Matrix $A$ bildet den gesamten 3D-Raum auf eine **2D-Ebene** ab ($\\operatorname{rg}(A) = 2$). Welche Dimension hat ihr Kern $\\ker(A)$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '1', latex: '\\dim\\ker(A) = 1 \\text{ (eine Gerade)}' },
            { id: '0', latex: '\\dim\\ker(A) = 0' },
            { id: '2', latex: '\\dim\\ker(A) = 2' },
          ],
          correctOptionId: '1',
        },
        hint: '$\\operatorname{rg}(A) + \\dim\\ker(A) = 3$.',
        solutionExplanation: '$2 + \\dim\\ker(A) = 3 \\implies \\dim\\ker(A) = 1$: Eine ganze Gerade durch den Ursprung wird auf $\\vec{0}$ abgebildet.',
      },
      {
        id: 'la-inv-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Inverse eines Produkts',
        prompt: 'Wie lautet $(A\\cdot B)^{-1}$ für zwei invertierbare Matrizen $A$ und $B$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'rev', latex: 'B^{-1}\\cdot A^{-1} \\text{ (Reihenfolge dreht sich um!)}' },
            { id: 'same', latex: 'A^{-1}\\cdot B^{-1}' },
          ],
          correctOptionId: 'rev',
        },
        hint: 'Schuhe-und-Socken-Prinzip: Wenn du erst Socken ($B$) und dann Schuhe ($A$) anziehst, was musst du zuerst wieder ausziehen?',
        solutionExplanation: 'Probe: $(A B)(B^{-1} A^{-1}) = A(B B^{-1})A^{-1} = A I A^{-1} = I$!',
      },
      {
        id: 'la-inv-summary',
        type: 'summary',
        title: 'Merksatz: Inverse, Kern & Rang',
        keyTakeaways: [
          '$A^{-1}$ existiert genau dann, wenn $\\det(A) \\neq 0 \\iff \\ker(A) = \\{\\vec{0}\\} \\iff \\operatorname{rg}(A) = n$.',
          'Rang-Nullitäts-Satz: $\\operatorname{rg}(A) + \\dim\\ker(A) = n$.',
          'Produkt-Inverse dreht die Reihenfolge: $(AB)^{-1} = B^{-1} A^{-1}$.',
        ],
        keyFormulasLatex: [
          { label: '2×2-Inverse', latex: 'A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}' },
          { label: 'Rang-Nullitäts-Satz', latex: '\\operatorname{rg}(A) + \\dim\\ker(A) = n' },
        ],
        pitfallWarning:
          'Vergiss bei der $2\\times 2$-Inversen niemals den Vorfaktor $\\dfrac{1}{ad-bc}$ und das **Tauschen** von $a$ und $d$!',
      },
    ],
  },

  // =========================================================================
  // 8. EIGENWERTE, EIGENVEKTOREN & DIAGONALISIERUNG
  // =========================================================================
  {
    id: 'la-08-eigenvalues',
    courseId: 'linalg',
    moduleId: 'la-m3-spectral',
    order: 8,
    title: 'Eigenwerte & Eigenvektoren',
    subtitle: 'Die unsichtbaren Achsen einer Matrix, die nur gestreckt und nie gedreht werden',
    estimatedMinutes: 6,
    concepts: ['Eigenwertgleichung Av = λv', 'Charakteristisches Polynom & Diagonalisierung'],
    keywords: ['Eigenwert', 'Eigenvektor', 'Charakteristisches Polynom', 'Diagonalisierung', 'Matrixpotenz'],
    cards: [
      {
        id: 'la-eig-problem',
        type: 'problem',
        badge: 'Spektral-Geometrie',
        title: 'Finde die zwei magischen Richtungen!',
        story:
          'Drehe den blauen Testvektor $\\vec{v}$ auf dem Einheitskreis. Normalerweise dreht $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ ihn zur Seite — aber an genau zwei Winkeln rasten $\\vec{v}$ und $A\\vec{v}$ exakt aufeinander ein!',
        question:
          'Wie findet man diese invarianten **Eigenrichtungen** rechnerisch — und warum machen sie selbst $A^{100}$ plötzlich kinderleicht?',
        animation: {
          scene: 'la-eigen-directions',
          controls: [
            { id: 'ang', label: 'Winkel von v (rad)', min: -3.14, max: 3.14, step: 0.05, defaultValue: 0.35 },
          ],
        },
      },
      {
        id: 'la-eig-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Eigenvektor & Eigenwert',
        explanation:
          'Ein Vektor $\\vec{v} \\neq \\vec{0}$ heißt **Eigenvektor** von $A$ zum **Eigenwert** $\\lambda$, wenn $A$ ihn nur um den Faktor $\\lambda$ streckt (oder staucht/spiegelt), ohne seine Richtung zu verlassen:',
        formulaLatex: 'A\\vec{v} = \\lambda\\cdot\\vec{v} \\quad (\\vec{v} \\neq \\vec{0})',
        prerequisites: ['Singuläre Matrix'],
        sideCards: [
          {
            id: 'la-eig-diag',
            tabLabel: 'Diagonalisierung Aⁿ',
            kind: 'deep-dive',
            title: 'Warum A¹⁰⁰ über Eigenvektoren in 2 Sekunden klappt',
            body: 'Schreibt man die Eigenvektoren als Spalten in $P$ und die Eigenwerte auf die Diagonale von $D$, gilt $A = P D P^{-1}$. Beim Potenzieren kürzen sich alle inneren $P^{-1}P = I$ weg: $A^n = P D^n P^{-1}$ — und bei einer Diagonalmatrix potenziert man einfach nur $\\lambda_1^n$ und $\\lambda_2^n$!',
            formulaLatex: 'A^n = P\\begin{pmatrix} \\lambda_1^n & 0 \\\\ 0 & \\lambda_2^n \\end{pmatrix}P^{-1}',
          },
        ],
      },
      {
        id: 'la-eig-derivation',
        type: 'derivation',
        title: 'Herleitung der charakteristischen Gleichung',
        goalLatex: '\\det(A - \\lambda I) = 0',
        intro:
          'Wie verwandeln wir $A\\vec{v} = \\lambda\\vec{v}$ in eine Gleichung, die nur noch die unbekannte Zahl $\\lambda$ enthält?',
        steps: [
          {
            id: 'la-eig-s0',
            title: 'Einheitsmatrix I einfügen und alles nach links bringen',
            formulaLatex: 'A\\vec{v} = \\lambda I\\vec{v} \\;\\Longleftrightarrow\\; (A - \\lambda I)\\vec{v} = \\vec{0}',
            ruleTag: 'Linearität',
            whyDetail:
              'Man kann keine Zahl $\\lambda$ direkt von einer Matrix $A$ subtrahieren — erst mit $\\lambda\\vec{v} = (\\lambda I)\\vec{v}$ lässt sich $\\vec{v}$ sauber ausklammern!',
            highlightAction: 'factor',
            animation: { scene: 'la-eigen-directions' },
          },
          {
            id: 'la-eig-s1',
            title: 'Wann gibt es eine Lösung v ≠ 0? (Kern ≠ {0}!)',
            formulaLatex: '(A - \\lambda I)\\vec{v} = \\vec{0} \\text{ mit } \\vec{v} \\neq \\vec{0} \\;\\Longleftrightarrow\\; \\det(A - \\lambda I) = 0',
            ruleTag: 'Singuläre Matrix',
            whyDetail:
              'Wäre $(A - \\lambda I)$ invertierbar, ergäbe Multiplikation mit $(A-\\lambda I)^{-1}$ nur die triviale Lösung $\\vec{v} = \\vec{0}$. Damit es echte Eigenvektoren gibt, MUSS die Matrix $(A - \\lambda I)$ singulär sein!',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Berechne $\\det(A - \\lambda I) = 0$ für unser Beispiel $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$:',
              options: [
                { id: '31', labelLatex: '(2-\\lambda)^2 - 1 = 0 \\implies \\lambda_1 = 3,\\; \\lambda_2 = 1' },
                { id: '20', labelLatex: '\\lambda_1 = 2,\\; \\lambda_2 = 0' },
              ],
              correctOptionId: '31',
              explanation: 'Perfekt! $(2-\\lambda)^2 = 1 \\implies 2 - \\lambda = \\pm 1 \\implies \\lambda_1 = 3$ (entlang $\\binom{1}{1}$) und $\\lambda_2 = 1$ (entlang $\\binom{1}{-1}$)!',
            },
            animation: { scene: 'la-eigen-directions' },
          },
          {
            id: 'la-eig-s2',
            title: 'Eigenvektoren aus dem Kern von (A − λI) ablesen',
            formulaLatex: '\\lambda_1 = 3:\\; \\vec{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}, \\qquad \\lambda_2 = 1:\\; \\vec{v}_2 = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}',
            ruleTag: 'Charakteristisches Polynom',
            whyDetail:
              'Einsetzen von $\\lambda_1 = 3$ liefert $(A - 3I) = \\begin{pmatrix} -1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, dessen Kern genau alle Vielfachen von $\\binom{1}{1}$ (45°-Achse!) sind.',
            highlightAction: 'cancel',
            animation: { scene: 'la-eigen-directions' },
          },
        ],
      },
      {
        id: 'la-eig-resolution',
        type: 'resolution',
        title: 'Auflösung: Die 45°- und 135°-Achsen',
        recapProblem: 'Warum rasteten $\\vec{v}$ und $A\\vec{v}$ genau bei $45^\\circ$ und $135^\\circ$ ein?',
        solutionStepsLatex: [
          'A\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = 3\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}, \\qquad A\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = 1\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}',
        ],
        finalAnswer: 'Entlang $45^\\circ$ streckt $A$ exakt um Faktor $3$, entlang $135^\\circ$ lässt $A$ alles unverändert (Faktor $1$).',
        takeaway: 'Eigenvektoren sind das natürliche Koordinatensystem einer Matrix — in ihnen wird jede Matrix zur einfachen Diagonalmatrix!',
        animation: { scene: 'la-eigen-directions' },
      },
      {
        id: 'la-eig-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Spur & Determinante als Blitz-Check',
        prompt: 'Für jede $2\\times 2$-Matrix gilt $\\lambda_1 + \\lambda_2 = \\operatorname{Spur}(A) = a+d$ und $\\lambda_1\\cdot\\lambda_2 = \\det(A)$. Welche Eigenwerte hat $\\begin{pmatrix} 5 & 0 \\\\ 2 & 3 \\end{pmatrix}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '53', latex: '\\lambda_1 = 5,\\; \\lambda_2 = 3' },
            { id: '52', latex: '\\lambda_1 = 5,\\; \\lambda_2 = 2' },
            { id: '80', latex: '\\lambda_1 = 8,\\; \\lambda_2 = 0' },
          ],
          correctOptionId: '53',
        },
        hint: 'Bei Dreiecksmatrizen stehen die Eigenwerte direkt auf der Hauptdiagonale: $\\det(A-\\lambda I) = (5-\\lambda)(3-\\lambda) = 0$.',
        solutionExplanation: 'Summe $= 5+3 = 8$, Produkt $= 5\\cdot 3 = 15$ — bei jeder Dreiecksmatrix sind die Diagonaleinträge direkt die Eigenwerte!',
      },
      {
        id: 'la-eig-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Eigenwert λ = 0 erkennen',
        prompt: 'Was bedeutet es geometrisch, wenn eine Matrix den Eigenwert $\\lambda = 0$ besitzt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'sing', text: 'Es gibt einen Vektor v ≠ 0 mit A·v = 0 — die Matrix ist also singulär (det A = 0)!' },
            { id: 'id', text: 'Die Matrix ist die Einheitsmatrix.' },
          ],
          correctOptionId: 'sing',
        },
        hint: 'Setze $\\lambda = 0$ in $A\\vec{v} = \\lambda\\vec{v}$ ein!',
        solutionExplanation: '$A\\vec{v} = 0\\cdot\\vec{v} = \\vec{0}$ für $\\vec{v} \\neq \\vec{0}$ bedeutet genau $\\ker(A) \\neq \\{\\vec{0}\\} \\iff \\det(A) = 0$.',
      },
      {
        id: 'la-eig-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Reine 90°-Drehung im ℝ²',
        prompt: 'Hat die $90^\\circ$-Drehmatrix $R_{90^\\circ} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ **reelle** Eigenwerte?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'none', text: 'Nein! Kein Vektor ≠ 0 bleibt auf seiner eigenen Linie — die Eigenwerte sind komplex (±i).' },
            { id: 'one', text: 'Ja, λ = 1 und λ = −1.' },
          ],
          correctOptionId: 'none',
        },
        hint: 'Berechne $\\det(R_{90^\\circ} - \\lambda I) = \\lambda^2 + 1 = 0$.',
        solutionExplanation: '$\\lambda^2 + 1 = 0$ hat keine reelle Lösung ($\\lambda = \\pm i$): Eine $90^\\circ$-Drehung verdreht **jede** reelle Richtung in der Ebene!',
      },
      {
        id: 'la-eig-summary',
        type: 'summary',
        title: 'Merksatz: Eigenwerte & Diagonalisierung',
        keyTakeaways: [
          'Eigenvektoren $\\vec{v} \\neq \\vec{0}$ behalten unter $A$ ihre Richtung: $A\\vec{v} = \\lambda\\vec{v}$.',
          'Eigenwerte sind die Nullstellen des charakteristischen Polynoms $\\det(A - \\lambda I) = 0$.',
          'Mit $A = P D P^{-1}$ werden Matrixpotenzen zu $A^n = P D^n P^{-1}$.',
        ],
        keyFormulasLatex: [
          { label: 'Charakteristische Gleichung', latex: '\\det(A - \\lambda I) = 0' },
          { label: 'Diagonalisierung', latex: 'A^n = P\\cdot D^n\\cdot P^{-1}' },
        ],
        pitfallWarning:
          'Der Nullvektor $\\vec{v} = \\vec{0}$ ist per Definition **niemals** ein Eigenvektor — wohl aber darf der Eigenwert $\\lambda = 0$ sein!',
      },
    ],
  },
];
