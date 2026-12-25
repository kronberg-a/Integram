import type { Lesson } from '@/types/lesson';

export const LINALG_MATHE_STERN_WAVE2_LESSONS: Lesson[] = [
  // =========================================================================
  // 13. AFFINER PUNKTRAUM A^3 VS. VERSCHIEBUNGSRAUM V^3
  // =========================================================================
  {
    id: 'la-13-affine-geometry',
    courseId: 'linalg',
    moduleId: 'la-m1-vectors',
    order: 4,
    title: 'Affiner Punktraum A³ vs. Verschiebungsraum V³',
    subtitle: 'Warum man zwei Punkte nicht addieren darf — die 3 Axiome der affinen Geometrie & Gruppenwirkung',
    estimatedMinutes: 5,
    concepts: ['Affiner Punktraum (3 Axiome)', 'Affines Koordinatensystem & Lagebeziehungen'],
    keywords: ['Affiner Raum', 'Chasles-Relation', 'Verschiebungsvektor', 'Gruppenwirkung', 'MA-3+'],
    matheSternBlocks: ['MA-3+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'la13-prob',
        type: 'problem',
        badge: 'MA-3+ · Exakte Geometrie',
        title: 'Warum ergibt „Berlin + München“ keinen Sinn — wohl aber „Berlin + 585 km Süd“?',
        story:
          'Verschiebe Punkt $P$ per Slider: Ein **Punkt** $P \\in A^3$ plus ein **Verschiebungsvektor** $\\vec{v} \\in V^3$ ergibt einen neuen Punkt $Q = P + \\vec{v}$. Zwei Punkte selbst haben jedoch keinen Ursprung und lassen sich nicht addieren!',
        question:
          'Wie trennt der HHG-Lehrplan sauber zwischen dem **affinen Punktraum** $A^3$ und dem **Vektorraum der Verschiebungen** $V^3$?',
        animation: {
          scene: 'la-affine-point-vector',
          controls: [
            { id: 'px', label: 'Startpunkt P (x)', min: 0.0, max: 1.6, step: 0.1, defaultValue: 0.8 },
          ],
        },
      },
      {
        id: 'la13-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die 3 Axiome des affinen Raums (A³, V³)',
        explanation:
          'Zu jedem Paar von Punkten $(P, Q) \\in A^3 \\times A^3$ gehört ein eindeutiger Verbindungsvektor $\\overrightarrow{PQ} \\in V^3$ (einfach transitive Wirkung der Gruppe $(V^3, +)$ auf $A^3$):',
        formulaLatex: '(1)\\; \\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR}, \\qquad (2)\\; \\forall\\,P\\in A^3,\\,\\vec{v}\\in V^3\\;\\exists!\\,Q\\in A^3:\\; \\overrightarrow{PQ}=\\vec{v}',
      },
      {
        id: 'la13-deriv',
        type: 'derivation',
        title: 'Folgerungen aus den affinen Axiomen (Chasles-Rechnen)',
        goalLatex: '\\overrightarrow{PP} = \\vec{0} \\qquad \\text{und} \\qquad \\overrightarrow{QP} = -\\overrightarrow{PQ}',
        intro: 'Alle gewohnten Rechenregeln für Verbindungsvektoren folgen rein logisch aus den 3 Axiomen — ganz ohne Koordinaten!',
        steps: [
          {
            id: 'la13-s1',
            title: '1. Nullvektor aus Chasles-Relation',
            formulaLatex: '\\overrightarrow{PP} + \\overrightarrow{PP} = \\overrightarrow{PP} \\implies \\overrightarrow{PP} = \\vec{0}',
            ruleTag: 'Axiom 1',
            whyDetail: 'Setze $Q = R = P$ in Axiom 1 und subtrahiere $\\overrightarrow{PP}$ auf beiden Seiten.',
            highlightAction: 'cancel',
          },
          {
            id: 'la13-s2',
            title: '2. Gegenvektor bei Punktvertauschung',
            formulaLatex: '\\overrightarrow{PQ} + \\overrightarrow{QP} = \\overrightarrow{PP} = \\vec{0} \\implies \\overrightarrow{QP} = -\\overrightarrow{PQ}',
            ruleTag: 'Inverses',
            whyDetail: 'Setze $R = P$ in Axiom 1 — sofort folgt, dass Umkehren der Pfeilrichtung das Vorzeichen dreht!',
            highlightAction: 'substitute',
          },
          {
            id: 'la13-s3',
            title: '3. Affines Koordinatensystem (Ursprung O + Basis)',
            formulaLatex: '\\overrightarrow{PQ} = \\overrightarrow{PO} + \\overrightarrow{OQ} = \\overrightarrow{OQ} - \\overrightarrow{OP} = \\vec{q} - \\vec{p}',
            ruleTag: 'Spitze minus Fuß',
            whyDetail: 'Erst nach Wahl eines festen Ursprungs $O \\in A^3$ und einer Basis von $V^3$ erhält jeder Punkt $P$ seinen Ortsvektor $\\vec{p} = \\overrightarrow{OP}$!',
            highlightAction: 'expand',
          },
        ],
      },
      {
        id: 'la13-res',
        type: 'resolution',
        title: 'Auflösung: Erst der Ursprung O macht Punkte zu Ortsvektoren',
        recapProblem: 'Warum ist „Spitze minus Fuß“ unabhängig vom Ursprung $O$?',
        solutionStepsLatex: [
          '\\overrightarrow{OQ} - \\overrightarrow{OP} = \\overrightarrow{PQ} \\quad \\text{(unabhängig von } O\\text{!)}',
        ],
        finalAnswer: 'Der Verbindungsvektor $\\overrightarrow{PQ}$ ist ein geometrisches Objekt in $V^3$, das gar nicht vom gewählten Ursprung abhängt.',
        takeaway: 'Die Parameterform einer Geraden $P + t\\cdot\\vec{v}$ ist exakt „Aufpunkt $\\in A^3$ + skalierter Verschiebungsvektor $\\in V^3$“!',
        animation: {
          scene: 'la-affine-point-vector',
          controls: [
            { id: 'px', label: 'P (x)', min: 0.0, max: 1.6, step: 0.1, defaultValue: 0.3 },
          ],
        },
      },
      {
        id: 'la13-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Typ-Check im affinen Raum: Was ist erlaubt?',
        prompt: 'Seien $P, Q \\in A^3$ Punkte und $\\vec{v} \\in V^3$ ein Vektor. Welcher Ausdruck ist im affinen Raum **unabhängig vom Ursprung** wohldefiniert?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'mid', latex: 'M = P + \\dfrac{1}{2}\\overrightarrow{PQ} \\text{ (Mittelpunkt der Strecke } PQ\\text{)}' },
            { id: 'sum', latex: 'P + Q \\text{ (Summe zweier Punkte)}' },
            { id: 'scal', latex: '3\\cdot P \\text{ (Skalieren eines Punktes)}' },
          ],
          correctOptionId: 'mid',
        },
        hint: 'Prüfe, was passiert, wenn du den Ursprung $O$ verschiebst — nur „Punkt + Vektor“ (oder Affinkombinationen mit Gewichtssumme $1$) bleiben invariant!',
        solutionExplanation: 'Genau! $P + \\frac{1}{2}\\overrightarrow{PQ}$ (oft abgekürzt $\\frac{1}{2}P + \\frac{1}{2}Q$, Gewichtssumme $1$) ist der echte geometrische Mittelpunkt — $P+Q$ hingegen ändert sich, wenn man den Ursprung verschiebt!',
      },
      {
        id: 'la13-sum',
        type: 'summary',
        title: 'Merksatz: Affiner Raum (A³, V³)',
        keyTakeaways: [
          'Punkte ($A^3$) und Verschiebungsvektoren ($V^3$) sind verschiedene Welten: $P + \\vec{v} = Q$, aber $P + Q$ ist verboten.',
          'Chasles-Relation $\\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR}$ liefert „Spitze minus Fuß“ $\\overrightarrow{PQ} = \\vec{q} - \\vec{p}$.',
          'Ein affines Koordinatensystem besteht aus einem Ursprung $O \\in A^3$ und einer Basis $(\\vec{b}_1, \\vec{b}_2, \\vec{b}_3)$ von $V^3$.',
        ],
        keyFormulasLatex: [
          { label: 'Chasles', latex: '\\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR}' },
        ],
        pitfallWarning: 'Schwerpunkt eines Dreiecks $\\frac{1}{3}(A+B+C)$ ist nur deshalb wohldefiniert, weil die Gewichte $\\frac{1}{3}+\\frac{1}{3}+\\frac{1}{3} = 1$ ergeben!',
      },
    ],
  },

  // =========================================================================
  // 14. CAUCHY-SCHWARZ-UNGLEICHUNG, KUGELN & TANGENTIALEBENEN
  // =========================================================================
  {
    id: 'la-14-cauchy-schwarz-spheres',
    courseId: 'linalg',
    moduleId: 'la-m1-vectors',
    order: 5,
    title: 'Cauchy-Schwarz, Kugeln & Tangentialebenen',
    subtitle: 'Der strenge Beweis der Cauchy-Schwarzschen Ungleichung und die Hessesche Geometrie von Kugeln im ℝ³',
    estimatedMinutes: 5,
    concepts: ['Cauchy-Schwarzsche Ungleichung (mit Beweis)', 'Kugelgleichung & Tangentialebene'],
    keywords: ['Cauchy-Schwarz', 'Ungleichung', 'Kugel', 'Tangentialebene', 'Skalarprodukt', 'MA-3+'],
    matheSternBlocks: ['MA-3+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'la14-prob',
        type: 'problem',
        badge: 'MA-3+ · Königin der Ungleichungen',
        title: 'Warum ist |⟨u, v⟩| niemals größer als ‖u‖ · ‖v‖?',
        story:
          'Drehe den Winkel $\\theta$: Rechts siehst du den Balken $|\\langle\\vec{u},\\vec{v}\\rangle|$ im Vergleich zu $\\|\\vec{u}\\|\\cdot\\|\\vec{v}\\|$. Gleichzeitig berührt die orange **Tangentialebene** die blaue Kugel immer genau senkrecht zum Radiusvektor $\\vec{v}$!',
        question:
          'Wie beweisen wir die **Cauchy-Schwarzsche Ungleichung** rein algebraisch für **beliebige** Dimensionen $\\mathbb{R}^n$ — ganz ohne $\\cos\\theta$ vorauszusetzen?',
        animation: {
          scene: 'la-cauchy-schwarz-sphere',
          controls: [
            { id: 'deg', label: 'Winkel θ', min: 0, max: 180, step: 5, defaultValue: 45, unit: '°' },
          ],
        },
      },
      {
        id: 'la14-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Cauchy-Schwarz & Kugel-Tangentialebene',
        explanation:
          'In jedem euklidischen Vektorraum gilt die **Cauchy-Schwarzsche Ungleichung** (erst sie erlaubt es überhaupt, den Winkel $\\cos\\theta = \\frac{\\langle u,v\\rangle}{\\|u\\|\\|v\\|} \\in [-1,1]$ in beliebigen Dimensionen zu definieren!). Und eine Kugel $K(M, r)$ hat im Berührpunkt $B$ die Tangentialebene:',
        formulaLatex: '|\\langle \\vec{u}, \\vec{v}\\rangle| \\le \\|\\vec{u}\\|\\cdot\\|\\vec{v}\\|, \\qquad (\\vec{x} - \\vec{m})\\cdot(\\vec{b} - \\vec{m}) = r^2',
      },
      {
        id: 'la14-deriv',
        type: 'derivation',
        title: 'Strenger Beweis der Cauchy-Schwarzschen Ungleichung',
        goalLatex: '|\\langle \\vec{u}, \\vec{v}\\rangle|^2 \\le \\langle \\vec{u}, \\vec{u}\\rangle \\cdot \\langle \\vec{v}, \\vec{v}\\rangle',
        intro: 'Der Trick mit dem nicht-negativen quadratischen Polynom $p(t) = \\|\\vec{u} + t\\vec{v}\\|^2 \\ge 0$ funktioniert in jedem Skalarproduktraum!',
        steps: [
          {
            id: 'la14-s1',
            title: '1. Sonderfall v = 0 und Ansatz für v ≠ 0',
            formulaLatex: 'p(t) := \\|\\vec{u} + t\\vec{v}\\|^2 = \\langle\\vec{u}+t\\vec{v},\\, \\vec{u}+t\\vec{v}\\rangle \\ge 0 \\quad \\forall\\,t\\in\\mathbb{R}',
            ruleTag: 'Positivität',
            whyDetail: 'Für $\\vec{v} = \\vec{0}$ steht $0 \\le 0$ (trivial). Für $\\vec{v} \\neq \\vec{0}$ ist die Norm zum Quadrat für jedes reelle $t$ niemals negativ!',
            highlightAction: 'neutral',
          },
          {
            id: 'la14-s2',
            title: '2. Bilinearität ausmultiplizieren',
            formulaLatex: 'p(t) = \\|\\vec{v}\\|^2\\cdot t^2 + 2\\langle\\vec{u},\\vec{v}\\rangle\\cdot t + \\|\\vec{u}\\|^2 \\ge 0',
            ruleTag: 'Parabel ≥ 0',
            whyDetail: 'Das ist eine nach oben geöffnete Parabel in $t$ (da $\\|\\vec{v}\\|^2 > 0$), die niemals unter die $t$-Achse fällt!',
            highlightAction: 'expand',
          },
          {
            id: 'la14-s3',
            title: '3. Diskriminante ≤ 0 (oder Minimum t* einsetzen)',
            formulaLatex: '\\Delta = (2\\langle\\vec{u},\\vec{v}\\rangle)^2 - 4\\|\\vec{v}\\|^2\\|\\vec{u}\\|^2 \\le 0 \\iff |\\langle\\vec{u},\\vec{v}\\rangle| \\le \\|\\vec{u}\\|\\cdot\\|\\vec{v}\\|',
            ruleTag: 'Diskriminante',
            whyDetail: 'Eine Parabel mit $p(t) \\ge 0$ hat höchstens eine Nullstelle, also ist ihre Diskriminante $\\Delta \\le 0$. Gleichheit gilt genau dann, wenn $\\vec{u} + t\\vec{v} = \\vec{0}$ (lineare Abhängigkeit)!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'la14-res',
        type: 'resolution',
        title: 'Auflösung: Eine Parabel beweist die wichtigste Ungleichung der LinAlg',
        recapProblem: 'Wann gilt Gleichheit in Cauchy-Schwarz?',
        solutionStepsLatex: [
          '|\\langle \\vec{u},\\vec{v}\\rangle| = \\|\\vec{u}\\|\\|\\vec{v}\\| \\iff \\vec{u}, \\vec{v} \\text{ linear abhängig}',
        ],
        finalAnswer: 'Aus Cauchy-Schwarz folgt in 2 Zeilen die Dreiecksungleichung $\\|\\vec{u}+\\vec{v}\\| \\le \\|\\vec{u}\\| + \\|\\vec{v}\\|$ — die Grundlage jeder metrischen Geometrie!',
        takeaway: 'Die Tangentialebene an eine Kugel $K(M,r)$ im Punkt $B$ erhältst du sofort über das Skalarprodukt $(\\vec{x}-\\vec{m})\\cdot(\\vec{b}-\\vec{m}) = r^2$.',
        animation: {
          scene: 'la-cauchy-schwarz-sphere',
          controls: [
            { id: 'deg', label: 'Winkel θ', min: 0, max: 180, step: 5, defaultValue: 0, unit: '°' },
          ],
        },
      },
      {
        id: 'la14-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Cauchy-Schwarz per Diskriminante',
        prompt: 'Setze den algebraischen Beweis der Cauchy-Schwarzschen Ungleichung in der richtigen Reihenfolge zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '|\\langle\\vec{u},\\vec{v}\\rangle| \\le \\|\\vec{u}\\|\\cdot\\|\\vec{v}\\|',
          steps: [
            { id: 'pos', label: 'Ansatz', content: 'Betrachte für $\\vec{v} \\neq \\vec{0}$ das Quadrat $p(t) = \\|\\vec{u} + t\\vec{v}\\|^2 \\ge 0$.' },
            { id: 'exp', label: 'Ausmultipl.', content: 'Bilinearität liefert $p(t) = \\|\\vec{v}\\|^2 t^2 + 2\\langle\\vec{u},\\vec{v}\\rangle t + \\|\\vec{u}\\|^2 \\ge 0$.' },
            { id: 'disc', label: 'Diskriminante', content: 'Da $p(t) \\ge 0$ für alle $t \\in \\mathbb{R}$, gilt $\\Delta = 4\\langle\\vec{u},\\vec{v}\\rangle^2 - 4\\|\\vec{v}\\|^2\\|\\vec{u}\\|^2 \\le 0$.' },
            { id: 'sqrt', label: 'Wurzel', content: 'Umstellen und Wurzelziehen ergibt $|\\langle\\vec{u},\\vec{v}\\rangle| \\le \\|\\vec{u}\\|\\cdot\\|\\vec{v}\\|$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Nutze einfach $\\langle\\vec{u},\\vec{v}\\rangle = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$ und $|\\cos\\theta| \\le 1$.',
              wrongReason: 'Zirkelschluss im $\\mathbb{R}^n$! Im $n$-dimensionalen Raum wird der Winkel $\\theta$ erst ÜBER Cauchy-Schwarz definiert!',
            },
          ],
          correctOrder: ['pos', 'exp', 'disc', 'sqrt'],
        },
        hint: 'Starte mit $\\|\\vec{u}+t\\vec{v}\\|^2 \\ge 0$, multipliziere aus, nutze $\\Delta \\le 0$ und ziehe die Wurzel.',
        solutionExplanation: 'Perfekt! Kein Zirkelschluss — funktioniert im $\\mathbb{R}^n$ und sogar in unendlich-dimensionalen Funktionenräumen!',
      },
      {
        id: 'la14-sum',
        type: 'summary',
        title: 'Merksatz: Cauchy-Schwarz & Kugeln',
        keyTakeaways: [
          'Cauchy-Schwarz: $|\\langle\\vec{u},\\vec{v}\\rangle| \\le \\|\\vec{u}\\|\\|\\vec{v}\\|$; Gleichheit $\\iff$ linear abhängig.',
          'Kugel $K(M,r)$: $\\|\\vec{x}-\\vec{m}\\|^2 = r^2$; Tangentialebene in $B \\in K$: $(\\vec{x}-\\vec{m})\\cdot(\\vec{b}-\\vec{m}) = r^2$.',
          'Lage Ebene $E$ zu Kugel $K(M,r)$: Prüfe HNF-Abstand $d(M, E)$ vs. Radius $r$ ($< r$ Schnittkreis, $= r$ Tangentialebene, $> r$ disjunkt).',
        ],
        keyFormulasLatex: [
          { label: 'Tangentialebene', latex: '(\\vec{x} - \\vec{m})\\cdot(\\vec{b} - \\vec{m}) = r^2' },
        ],
        pitfallWarning: 'Bei Tangentialebenen-Aufgaben prüfen, ob der gegebene Punkt $B$ wirklich AUF der Kugel liegt ($\\|\\vec{b}-\\vec{m}\\| = r$)!',
      },
    ],
  },

  // =========================================================================
  // 15. ABSTRAKTE LINEARE ABBILDUNGEN & DIMENSIONSSATZ
  // =========================================================================
  {
    id: 'la-15-linear-maps-rank-nullity',
    courseId: 'linalg',
    moduleId: 'la-m2-matrices',
    order: 5,
    title: 'Lineare Abbildungen & Dimensionssatz',
    subtitle: 'Strukturverträglichkeit, Kern & Bild als Unterräume und der Hauptsatz dim V = dim ker(f) + dim im(f)',
    estimatedMinutes: 5,
    concepts: ['Lineare Abbildung, Kern & Bild', 'Dimensionssatz (Rang-Nullitäts-Satz)'],
    keywords: ['Lineare Abbildung', 'Dimensionssatz', 'Kern', 'Bild', 'Injektivität', 'MA-3+'],
    matheSternBlocks: ['MA-3+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'la15-prob',
        type: 'problem',
        badge: 'MA-3+ · Herz der Linearen Algebra',
        title: 'Wohin verschwinden verlorene Dimensionen einer Abbildung?',
        story:
          'Ziehe am **Rang-Slider $r$** einer linearen Abbildung $f: \\mathbb{R}^3 \\to \\mathbb{R}^3$: Jede Dimension, die im Bild $\\operatorname{im}(f)$ verloren geht, taucht exakt im Kern $\\ker(f)$ wieder auf — die Summe bleibt immer $3$!',
        question:
          'Wie beweisen wir den **Dimensionssatz** $\\dim V = \\dim\\ker(f) + \\dim\\operatorname{im}(f)$ sauber mit dem Basisergänzungssatz?',
        animation: {
          scene: 'la-rank-nullity-split',
          controls: [
            { id: 'r', label: 'Rang r = dim im(f)', min: 0, max: 3, step: 1, defaultValue: 2 },
          ],
        },
      },
      {
        id: 'la15-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Strukturverträglichkeit, Kern & Bild',
        explanation:
          'Eine Abbildung $f: V \\to W$ heißt **linear**, wenn $f(\\vec{u}+\\vec{v}) = f(\\vec{u})+f(\\vec{v})$ und $f(\\lambda\\vec{u}) = \\lambda f(\\vec{u})$ gilt. Dann ist $\\ker(f) = \\{\\vec{v}\\in V \\mid f(\\vec{v})=\\vec{0}\\}$ ein Unterraum von $V$, und $\\operatorname{im}(f) = f(V)$ ein Unterraum von $W$:',
        formulaLatex: '\\dim(V) = \\dim\\ker(f) + \\dim\\operatorname{im}(f), \\qquad f \\text{ injektiv} \\iff \\ker(f) = \\{\\vec{0}\\}',
      },
      {
        id: 'la15-deriv',
        type: 'derivation',
        title: 'Beweis des Dimensionssatzes über Basisergänzung',
        goalLatex: '\\dim(V) = \\dim\\ker(f) + \\dim\\operatorname{im}(f)',
        intro: 'Dieser Beweis gehört zu den schönsten der gesamten Linearen Algebra I:',
        steps: [
          {
            id: 'la15-s1',
            title: '1. Basis des Kerns zu einer Basis von V ergänzen',
            formulaLatex: '\\text{Basis von } \\ker(f):\\; (\\vec{u}_1,\\dots,\\vec{u}_k) \\;\\xrightarrow{\\text{ergänzen}}\\; (\\vec{u}_1,\\dots,\\vec{u}_k,\\, \\vec{w}_1,\\dots,\\vec{w}_r) \\text{ Basis von } V',
            ruleTag: 'Basisergänzung',
            whyDetail: 'Damit gilt automatisch $\\dim(V) = k + r$. Wir müssen nur noch zeigen, dass $(f(\\vec{w}_1), \\dots, f(\\vec{w}_r))$ eine Basis von $\\operatorname{im}(f)$ ist!',
            highlightAction: 'expand',
          },
          {
            id: 'la15-s2',
            title: '2. Erzeugendensystem von im(f)',
            formulaLatex: 'f\\!\\left(\\sum \\alpha_i\\vec{u}_i + \\sum \\beta_j\\vec{w}_j\\right) = \\underbrace{\\sum \\alpha_i f(\\vec{u}_i)}_{=\\,\\vec{0}} + \\sum \\beta_j f(\\vec{w}_j)',
            ruleTag: 'f(uᵢ) = 0',
            whyDetail: 'Die Kernvektoren fallen weg — die $r$ Bildvektoren $f(\\vec{w}_1), \\dots, f(\\vec{w}_r)$ erzeugen das gesamte Bild!',
            highlightAction: 'cancel',
          },
          {
            id: 'la15-s3',
            title: '3. Lineare Unabhängigkeit der Bildvektoren',
            formulaLatex: '\\sum \\beta_j f(\\vec{w}_j) = \\vec{0} \\implies f\\!\\left(\\sum \\beta_j\\vec{w}_j\\right) = \\vec{0} \\implies \\sum \\beta_j\\vec{w}_j \\in \\ker(f)',
            ruleTag: 'Fazit',
            whyDetail: 'Da $\\vec{u}_1,\\dots,\\vec{u}_k,\\vec{w}_1,\\dots,\\vec{w}_r$ linear unabhängig sind, folgt $\\beta_1 = \\dots = \\beta_r = 0$. Also $\\dim\\operatorname{im}(f) = r$ und $\\dim V = k + r$!',
            highlightAction: 'neutral',
          },
        ],
      },
      {
        id: 'la15-res',
        type: 'resolution',
        title: 'Auflösung: Quadratische Matrizen — injektiv ⇔ surjektiv ⇔ bijektiv!',
        recapProblem: 'Was folgt für $f: \\mathbb{R}^n \\to \\mathbb{R}^n$ aus dem Dimensionssatz?',
        solutionStepsLatex: [
          '\\dim\\ker(f) = 0 \\iff \\dim\\operatorname{im}(f) = n \\iff A_f \\text{ invertierbar}',
        ],
        finalAnswer: 'Bei gleicher Dimension $\\dim V = \\dim W$ sind Injektivität, Surjektivität und Invertierbarkeit alle äquivalent!',
        takeaway: 'Die Spalten der Darstellungsmatrix $A_f$ sind exakt die Bilder $f(\\vec{e}_1), \\dots, f(\\vec{e}_n)$ — daher ist $\\operatorname{rg}(A_f) = \\dim\\operatorname{im}(f)$.',
        animation: {
          scene: 'la-rank-nullity-split',
          controls: [
            { id: 'r', label: 'Rang r', min: 0, max: 3, step: 1, defaultValue: 3 },
          ],
        },
      },
      {
        id: 'la15-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Dimensionssatz-Check: Injektiv oder surjektiv?',
        prompt: 'Kann eine lineare Abbildung $f: \\mathbb{R}^4 \\to \\mathbb{R}^3$ **injektiv** sein?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: 'Nein! Da $\\dim\\operatorname{im}(f) \\le 3$ ist, erzwingt der Dimensionssatz $\\dim\\ker(f) = 4 - \\dim\\operatorname{im}(f) \\ge 1$.' },
            { id: 'yes', text: 'Ja, wenn alle 4 Spalten von $A_f$ verschieden sind.' },
            { id: 'det', text: 'Ja, falls $\\det(A_f) \\neq 0$.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Setze $\\dim V = 4$ und $\\dim\\operatorname{im}(f) \\le \\dim(\\mathbb{R}^3) = 3$ in den Dimensionssatz ein!',
        solutionExplanation: 'Perfekt! Eine $3\\times 4$-Matrix hat immer mindestens eine freie Variable ($\\dim\\ker \\ge 1$) — sie kann niemals injektiv sein.',
      },
      {
        id: 'la15-sum',
        type: 'summary',
        title: 'Merksatz: Lineare Abbildungen & Dimensionssatz',
        keyTakeaways: [
          'Linearität: $f(\\lambda\\vec{u} + \\mu\\vec{v}) = \\lambda f(\\vec{u}) + \\mu f(\\vec{v})$ (insbesondere immer $f(\\vec{0}) = \\vec{0}$!).',
          'Dimensionssatz: $\\dim V = \\dim\\ker(f) + \\dim\\operatorname{im}(f)$.',
          'Injektivitätstest für lineare Abbildungen: $f$ injektiv $\\iff \\ker(f) = \\{\\vec{0}\\}$.',
        ],
        keyFormulasLatex: [
          { label: 'Dimensionssatz', latex: '\\dim(V) = \\dim\\ker(f) + \\dim\\operatorname{im}(f)' },
        ],
        pitfallWarning: 'Eine affine Verschiebung $g(\\vec{x}) = A\\vec{x} + \\vec{b}$ mit $\\vec{b} \\neq \\vec{0}$ ist NICHT linear, weil $g(\\vec{0}) = \\vec{b} \\neq \\vec{0}$!',
      },
    ],
  },

  // =========================================================================
  // 16. MARKOV-KETTEN, PRODUKTIONSPROZESSE & FIXVEKTOREN
  // =========================================================================
  {
    id: 'la-16-markov-processes',
    courseId: 'linalg',
    moduleId: 'la-m3-spectral',
    order: 6,
    title: 'Markov-Ketten & Produktionsprozesse',
    subtitle: 'Übergangsmatrizen, mehrstufige Materialverflechtungen und stabile Grenzverteilungen A·v* = v*',
    estimatedMinutes: 5,
    concepts: ['Stochastische Matrizen & Markov-Ketten', 'Grenzverteilung als Fixvektor A·v* = v*'],
    keywords: ['Markov-Kette', 'Übergangsmatrix', 'Fixvektor', 'Produktionsprozess', 'MA-3+'],
    matheSternBlocks: ['MA-3+'],
    hasRigorousProof: false,
    cards: [
      {
        id: 'la16-prob',
        type: 'problem',
        badge: 'MA-3+ · Abitur-Anwendung',
        title: 'Warum pendelt sich eine Markov-Kette immer auf dasselbe Gleichgewicht ein?',
        story:
          'Erhöhe den Zeitschritt $k$: Obwohl am Anfang $100\\%$ in Zustand $A$ starten, wandern die Balken $P(A)$ und $P(B)$ unaufhaltsam auf die gestrichelte **Grenzverteilung** $60\\% / 40\\%$ zu!',
        question:
          'Wie berechnet man diese stabile **Grenzverteilung** $\\vec{v}^*$ direkt über ein lineares Gleichungssystem — ganz ohne $A^{100}$ auszurechnen?',
        animation: {
          scene: 'la-markov-chain',
          controls: [
            { id: 'k', label: 'Zeitschritt k', min: 0, max: 12, step: 1, defaultValue: 2 },
          ],
        },
      },
      {
        id: 'la16-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Stochastische Matrix & Fixvektor-Gleichung',
        explanation:
          'In einer **Übergangsmatrix** $A$ steht in Spalte $j$, wie sich Zustand $j$ auf die Folgezustände verteilt — daher ist jede **Spaltensumme gleich $1$**. Die stationäre Grenzverteilung $\\vec{v}^*$ ändert sich durch einen weiteren Schritt nicht mehr (Eigenvektor zum Eigenwert $\\lambda = 1$):',
        formulaLatex: 'A\\vec{v}^* = \\vec{v}^* \\iff (A - I)\\vec{v}^* = \\vec{0} \\quad \\text{mit } \\sum_i v_i^* = 1',
      },
      {
        id: 'la16-deriv',
        type: 'derivation',
        title: 'Berechnung des Fixvektors für A = [[0,8, 0,3], [0,2, 0,7]]',
        goalLatex: '\\begin{pmatrix}0{,}8 & 0{,}3\\\\0{,}2 & 0{,}7\\end{pmatrix}\\begin{pmatrix}a\\\\b\\end{pmatrix} = \\begin{pmatrix}a\\\\b\\end{pmatrix}, \\quad a + b = 1',
        intro: 'Wir lösen das homogene System $(A - I)\\vec{v}^* = \\vec{0}$ zusammen mit der Normierung $a + b = 1$:',
        steps: [
          {
            id: 'la16-s1',
            title: '1. Einheitsmatrix I abziehen',
            formulaLatex: '(A - I)\\vec{v}^* = \\begin{pmatrix}-0{,}2 & 0{,}3\\\\0{,}2 & -0{,}3\\end{pmatrix}\\begin{pmatrix}a\\\\b\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\end{pmatrix}',
            ruleTag: 'A − I',
            whyDetail: 'Weil die Spaltensummen von $A$ gleich $1$ sind, addieren sich die Zeilen von $A - I$ immer zu $0$ — eine Zeile ist also automatisch redundant!',
            highlightAction: 'neutral',
          },
          {
            id: 'la16-s2',
            title: '2. Verhältnis aus Zeile 1 ablesen',
            formulaLatex: '-0{,}2\\,a + 0{,}3\\,b = 0 \\iff 2a = 3b \\iff a = \\dfrac{3}{2}\\,b',
            ruleTag: 'Umstellen',
            whyDetail: 'Alle Fixvektoren liegen auf der Ursprungsgeraden $\\operatorname{span}\\!\\binom{3}{2}$.',
            highlightAction: 'factor',
          },
          {
            id: 'la16-s3',
            title: '3. Normierung a + b = 1 einsetzen',
            formulaLatex: '\\dfrac{3}{2}b + b = \\dfrac{5}{2}b = 1 \\implies b = 0{,}4,\\; a = 0{,}6 \\implies \\vec{v}^* = \\begin{pmatrix}0{,}6\\\\0{,}4\\end{pmatrix}',
            ruleTag: 'Normieren',
            whyDetail: 'Das Gleichgewicht $60\\%$ in $A$ und $40\\%$ in $B$ ist völlig unabhängig von der Startverteilung $\\vec{v}_0$!',
            highlightAction: 'substitute',
          },
        ],
      },
      {
        id: 'la16-res',
        type: 'resolution',
        title: 'Auflösung: Spaltensumme 1 garantiert Eigenwert λ = 1!',
        recapProblem: 'Warum hat jede stochastische Matrix immer mindestens einen Fixvektor?',
        solutionStepsLatex: [
          '\\text{Zeilen von } (A-I) \\text{ addieren sich zu } \\vec{0}^T \\implies \\det(A-I) = 0 \\implies \\ker(A-I) \\neq \\{\\vec{0}\\}',
        ],
        finalAnswer: 'Weil die Zeilen von $A - I$ linear abhängig sind, ist $\\lambda = 1$ garantiert immer Eigenwert jeder stochastischen Matrix!',
        takeaway: 'Auch mehrstufige Produktionsprozesse funktionieren exakt so: Rohstoffe $\\xrightarrow{R}$ Zwischenprodukte $\\xrightarrow{Z}$ Endprodukte $\\implies$ Gesamtmatrix $G = R \\cdot Z$.',
        animation: {
          scene: 'la-markov-chain',
          controls: [
            { id: 'k', label: 'Zeitschritt k', min: 0, max: 12, step: 1, defaultValue: 10 },
          ],
        },
      },
      {
        id: 'la16-ex1',
        type: 'exercise',
        category: 'calculation',
        title: 'Produktionsprozess-Check: Reihenfolge der Matrizen!',
        prompt: 'Matrix $A$ gibt an, wie viele Rohstoffe pro Zwischenprodukt nötig sind; Matrix $B$ gibt an, wie viele Zwischenprodukte pro Endprodukt nötig sind. Welche Matrix liefert die Rohstoffe pro Endprodukt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ab', latex: 'G = A \\cdot B \\text{ (erst } B\\text{, dann } A\\text{ auf den Endprodukt-Vektor } \\vec{e}\\text{ anwenden!)}' },
            { id: 'ba', latex: 'G = B \\cdot A' },
            { id: 'sum', latex: 'G = A + B' },
          ],
          correctOptionId: 'ab',
        },
        hint: 'Multipliziere von rechts nach links: $\\vec{z} = B\\vec{e}$ (Zwischenprodukte) und dann $\\vec{r} = A\\vec{z} = A(B\\vec{e}) = (AB)\\vec{e}$!',
        solutionExplanation: 'Genau! Von rechts nach links denken schützt vor dem häufigsten Matrixmultiplikations-Dreher im Abitur!',
      },
      {
        id: 'la16-sum',
        type: 'summary',
        title: 'Merksatz: Markov-Ketten & Prozesse',
        keyTakeaways: [
          'Stochastische Übergangsmatrix: Einträge $\\ge 0$, jede **Spaltensumme** $= 1$.',
          'Grenzverteilung (Fixvektor): Löse $(A - I)\\vec{v}^* = \\vec{0}$ zusammen mit $\\sum v_i^* = 1$.',
          'Mehrstufige Produktion: $\\vec{r} = A\\cdot(B\\cdot\\vec{e}) = (A\\cdot B)\\cdot\\vec{e}$.',
        ],
        keyFormulasLatex: [
          { label: 'Fixvektor', latex: '(A - I)\\vec{v}^* = \\vec{0}, \\qquad \\sum_i v_i^* = 1' },
        ],
        pitfallWarning: 'Nicht jede stochastische Matrix konvergiert gegen einen eindeutigen Fixvektor — z. B. oszilliert die Tauschmatrix $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ endlos hin und her!',
      },
    ],
  },
];
