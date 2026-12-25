import type { Lesson } from '@/types/lesson';

export const LINALG_WAVE3_LESSONS: Lesson[] = [
  // =========================================================================
  // 9. GRAM-SCHMIDT & ORTHONORMALBASEN
  // =========================================================================
  {
    id: 'la-09-gram-schmidt',
    courseId: 'linalg',
    moduleId: 'la-m3-spectral',
    order: 9,
    title: 'Gram-Schmidt & Orthonormalbasen',
    subtitle: 'Wie man jede schiefe Basis in perfekte 90°-Einheitsvektoren verwandelt (+ QR-Zerlegung)',
    estimatedMinutes: 5,
    concepts: ['Gram-Schmidt-Orthogonalisierung', 'QR-Zerlegung A = Q · R'],
    keywords: ['Gram-Schmidt', 'Orthonormalbasis', 'QR-Zerlegung', 'Projektion', 'Orthogonalität'],
    cards: [
      {
        id: 'la-gs-problem',
        type: 'problem',
        badge: 'Basis-Aufräumen',
        title: 'Aus schief mach senkrecht!',
        story:
          'Ziehe den blauen schiefen Vektor $\\vec{v}_2$ frei herum. Durch Abziehen seines orangen Schattens entsteht $\\vec{u}_2$, und nach Normierung stehen die grünen Vektoren $\\vec{q}_1, \\vec{q}_2$ immer perfekt senkrecht mit Länge $1$!',
        question:
          'Wie funktioniert das Gram-Schmidt-Verfahren Schritt für Schritt — und warum liefert es gratis die berühmte **$QR$-Zerlegung** $A = Q\\cdot R$?',
        animation: {
          scene: 'la-gram-schmidt',
          controls: [
            { id: 'v2x', label: 'v₂ (x)', min: -2.0, max: 3.0, step: 0.2, defaultValue: 1.4 },
            { id: 'v2y', label: 'v₂ (y)', min: 0.4, max: 2.8, step: 0.2, defaultValue: 2.2 },
          ],
        },
      },
      {
        id: 'la-gs-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Gram-Schmidt-Verfahren',
        explanation:
          'Eine **Orthonormalbasis** (ONB) besteht aus paarweise senkrechten Einheitsvektoren ($\\vec{q}_i\\cdot\\vec{q}_j = \\delta_{ij}$). Gram-Schmidt zieht von jedem neuen Vektor einfach seine Projektionen auf alle bisherigen $\\vec{q}_k$ ab und normiert das Ergebnis:',
        formulaLatex: '\\vec{q}_1 = \\dfrac{\\vec{v}_1}{\\|\\vec{v}_1\\|}, \\qquad \\vec{u}_2 = \\vec{v}_2 - (\\vec{v}_2\\cdot\\vec{q}_1)\\vec{q}_1, \\qquad \\vec{q}_2 = \\dfrac{\\vec{u}_2}{\\|\\vec{u}_2\\|}',
        prerequisites: ['Basisvektoren'],
        sideCards: [
          {
            id: 'la-gs-qr',
            tabLabel: 'QR-Zerlegung',
            kind: 'deep-dive',
            title: 'A = Q · R als Buchhaltung von Gram-Schmidt',
            body: 'Schreibt man $\\vec{v}_1 = r_{11}\\vec{q}_1$ und $\\vec{v}_2 = r_{12}\\vec{q}_1 + r_{22}\\vec{q}_2$, dann steckt in $A = Q\\cdot R$ exakt eine **orthogonale Matrix** $Q = (\\vec{q}_1 \\mid \\vec{q}_2)$ mal eine **obere Dreiecksmatrix** $R$ — das Standardverfahren für stabile Gleichungssysteme!',
            formulaLatex: 'A = Q\\cdot R = \\big(\\vec{q}_1 \\mid \\vec{q}_2\\big)\\begin{pmatrix} r_{11} & r_{12} \\\\ 0 & r_{22} \\end{pmatrix}',
          },
        ],
      },
      {
        id: 'la-gs-derivation',
        type: 'derivation',
        title: 'Beweis der Orthogonalität q₁ · u₂ = 0',
        goalLatex: '\\vec{q}_1 \\cdot \\vec{u}_2 = 0',
        intro:
          'Wir prüfen rechnerisch in zwei Zeilen, dass das Abziehen der Projektion wirklich exakt einen $90^\\circ$-Winkel erzwingt!',
        steps: [
          {
            id: 'la-gs-s0',
            title: 'Skalarprodukt von q₁ mit u₂ bilden',
            formulaLatex: '\\vec{q}_1\\cdot\\vec{u}_2 = \\vec{q}_1\\cdot\\Big(\\vec{v}_2 - (\\vec{v}_2\\cdot\\vec{q}_1)\\vec{q}_1\\Big)',
            ruleTag: 'Linearität',
            whyDetail:
              'Da das Skalarprodukt linear ist, dürfen wir $\\vec{q}_1$ in die Klammer hineinziehen.',
            highlightAction: 'expand',
            animation: { scene: 'la-gram-schmidt' },
          },
          {
            id: 'la-gs-s1',
            title: 'Nutze ‖q₁‖² = q₁ · q₁ = 1',
            formulaLatex: '\\vec{q}_1\\cdot\\vec{u}_2 = (\\vec{q}_1\\cdot\\vec{v}_2) - (\\vec{v}_2\\cdot\\vec{q}_1)\\underbrace{(\\vec{q}_1\\cdot\\vec{q}_1)}_{=\\,1} = 0',
            ruleTag: 'Kürzen',
            whyDetail:
              'Weil $\\vec{q}_1$ bereits auf Länge $1$ normiert wurde, ist $\\vec{q}_1\\cdot\\vec{q}_1 = 1$, und die beiden Skalarprodukte heben sich exakt zu $0$ weg!',
            highlightAction: 'cancel',
            checkpoint: {
              prompt: 'Warum darf man im letzten Schritt $\\vec{q}_2 = \\dfrac{\\vec{u}_2}{\\|\\vec{u}_2\\|}$ durch $\\|\\vec{u}_2\\|$ teilen?',
              options: [
                { id: 'indep', labelText: 'Weil v₁ und v₂ linear unabhängig sind, also bleibt u₂ ≠ 0 (‖u₂‖ > 0)!' },
                { id: 'always', labelText: 'Das geht immer, auch wenn v₂ = 2·v₁ ist.' },
              ],
              correctOptionId: 'indep',
              explanation: 'Wäre $\\vec{v}_2$ ein Vielfaches von $\\vec{v}_1$, würde $\\vec{u}_2 = \\vec{0}$ — lineare Unabhängigkeit garantiert $\\|\\vec{u}_2\\| > 0$!',
            },
            animation: { scene: 'la-gram-schmidt' },
          },
        ],
      },
      {
        id: 'la-gs-resolution',
        type: 'resolution',
        title: 'Auflösung: Projektion abziehen = perfekt senkrecht',
        recapProblem: 'Wie baut man aus jeder Basis eine Orthonormalbasis?',
        solutionStepsLatex: [
          '\\vec{u}_k = \\vec{v}_k - \\sum_{j=1}^{k-1}(\\vec{v}_k\\cdot\\vec{q}_j)\\vec{q}_j, \\qquad \\vec{q}_k = \\dfrac{\\vec{u}_k}{\\|\\vec{u}_k\\|}',
        ],
        finalAnswer: 'Jeder Vektor gibt seine bereits abgedeckten Anteile ab und behält nur die rein neue, senkrechte Richtung.',
        takeaway: 'In einer Orthonormalbasis sind Koordinaten kinderleicht: $c_i = \\vec{x}\\cdot\\vec{q}_i$ (kein LGS lösen!).',
        animation: { scene: 'la-gram-schmidt' },
      },
      {
        id: 'la-gs-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Gram-Schmidt konkret',
        prompt: 'Gegeben sind $\\vec{q}_1 = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ und $\\vec{v}_2 = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$. Was ist $\\vec{u}_2 = \\vec{v}_2 - (\\vec{v}_2\\cdot\\vec{q}_1)\\vec{q}_1$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ok', latex: '\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}' },
            { id: 'w1', latex: '\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}' },
            { id: 'w2', latex: '\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}' },
          ],
          correctOptionId: 'ok',
        },
        hint: '$\\vec{v}_2\\cdot\\vec{q}_1 = 3$, also $\\binom{3}{4} - 3\\binom{1}{0}$.',
        solutionExplanation: '$\\vec{u}_2 = \\binom{0}{4}$, normiert ergibt sich $\\vec{q}_2 = \\binom{0}{1}$.',
      },
      {
        id: 'la-gs-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Koordinaten in einer Orthonormalbasis',
        prompt: 'Ist $(\\vec{q}_1, \\vec{q}_2)$ eine Orthonormalbasis und $\\vec{x} = c_1\\vec{q}_1 + c_2\\vec{q}_2$, wie lautet $c_1$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'dot', latex: 'c_1 = \\vec{x}\\cdot\\vec{q}_1' },
            { id: 'det', latex: 'c_1 = \\det(\\vec{x}, \\vec{q}_1)' },
          ],
          correctOptionId: 'dot',
        },
        hint: 'Multipliziere $\\vec{x} = c_1\\vec{q}_1 + c_2\\vec{q}_2$ skalar mit $\\vec{q}_1$!',
        solutionExplanation: '$\\vec{x}\\cdot\\vec{q}_1 = c_1(1) + c_2(0) = c_1$ — deshalb sind Orthonormalbasen (und Fourier-Reihen!) so mächtig.',
      },
      {
        id: 'la-gs-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Linear abhängige Eingabevektoren',
        prompt: 'Was passiert bei Gram-Schmidt, wenn $\\vec{v}_2 = -3\\vec{v}_1$ ist?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'zero', text: 'u₂ wird exakt der Nullvektor 0 — der Algorithmus erkennt lineare Abhängigkeit sofort!' },
            { id: 'ok', text: 'Man erhält trotzdem einen senkrechten Vektor q₂.' },
          ],
          correctOptionId: 'zero',
        },
        hint: 'Die Projektion von $-3\\vec{v}_1$ auf $\\vec{v}_1$ ist $-3\\vec{v}_1$ selbst.',
        solutionExplanation: '$\\vec{u}_2 = -3\\vec{v}_1 - (-3\\vec{v}_1) = \\vec{0}$, man kann nicht normieren und verwirft den redundanten Vektor.',
      },
      {
        id: 'la-gs-summary',
        type: 'summary',
        title: 'Merksatz: Gram-Schmidt',
        keyTakeaways: [
          'Ziehe von jedem neuen Vektor seine Projektionen auf die bisherigen $\\vec{q}_j$ ab und normiere.',
          'Die Buchhaltung von Gram-Schmidt ist die $QR$-Zerlegung $A = Q\\cdot R$.',
        ],
        keyFormulasLatex: [
          { label: 'Gram-Schmidt', latex: '\\vec{u}_k = \\vec{v}_k - \\sum_{j<k}(\\vec{v}_k\\cdot\\vec{q}_j)\\vec{q}_j' },
        ],
        pitfallWarning:
          'Wenn du die Vektoren $\\vec{u}_j$ noch **nicht** normiert hast, darfst du in der Projektion den Nenner $\\|\\vec{u}_j\\|^2$ nicht vergessen!',
      },
    ],
  },

  // =========================================================================
  // 10. ORTHOGONALE MATRIZEN & SPEKTRALSATZ
  // =========================================================================
  {
    id: 'la-10-orthogonal-spectral',
    courseId: 'linalg',
    moduleId: 'la-m3-spectral',
    order: 10,
    title: 'Orthogonale Matrizen & Spektralsatz',
    subtitle: 'Warum symmetrische Matrizen immer reelle Eigenwerte und senkrechte Eigenachsen haben',
    estimatedMinutes: 6,
    concepts: ['Orthogonale Matrizen QᵀQ = I', 'Spektralsatz A = QΛQᵀ'],
    keywords: ['Spektralsatz', 'Symmetrische Matrix', 'Orthogonale Matrix', 'Hauptachsen', 'Ellipse'],
    cards: [
      {
        id: 'la-spec-problem',
        type: 'problem',
        badge: 'Hauptachsen-Wunder',
        title: 'Warum stehen die Ellipsen-Achsen immer im 90°-Winkel?',
        story:
          'Ziehe am Symmetrie-Eintrag $b$ der symmetrischen Matrix $A = \\begin{pmatrix} 2 & b \\\\ b & 1{,}5 \\end{pmatrix}$. Der Einheitskreis wird zur Ellipse — und die beiden Eigenvektoren stehen **immer exakt senkrecht** aufeinander!',
        question:
          'Allgemeine Matrizen haben oft komplexe oder schiefe Eigenvektoren — warum garantiert allein $A^T = A$ immer **reelle** Eigenwerte und **orthogonale** Eigenvektoren?',
        animation: {
          scene: 'la-spectral-ellipse',
          controls: [
            { id: 'b', label: 'Symmetrie-Eintrag b', min: -1.4, max: 1.4, step: 0.1, defaultValue: 0.9 },
          ],
        },
      },
      {
        id: 'la-spec-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Orthogonale Matrizen & der Spektralsatz',
        explanation:
          'Eine Matrix $Q$ heißt **orthogonal**, wenn ihre Spalten eine Orthonormalbasis bilden ($Q^T Q = I$, also $Q^{-1} = Q^T$ — sie dreht/spiegelt nur und erhält alle Längen & Winkel). Der **Spektralsatz** besagt: Jede reelle **symmetrische** Matrix ($A^T = A$) ist orthogonal diagonalisierbar:',
        formulaLatex: 'A = A^T \\;\\Longrightarrow\\; A = Q\\cdot\\Lambda\\cdot Q^T \\quad (Q^{-1} = Q^T)',
        prerequisites: ['Charakteristisches Polynom', 'Orthonormalbasis'],
      },
      {
        id: 'la-spec-derivation',
        type: 'derivation',
        title: 'Eleganter Beweis: Warum v₁ ⊥ v₂ bei A = Aᵀ',
        goalLatex: '\\lambda_1 \\neq \\lambda_2 \\implies \\vec{v}_1 \\cdot \\vec{v}_2 = 0',
        intro:
          'Wir berechnen $\\vec{v}_1\\cdot(A\\vec{v}_2)$ auf zwei verschiedene Arten — links wirkt $A$ auf $\\vec{v}_2$, rechts schieben wir $A^T = A$ auf $\\vec{v}_1$ herüber!',
        steps: [
          {
            id: 'la-spec-s0',
            title: 'Transponierten-Regel im Skalarprodukt',
            formulaLatex: '(A\\vec{v}_1)\\cdot\\vec{v}_2 = (A\\vec{v}_1)^T\\vec{v}_2 = \\vec{v}_1^T A^T \\vec{v}_2 = \\vec{v}_1\\cdot(A^T\\vec{v}_2)',
            ruleTag: 'Transponierte',
            whyDetail:
              'Weil $\\vec{u}\\cdot\\vec{w} = \\vec{u}^T\\vec{w}$ und $(A\\vec{v}_1)^T = \\vec{v}_1^T A^T$ gilt, wandert jede Matrix im Skalarprodukt als ihre Transponierte auf die andere Seite!',
            highlightAction: 'expand',
            animation: { scene: 'la-spectral-ellipse' },
          },
          {
            id: 'la-spec-s1',
            title: 'Symmetrie Aᵀ = A und Eigenwertgleichung einsetzen',
            formulaLatex: '\\lambda_1(\\vec{v}_1\\cdot\\vec{v}_2) = (A\\vec{v}_1)\\cdot\\vec{v}_2 = \\vec{v}_1\\cdot(A\\vec{v}_2) = \\lambda_2(\\vec{v}_1\\cdot\\vec{v}_2)',
            ruleTag: 'Symmetrische Matrix',
            whyDetail:
              'Wegen $A^T = A$ darf man $A$ frei zwischen $\\vec{v}_1$ und $\\vec{v}_2$ hin- und herschieben — links spuckt es $\\lambda_1$ aus, rechts $\\lambda_2$!',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Subtrahiere die rechte Seite: $(\\lambda_1 - \\lambda_2)(\\vec{v}_1\\cdot\\vec{v}_2) = 0$. Was folgt für $\\lambda_1 \\neq \\lambda_2$?',
              options: [
                { id: 'orth', labelLatex: '\\vec{v}_1\\cdot\\vec{v}_2 = 0 \\;(\\text{exakt senkrecht!})' },
                { id: 'eq', labelLatex: '\\vec{v}_1 = \\vec{v}_2' },
              ],
              correctOptionId: 'orth',
              explanation: 'Da $\\lambda_1 - \\lambda_2 \\neq 0$ ist, MUSS zwingend $\\vec{v}_1\\cdot\\vec{v}_2 = 0$ sein!',
            },
            animation: { scene: 'la-spectral-ellipse' },
          },
          {
            id: 'la-spec-s2',
            title: '2×2-Diskriminante ist immer ≥ 0 (stets reelle Eigenwerte!)',
            formulaLatex: '\\Delta = (a+d)^2 - 4(ad - b^2) = (a - d)^2 + 4b^2 \\ge 0',
            ruleTag: 'Binomische Formel',
            whyDetail:
              'Eine Summe von zwei Quadraten ist niemals negativ — deshalb hat jede reelle symmetrische $2\\times 2$-Matrix garantiert nur **reelle** Eigenwerte!',
            highlightAction: 'cancel',
            animation: { scene: 'la-spectral-ellipse' },
          },
        ],
      },
      {
        id: 'la-spec-resolution',
        type: 'resolution',
        title: 'Auflösung: Jede symmetrische Matrix ist eine reine Achsenstreckung',
        recapProblem: 'Was tut $A = Q\\Lambda Q^T$ geometrisch?',
        solutionStepsLatex: [
          'Q^T: \\text{in Eigenachsen drehen} \\to \\Lambda: \\text{strecken} \\to Q: \\text{zurückdrehen}',
        ],
        finalAnswer: 'Symmetrie $A = A^T$ erzwingt reelle Eigenwerte und ein senkrechtes Hauptachsenkreuz.',
        takeaway: 'In Physik (Trägheitstensor, Quantenmechanik) und ML (Kovarianzmatrix / PCA) sind fast alle wichtigen Matrizen symmetrisch!',
        animation: { scene: 'la-spectral-ellipse' },
      },
      {
        id: 'la-spec-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Inverse einer orthogonalen Matrix',
        prompt: 'Wie lautet die Inverse einer orthogonalen Matrix $Q$ ($Q^T Q = I$)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'qt', latex: 'Q^{-1} = Q^T \\text{ (einfach spiegeln an der Diagonale!)}' },
            { id: 'mq', latex: 'Q^{-1} = -Q' },
          ],
          correctOptionId: 'qt',
        },
        hint: 'Multipliziere $Q^T$ von links an $Q$ → ergibt $I$!',
        solutionExplanation: 'Bei orthogonalen Matrizen kostet das Invertieren null Rechenarbeit: $Q^{-1} = Q^T$!',
      },
      {
        id: 'la-spec-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Determinante orthogonaler Matrizen',
        prompt: 'Welche Werte kann $\\det(Q)$ für eine orthogonale Matrix $Q$ nur annehmen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'pm1', latex: '+1 \\text{ (Drehung) oder } -1 \\text{ (Spiegelung)}' },
            { id: 'any', latex: '\\text{Jede reelle Zahl } \\neq 0' },
          ],
          correctOptionId: 'pm1',
        },
        hint: 'Nimm die Determinante von $Q^T Q = I$: $\\det(Q)^2 = 1$.',
        solutionExplanation: '$\\det(Q^T)\\det(Q) = (\\det Q)^2 = 1 \\implies \\det(Q) \\in \\{+1, -1\\}$.',
      },
      {
        id: 'la-spec-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Doppelter Eigenwert bei symmetrischer Matrix',
        prompt: 'Bei $A = \\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix}$ ist $\\lambda_1 = \\lambda_2 = 3$. Gibt es trotzdem eine Orthonormalbasis aus Eigenvektoren?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'yes', text: 'Ja! Jeder Vektor ≠ 0 ist Eigenvektor — man wählt einfach irgendeine ONB (z. B. e₁, e₂).' },
            { id: 'no', text: 'Nein, bei doppelten Eigenwerten scheitert der Spektralsatz.' },
          ],
          correctOptionId: 'yes',
        },
        hint: 'Der Spektralsatz gilt für **alle** symmetrischen Matrizen — auch bei mehrfachen Eigenwerten!',
        solutionExplanation: 'Bei $A = 3I$ ist der gesamte $\\mathbb{R}^2$ Eigenraum zu $\\lambda = 3$, also liefert jede ONB eine gültige Wahl für $Q$.',
      },
      {
        id: 'la-spec-summary',
        type: 'summary',
        title: 'Merksatz: Spektralsatz',
        keyTakeaways: [
          'Orthogonale Matrizen erfüllen $Q^T Q = I$, erhalten Längen/Winkel und haben $\\det(Q) = \\pm 1$.',
          'Jede reelle symmetrische Matrix hat nur reelle Eigenwerte und eine ONB aus Eigenvektoren ($A = Q\\Lambda Q^T$).',
        ],
        keyFormulasLatex: [
          { label: 'Spektralsatz', latex: 'A = A^T \\implies A = Q\\cdot\\Lambda\\cdot Q^T' },
        ],
        pitfallWarning:
          'Der Spektralsatz gilt für **symmetrische** Matrizen ($A = A^T$). Nicht-symmetrische Matrizen (wie Scherungen) sind oft gar nicht diagonalisierbar — dafür braucht man die **SVD**!',
      },
    ],
  },

  // =========================================================================
  // 11. SINGULÄRWERTZERLEGUNG (SVD)
  // =========================================================================
  {
    id: 'la-11-svd',
    courseId: 'linalg',
    moduleId: 'la-m3-spectral',
    order: 11,
    title: 'Singulärwertzerlegung (SVD)',
    subtitle: 'Der Königssatz: Jede beliebige Matrix ist einfach Drehen → Strecken → Drehen',
    estimatedMinutes: 6,
    concepts: ['SVD: A = U Σ Vᵀ', 'Verbindung zu AᵀA und Datenkompression'],
    keywords: ['SVD', 'Singulärwertzerlegung', 'Singulärwerte', 'PCA', 'Kompression'],
    cards: [
      {
        id: 'la-svd-problem',
        type: 'problem',
        badge: 'Königssatz der LinAlg',
        title: 'Was tun ALLE Matrizen (sogar rechteckige!)?',
        story:
          'Ziehe den Phasen-Slider $t$ von $0$ bis $3$: Zuerst dreht $V^T$ die senkrechten Eingangsachsen, dann streckt $\\Sigma$ den Kreis zur Ellipse, und schließlich dreht $U$ in die Zielposition!',
        question:
          'Nicht jede Matrix hat reelle Eigenwerte — warum lässt sich trotzdem **jede beliebige $m\\times n$-Matrix** als $A = U\\cdot\\Sigma\\cdot V^T$ zerlegen?',
        animation: {
          scene: 'la-svd-steps',
          controls: [
            { id: 't', label: 'SVD-Phase t (0→3)', min: 0, max: 3, step: 0.05, defaultValue: 2.2 },
          ],
        },
      },
      {
        id: 'la-svd-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die Singulärwertzerlegung A = U Σ Vᵀ',
        explanation:
          'Für **jede** reelle $m\\times n$-Matrix $A$ existieren orthogonale Matrizen $U$ ($m\\times m$) und $V$ ($n\\times n$) sowie eine nicht-negative Diagonalmatrix $\\Sigma = \\operatorname{diag}(\\sigma_1, \\sigma_2, \\dots)$ mit:',
        formulaLatex: 'A = U\\cdot\\Sigma\\cdot V^T \\quad\\Longleftrightarrow\\quad A\\vec{v}_i = \\sigma_i\\cdot\\vec{u}_i',
        prerequisites: ['Symmetrische Matrix', 'Orthonormalbasis'],
        sideCards: [
          {
            id: 'la-svd-compress',
            tabLabel: 'Bildkompression',
            kind: 'deep-dive',
            title: 'Wie SVD Bilder & KI-Modelle komprimiert',
            body: 'Schreibt man $A = \\sigma_1 \\vec{u}_1\\vec{v}_1^T + \\sigma_2 \\vec{u}_2\\vec{v}_2^T + \\dots$ nach Größe geordnet ($\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$), tragen die ersten wenigen Singulärwerte oft $99\\%$ der Bildinformation — Weglassen der kleinen $\\sigma_k$ liefert die mathematisch beste Rang-$k$-Approximation!',
            formulaLatex: 'A \\approx \\sum_{i=1}^{k} \\sigma_i\\,\\vec{u}_i\\vec{v}_i^T',
          },
        ],
      },
      {
        id: 'la-svd-derivation',
        type: 'derivation',
        title: 'Herleitung über den Trick AᵀA (Spektralsatz!)',
        goalLatex: 'A^T A = V\\cdot\\Sigma^2\\cdot V^T \\implies \\sigma_i = \\sqrt{\\lambda_i(A^T A)}',
        intro:
          'Selbst wenn $A$ völlig schief oder rechteckig ist: Die Matrix $A^T A$ ist **immer quadratisch, symmetrisch und positiv semidefinit** — darauf dürfen wir den Spektralsatz anwenden!',
        steps: [
          {
            id: 'la-svd-s0',
            title: 'AᵀA ist immer symmetrisch mit Eigenwerten λᵢ ≥ 0',
            formulaLatex: '(A^T A)^T = A^T A, \\qquad \\lambda_i = \\vec{v}_i^T (A^T A)\\vec{v}_i = \\|A\\vec{v}_i\\|^2 \\ge 0',
            ruleTag: 'Symmetrische Matrix',
            whyDetail:
              'Weil $\\|A\\vec{v}_i\\|^2 \\ge 0$ ist, sind alle Eigenwerte von $A^T A$ garantiert reell und $\\ge 0$! Wir definieren die Singulärwerte als $\\sigma_i := \\sqrt{\\lambda_i} = \\|A\\vec{v}_i\\| \\ge 0$.',
            highlightAction: 'expand',
            animation: { scene: 'la-svd-steps', controls: [{ id: 't', label: 't', min: 0, max: 3, step: 0.05, defaultValue: 0.5 }] },
          },
          {
            id: 'la-svd-s1',
            title: 'Die Bilder A·vᵢ stehen automatisch senkrecht aufeinander!',
            formulaLatex: '(A\\vec{v}_i)\\cdot(A\\vec{v}_j) = \\vec{v}_i^T (A^T A)\\vec{v}_j = \\lambda_j(\\vec{v}_i\\cdot\\vec{v}_j) = 0 \\quad (i \\neq j)',
            ruleTag: 'Orthonormalbasis',
            whyDetail:
              'Ein kleines Wunder: Die Eigenvektoren $\\vec{v}_i$ von $A^T A$ sind nicht nur selbst senkrecht — auch ihre Bildvektoren $A\\vec{v}_i$ stehen paarweise im $90^\\circ$-Winkel!',
            highlightAction: 'cancel',
            checkpoint: {
              prompt: 'Wie definieren wir nun die linken Singulärvektoren $\\vec{u}_i$ (für $\\sigma_i > 0$)?',
              options: [
                { id: 'norm', labelLatex: '\\vec{u}_i := \\dfrac{A\\vec{v}_i}{\\sigma_i} \\;(\\text{normiert auf Länge 1!})' },
                { id: 'same', labelLatex: '\\vec{u}_i := \\vec{v}_i' },
              ],
              correctOptionId: 'norm',
              explanation: 'Da $\\|A\\vec{v}_i\\| = \\sigma_i$ gilt, hat $\\vec{u}_i = \\dfrac{A\\vec{v}_i}{\\sigma_i}$ exakt Länge $1$ und erfüllt $A\\vec{v}_i = \\sigma_i\\vec{u}_i$!',
            },
            animation: { scene: 'la-svd-steps', controls: [{ id: 't', label: 't', min: 0, max: 3, step: 0.05, defaultValue: 1.5 }] },
          },
          {
            id: 'la-svd-s2',
            title: 'Matrixform A V = U Σ → mit V⁻¹ = Vᵀ multiplizieren',
            formulaLatex: 'A V = U\\Sigma \\;\\Longrightarrow\\; A = U\\cdot\\Sigma\\cdot V^T',
            ruleTag: 'Singulärwertzerlegung',
            whyDetail:
              'Da $V$ orthogonal ist, gilt $V^{-1} = V^T$. Rechtsmultiplikation mit $V^T$ liefert die universelle Zerlegung $A = U\\Sigma V^T$!',
            highlightAction: 'substitute',
            animation: { scene: 'la-svd-steps', controls: [{ id: 't', label: 't', min: 0, max: 3, step: 0.05, defaultValue: 2.8 }] },
          },
        ],
      },
      {
        id: 'la-svd-resolution',
        type: 'resolution',
        title: 'Auflösung: Das Schweizer Taschenmesser der Data Science',
        recapProblem: 'Warum existiert $A = U\\Sigma V^T$ wirklich für **jede** Matrix?',
        solutionStepsLatex: [
          'A^T A = V\\Sigma^2 V^T \\implies A = U\\cdot\\Sigma\\cdot V^T',
        ],
        finalAnswer: 'Der Umweg über die stets symmetrische Matrix $A^T A$ macht den Spektralsatz für jede beliebige Matrix nutzbar.',
        takeaway: 'Jede lineare Abbildung verformt die Einheitskugel in ein Ellipsoid — die Halbachsenlängen sind die Singulärwerte $\\sigma_i$!',
        animation: { scene: 'la-svd-steps' },
      },
      {
        id: 'la-svd-ex-1',
        type: 'exercise',
        category: 'visual',
        title: 'Geometrische Reihenfolge in A = U Σ Vᵀ',
        prompt: 'In welcher Reihenfolge wirken die drei Schritte in $(U\\Sigma V^T)\\vec{x}$ auf einen Vektor $\\vec{x}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'r2l', text: 'Erst Vᵀ (drehen), dann Σ (strecken), zuletzt U (drehen).' },
            { id: 'l2r', text: 'Erst U, dann Σ, zuletzt Vᵀ.' },
          ],
          correctOptionId: 'r2l',
        },
        hint: 'Matrixprodukte wirken immer von rechts nach links!',
        solutionExplanation: '$U(\\Sigma(V^T\\vec{x}))$: Zuerst dreht $V^T$, dann skaliert $\\Sigma$, am Ende dreht $U$.',
      },
      {
        id: 'la-svd-ex-2',
        type: 'exercise',
        category: 'calculation',
        title: 'Betrag der Determinante aus Singulärwerten',
        prompt: 'Eine $2\\times 2$-Matrix hat die Singulärwerte $\\sigma_1 = 5$ und $\\sigma_2 = 2$. Wie groß ist $|\\det(A)|$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '10', latex: '10' },
            { id: '7', latex: '7' },
            { id: '25', latex: '25' },
          ],
          correctOptionId: '10',
        },
        hint: '$|\\det(U\\Sigma V^T)| = |\\det U|\\cdot|\\det\\Sigma|\\cdot|\\det V^T| = 1\\cdot(\\sigma_1\\sigma_2)\\cdot 1$.',
        solutionExplanation: 'Drehungen ändern keine Flächen, also ist $|\\det(A)| = \\sigma_1\\cdot\\sigma_2 = 5\\cdot 2 = 10$!',
      },
      {
        id: 'la-svd-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Rang aus der SVD ablesen',
        prompt: 'Eine $4\\times 3$-Matrix hat die Singulärwerte $\\sigma_1 = 7$, $\\sigma_2 = 2$, $\\sigma_3 = 0$. Welchen Rang hat $A$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '2', latex: '\\operatorname{rg}(A) = 2 \\text{ (Anzahl der } \\sigma_i > 0 \\text{)}' },
            { id: '3', latex: '\\operatorname{rg}(A) = 3' },
          ],
          correctOptionId: '2',
        },
        hint: 'Jeder Singulärwert $\\sigma_i = 0$ löscht eine ganze Dimension aus.',
        solutionExplanation: 'Der Rang von $A$ ist immer exakt gleich der Anzahl der Singulärwerte $\\sigma_i > 0$ — hier also $2$!',
      },
      {
        id: 'la-svd-summary',
        type: 'summary',
        title: 'Merksatz: Singulärwertzerlegung (SVD)',
        keyTakeaways: [
          'Jede beliebige $m\\times n$-Matrix zerfällt in $A = U\\Sigma V^T$ (Drehen → Strecken → Drehen).',
          'Die Singulärwerte sind $\\sigma_i = \\sqrt{\\lambda_i(A^T A)} \\ge 0$.',
          'Anzahl der $\\sigma_i > 0$ = Rang; Produkt aller $\\sigma_i$ = $|\\det(A)|$.',
        ],
        keyFormulasLatex: [
          { label: 'SVD', latex: 'A = U\\cdot\\Sigma\\cdot V^T' },
        ],
        pitfallWarning:
          'Singulärwerte $\\sigma_i \\ge 0$ sind im Allgemeinen **NICHT** gleich den Eigenwerten $\\lambda_i$ (das gilt nur bei symmetrischen Matrizen bis aufs Vorzeichen: $\\sigma_i = |\\lambda_i|$)!',
      },
    ],
  },

  // =========================================================================
  // 12. SATZ VON CAYLEY-HAMILTON
  // =========================================================================
  {
    id: 'la-12-cayley-hamilton',
    courseId: 'linalg',
    moduleId: 'la-m3-spectral',
    order: 12,
    title: 'Satz von Cayley-Hamilton',
    subtitle: 'Warum jede Matrix ihr eigenes charakteristisches Polynom exakt zu 0 macht',
    estimatedMinutes: 5,
    concepts: ['Matrixpolynom p_A(A) = 0', 'Potenzen & Inverse ohne Mühe reduzieren'],
    keywords: ['Cayley-Hamilton', 'Charakteristisches Polynom', 'Spur', 'Determinante', 'Matrixpotenz'],
    cards: [
      {
        id: 'la-ch-problem',
        type: 'problem',
        badge: 'Algebra-Magie',
        title: 'Das immer geschlossene Vektordreieck',
        story:
          'Ziehe den Testvektor $\\vec{x}$ irgendwohin! Egal welches $\\vec{x}$ du wählst: Die drei Pfeile $A^2\\vec{x}$ (blau), $-\\operatorname{tr}(A)\\,A\\vec{x}$ (orange) und $+\\det(A)\\,\\vec{x}$ (grün) landen Kopf-an-Schwanz immer exakt wieder bei $\\vec{0}$!',
        question:
          'Warum gilt für **jede** $2\\times 2$-Matrix die Matrixgleichung $A^2 - \\operatorname{tr}(A)\\cdot A + \\det(A)\\cdot I = 0$?',
        animation: {
          scene: 'la-cayley-hamilton',
          controls: [
            { id: 'x1', label: 'x₁', min: -2.2, max: 2.2, step: 0.2, defaultValue: 1.4 },
            { id: 'x2', label: 'x₂', min: -1.8, max: 2.0, step: 0.2, defaultValue: 0.8 },
          ],
        },
      },
      {
        id: 'la-ch-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Cayley–Hamilton',
        explanation:
          'Setzt man eine quadratische Matrix $A$ in ihr eigenes charakteristisches Polynom $p_A(\\lambda) = \\det(A - \\lambda I)$ ein (und ersetzt den konstanten Term $c$ durch $c\\cdot I$), erhält man **immer die Nullmatrix**!',
        formulaLatex: 'p_A(A) = 0 \\quad\\xrightarrow{2\\times 2}\\quad A^2 - (a + d)\\cdot A + (ad - bc)\\cdot I = 0',
        prerequisites: ['Charakteristisches Polynom'],
        sideCards: [
          {
            id: 'la-ch-inv',
            tabLabel: 'Inverse per CH',
            kind: 'deep-dive',
            title: 'A⁻¹ und A¹⁰ aus Cayley-Hamilton ablesen',
            body: 'Stellt man $A^2 - \\operatorname{tr}(A)A + \\det(A)I = 0$ um und teilt durch $\\det(A)\\neq 0$ sowie $A$, steht sofort da: $A^{-1} = \\dfrac{1}{\\det A}(\\operatorname{tr}(A)I - A)$ — und $A^2 = \\operatorname{tr}(A)A - \\det(A)I$ reduziert jede hohe Potenz $A^n$ auf eine Linearkombination aus $A$ und $I$!',
            formulaLatex: 'A^{-1} = \\dfrac{1}{\\det(A)}\\big(\\operatorname{tr}(A)\\cdot I - A\\big)',
          },
        ],
      },
      {
        id: 'la-ch-derivation',
        type: 'derivation',
        title: 'Direkter lückenloser 2×2-Beweis',
        goalLatex: 'A^2 - (a+d)A + (ad-bc)I = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}',
        intro:
          'Warnung vor dem berühmten Scheinbeweis „$\\det(A - A\\cdot I) = \\det(0) = 0$“ (das ist ungültig, weil man eine Zahl mit einer Matrix verwechselt!). Stattdessen rechnen wir es für $2\\times 2$ lückenlos nach!',
        steps: [
          {
            id: 'la-ch-s0',
            title: 'A² explizit ausmultiplizieren',
            formulaLatex: 'A^2 = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = \\begin{pmatrix} a^2 + bc & b(a+d) \\\\ c(a+d) & bc + d^2 \\end{pmatrix}',
            ruleTag: 'Spalten-Kombination',
            whyDetail:
              'Auf der Nebendiagonale lässt sich in beiden Einträgen sofort $(a+d) = \\operatorname{tr}(A)$ ausklammern!',
            highlightAction: 'expand',
            animation: { scene: 'la-cayley-hamilton' },
          },
          {
            id: 'la-ch-s1',
            title: '−(a + d)·A abziehen',
            formulaLatex: 'A^2 - (a+d)A = \\begin{pmatrix} a^2 + bc - a^2 - ad & b(a+d) - b(a+d) \\\\ c(a+d) - c(a+d) & bc + d^2 - ad - d^2 \\end{pmatrix} = \\begin{pmatrix} bc - ad & 0 \\\\ 0 & bc - ad \\end{pmatrix}',
            ruleTag: 'Kürzen',
            whyDetail:
              'Die Nebendiagonale wird exakt $0$, und auf der Hauptdiagonale kürzen sich $a^2$ und $d^2$ komplett heraus — übrig bleibt genau $-\\det(A)\\cdot I$!',
            highlightAction: 'cancel',
            checkpoint: {
              prompt: 'Was bleibt übrig, wenn wir jetzt noch $+\\det(A)\\cdot I = +(ad - bc)\\cdot I$ addieren?',
              options: [
                { id: 'zero', labelLatex: '(-\\det A + \\det A)\\cdot I = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}' },
                { id: 'id', labelLatex: 'I' },
              ],
              correctOptionId: 'zero',
              explanation: 'Exakt die Nullmatrix — damit ist Cayley-Hamilton für alle $2\\times 2$-Matrizen bewiesen!',
            },
            animation: { scene: 'la-cayley-hamilton' },
          },
        ],
      },
      {
        id: 'la-ch-resolution',
        type: 'resolution',
        title: 'Auflösung: Das Polynom annulliert die Matrix',
        recapProblem: 'Warum schloss sich das Vektordreieck für jedes $\\vec{x}$?',
        solutionStepsLatex: [
          '\\big(A^2 - \\operatorname{tr}(A)A + \\det(A)I\\big)\\vec{x} = 0\\cdot\\vec{x} = \\vec{0}',
        ],
        finalAnswer: 'Da die Matrixkombination selbst die Nullmatrix ist, bildet sie jeden Vektor $\\vec{x}$ exakt auf $\\vec{0}$ ab.',
        takeaway: 'Nie wieder blind „$\\det(A - A) = 0$“ schreiben — der echte Grund ist die Adjunkten-Identität $A\\cdot\\operatorname{adj}(A) = \\det(A)I$!',
        animation: { scene: 'la-cayley-hamilton' },
      },
      {
        id: 'la-ch-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'A² ohne Matrixmultiplikation berechnen',
        prompt: 'Für $A = \\begin{pmatrix} 3 & 1 \\\\ 2 & 2 \\end{pmatrix}$ ist $\\operatorname{tr}(A) = 5$ und $\\det(A) = 4$. Wie lautet $A^2$ laut Cayley-Hamilton?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ok', latex: 'A^2 = 5A - 4I' },
            { id: 'w1', latex: 'A^2 = 5A + 4I' },
            { id: 'w2', latex: 'A^2 = 4A - 5I' },
          ],
          correctOptionId: 'ok',
        },
        hint: 'Stelle $A^2 - 5A + 4I = 0$ nach $A^2$ um.',
        solutionExplanation: '$A^2 = 5A - 4I = \\begin{pmatrix} 15-4 & 5 \\\\ 10 & 10-4 \\end{pmatrix} = \\begin{pmatrix} 11 & 5 \\\\ 10 & 6 \\end{pmatrix}$.',
      },
      {
        id: 'la-ch-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Gilt Cayley-Hamilton auch für nicht-diagonalisierbare Matrizen?',
        prompt: 'Gilt $p_A(A) = 0$ auch für eine Scherungsmatrix $S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, die gar nicht diagonalisierbar ist?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'yes', text: 'Ja! (S − I)² = [[0,1],[0,0]]² = 0 — der Satz gilt für ALLE quadratischen Matrizen!' },
            { id: 'no', text: 'Nein, nur für symmetrische Matrizen.' },
          ],
          correctOptionId: 'yes',
        },
        hint: 'Für $S$ ist $p_S(\\lambda) = (\\lambda - 1)^2$. Rechne $(S - I)^2$ aus!',
        solutionExplanation: '$S - I = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$, und dessen Quadrat ist exakt die Nullmatrix!',
      },
      {
        id: 'la-ch-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Warum der „1-Zeilen-Beweis“ falsch ist',
        prompt: 'Warum ist das Argument „Setze $\\lambda = A$ in $p_A(\\lambda) = \\det(A - \\lambda I)$, also $p_A(A) = \\det(A - A) = 0$“ **kein** gültiger Beweis?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'type', text: 'Typfehler! det(...) liefert eine Zahl (0), aber p_A(A) muss die NullMATRIX sein!' },
            { id: 'ok', text: 'Es ist ein völlig gültiger Beweis.' },
          ],
          correctOptionId: 'type',
        },
        hint: 'In $p_A(\\lambda) = \\det(A - \\lambda I)$ darf $\\lambda$ nur eine **Zahl** sein, keine Matrix!',
        solutionExplanation: 'Man darf eine Matrix nicht einfach in eine Determinante einsetzen — der echte Beweis für alle $n\\times n$ nutzt die Adjunkten-Identität!',
      },
      {
        id: 'la-ch-summary',
        type: 'summary',
        title: 'Merksatz: Cayley-Hamilton',
        keyTakeaways: [
          'Jede quadratische Matrix erfüllt ihr eigenes charakteristisches Polynom: $p_A(A) = 0$.',
          'Für $2\\times 2$ gilt immer $A^2 - \\operatorname{tr}(A)\\cdot A + \\det(A)\\cdot I = 0$.',
          'Ermöglicht die Berechnung von $A^{-1}$ und hohen Potenzen $A^n$ als Linearkombination kleinerer Potenzen.',
        ],
        keyFormulasLatex: [
          { label: 'Cayley-Hamilton (2×2)', latex: 'A^2 - \\operatorname{tr}(A)\\cdot A + \\det(A)\\cdot I = 0' },
        ],
        pitfallWarning:
          'Denke immer an die **Einheitsmatrix $I$** beim konstanten Term: Schreibe $+\\det(A)\\cdot I$, niemals nur $+\\det(A)$!',
      },
    ],
  },
];
