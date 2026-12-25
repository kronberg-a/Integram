import type { Lesson } from '@/types/lesson';

export const MAE_COMPLEX_LESSONS: Lesson[] = [
  // =========================================================================
  // 11. DER KÖRPER C & UNMÖGLICHKEIT EINER ANORDNUNG
  // =========================================================================
  {
    id: 'mae-11-complex-field',
    courseId: 'mae',
    moduleId: 'mae-m4-complex',
    order: 11,
    title: 'Der Körper ℂ & Nicht-Anordnbarkeit',
    subtitle: 'Division per Konjugation, Drehstreckung in der Gauß-Ebene und warum i weder > 0 noch < 0 sein kann',
    estimatedMinutes: 5,
    concepts: ['Körperaxiome & Polardarstellung in ℂ', 'Unmöglichkeit einer Anordnung auf ℂ'],
    keywords: ['Komplexe Zahlen', 'Gauß-Ebene', 'Polarkoordinaten', 'Konjugation', 'Anordnung'],
    matheSternBlocks: ['maE', 'MA-2+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae11-prob',
        type: 'problem',
        badge: 'maE / MA-2+ · Zahlenbereichserweiterung',
        title: 'Was macht die Multiplikation zweier komplexer Zahlen geometrisch?',
        story:
          'Ziehe an den Slidern für Betrag $r_2$ und Winkel $\\varphi_2$: Beim Produkt $z_1 \\cdot z_2$ werden die Längen **multipliziert**, während die Winkel **addiert** werden — eine reine Drehstreckung in der Gauß-Ebene!',
        question:
          'Wie bildet man das Inverse $\\dfrac{1}{z}$ in $\\mathbb{C}$ — und warum verlieren wir beim Übergang von $\\mathbb{R}$ zu $\\mathbb{C}$ zwingend die Kleiner-Relation $<$?',
        animation: {
          scene: 'mae-complex-multiply',
          controls: [
            { id: 'r2', label: 'Betrag r₂', min: 0.5, max: 2.2, step: 0.1, defaultValue: 1.4 },
            { id: 'phi2', label: 'Winkel φ₂', min: 0, max: 180, step: 5, defaultValue: 50, unit: '°' },
          ],
        },
      },
      {
        id: 'mae11-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Konjugation, Inverses & Polardarstellung',
        explanation:
          'Für $z = a + b\\cdot i \\in \\mathbb{C}$ ist $\\bar{z} = a - b\\cdot i$ die konjugiert komplexe Zahl mit $z\\cdot\\bar{z} = a^2 + b^2 = |z|^2 \\in \\mathbb{R}$. Damit wird jede Division sofort reell im Nenner:',
        formulaLatex: '\\dfrac{1}{z} = \\dfrac{\\bar{z}}{|z|^2} = \\dfrac{a - b\\cdot i}{a^2 + b^2}, \\qquad z = r\\cdot(\\cos\\varphi + i\\sin\\varphi) = r\\cdot e^{i\\varphi}',
      },
      {
        id: 'mae11-deriv',
        type: 'derivation',
        title: 'Pflichtbeweis: Der Körper ℂ kann nicht angeordnet werden!',
        goalLatex: '\\neg\\,\\exists\\text{ verträgliche Ordnung } < \\text{ auf } \\mathbb{C}',
        intro: 'Einer der elegantesten Widerspruchsbeweise aus dem HHG-Lehrplan (maE / 2. Semester):',
        steps: [
          {
            id: 'mae11-s1',
            title: 'Annahme: Es gibt eine verträgliche Ordnung < auf ℂ',
            formulaLatex: '\\text{In jedem angeordneten Körper gilt: } x \\neq 0 \\implies x^2 > 0',
            ruleTag: 'Ordnungsaxiome',
            whyDetail: 'Denn ist $x > 0$, liefert Multiplikation mit $x > 0$ sofort $x^2 > 0$; ist $x < 0$, so ist $-x > 0$ und daher $x^2 = (-x)^2 > 0$.',
            highlightAction: 'neutral',
          },
          {
            id: 'mae11-s2',
            title: 'Auf x = 1 und x = i anwenden',
            formulaLatex: '1 = 1^2 > 0 \\qquad \\text{und} \\qquad -1 = i^2 > 0',
            ruleTag: 'Quadrate > 0',
            whyDetail: 'Sowohl $1 \\neq 0$ als auch $i \\neq 0$ müssen positive Quadrate haben!',
            highlightAction: 'substitute',
          },
          {
            id: 'mae11-s3',
            title: 'Beide Ungleichungen addieren → Widerspruch!',
            formulaLatex: '1 + (-1) > 0 + 0 \\iff 0 > 0 \\quad \\text{Widerspruch!}',
            ruleTag: 'Widerspruch',
            whyDetail: 'Da $0 > 0$ unmöglich ist, existiert keine mit Addition und Multiplikation verträgliche Ordnung auf $\\mathbb{C}$!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'mae11-res',
        type: 'resolution',
        title: 'Auflösung: Wir tauschen Ordnung gegen algebraische Vollständigkeit',
        recapProblem: 'Was gewinnen und was verlieren wir in $\\mathbb{C}$?',
        solutionStepsLatex: [
          'z_1 z_2 = r_1 r_2\\, e^{i(\\varphi_1 + \\varphi_2)}, \\qquad \\text{kein } < \\text{ auf } \\mathbb{C}',
        ],
        finalAnswer: 'In $\\mathbb{C}$ hat jede Zahl $z \\neq 0$ ein Inverses $\\frac{\\bar{z}}{|z|^2}$ — aber Vergleiche wie $i > 0$ sind sinnlos (vergleichen darf man nur Beträge $|z_1| < |z_2|$!).',
        takeaway: 'Die Drehstreckung $z_1 z_2$ macht Potenzen und Wurzeln in Polarkoordinaten kinderleicht.',
        animation: {
          scene: 'mae-complex-multiply',
          controls: [
            { id: 'r2', label: 'r₂', min: 0.5, max: 2.2, step: 0.1, defaultValue: 1.0 },
            { id: 'phi2', label: 'φ₂', min: 0, max: 180, step: 5, defaultValue: 90, unit: '°' },
          ],
        },
      },
      {
        id: 'mae11-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Warum ist ℂ nicht anordnbar?',
        prompt: 'Setze den Widerspruchsbeweis gegen eine Ordnung auf $\\mathbb{C}$ sauber zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\mathbb{C} \\text{ ist kein angeordneter Körper}',
          steps: [
            { id: 'sq', label: 'Vorarbeit', content: 'In jedem angeordneten Körper gilt für alle $x \\neq 0$: $x^2 > 0$.' },
            { id: 'one', label: 'Für 1 & i', content: 'Wegen $1 \\neq 0$ und $i \\neq 0$ folgt $1 = 1^2 > 0$ und $-1 = i^2 > 0$.' },
            { id: 'add', label: 'Addieren', content: 'Addition beider Ungleichungen liefert $0 = 1 + (-1) > 0$ — Widerspruch!' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Wir definieren einfach $i > 0$, dann ist $i^2 = -1$ eben auch positiv und alles passt.',
              wrongReason: 'Genau das erzeugt den Widerspruch zu $1 > 0$, weil die Summe zweier positiver Zahlen $1 + (-1) = 0$ strikt positiv sein müsste!',
            },
          ],
          correctOrder: ['sq', 'one', 'add'],
        },
        hint: 'Quadrate sind positiv $\\to$ anwenden auf $1$ und $i$ $\\to$ addieren zu $0 > 0$.',
        solutionExplanation: 'Perfekt! Dieser 3-Zeiler ist ein echter HHG-Mathe*-Liebling.',
      },
      {
        id: 'mae11-sum',
        type: 'summary',
        title: 'Merksatz: Der Körper ℂ',
        keyTakeaways: [
          'Division in $\\mathbb{C}$: Mit der konjugierten Zahl $\\bar{z}$ erweitern $\\implies \\dfrac{1}{z} = \\dfrac{\\bar{z}}{|z|^2}$.',
          'Geometrisch ist $z_1 \\cdot z_2$ eine Drehstreckung: Beträge multiplizieren, Winkel addieren.',
          '$\\mathbb{C}$ kann nicht verträglich angeordnet werden ($1^2 > 0$ und $i^2 = -1 > 0 \\implies 0 > 0$).',
        ],
        keyFormulasLatex: [
          { label: 'Inverses', latex: 'z^{-1} = \\dfrac{\\bar{z}}{|z|^2}' },
        ],
        pitfallWarning: 'Schreibe niemals $2 + i > 1 + 3i$! Ungleichungen sind nur für reelle Größen wie $|z|$, $\\operatorname{Re}(z)$ oder $\\operatorname{Im}(z)$ erlaubt.',
      },
    ],
  },

  // =========================================================================
  // 12. SATZ VON MOIVRE, n-TE WURZELN & FUNDAMENTALSATZ DER ALGEBRA
  // =========================================================================
  {
    id: 'mae-12-moivre-fta',
    courseId: 'mae',
    moduleId: 'mae-m4-complex',
    order: 12,
    title: 'Satz von Moivre & Fundamentalsatz der Algebra',
    subtitle: 'Reguläre n-Ecke der Einheitswurzeln, quadratische Gleichungen in ℂ und Primpolynome über ℝ und ℂ',
    estimatedMinutes: 5,
    concepts: ['Satz von Moivre & n-te Wurzeln', 'Fundamentalsatz der Algebra & Primpolynome'],
    keywords: ['Moivre', 'Einheitswurzeln', 'Fundamentalsatz der Algebra', 'Primpolynome', 'MA-2+'],
    matheSternBlocks: ['maE', 'MA-2+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae12-prob',
        type: 'problem',
        badge: 'MA-2+ · Geometrie der Wurzeln',
        title: 'Warum bilden die Lösungen von zⁿ = 1 immer ein perfektes n-Eck?',
        story:
          'Verändere den Grad $n$ per Slider: Die $n$ komplexen Lösungen von $z^n = 1$ liegen exakt gleichmäßig verteilt auf dem Einheitskreis im Winkelabstand $\\dfrac{360^\\circ}{n}$!',
        question:
          'Wie liefert der **Satz von Moivre** alle $n$ komplexen Wurzeln auf einen Schlag — und wie zerfällt jedes reelle Polynom nach dem **Fundamentalsatz der Algebra**?',
        animation: {
          scene: 'mae-moivre-roots',
          controls: [
            { id: 'n', label: 'Wurzelgrad n', min: 2, max: 8, step: 1, defaultValue: 5 },
          ],
        },
      },
      {
        id: 'mae12-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Satz von Moivre & n-te Wurzeln',
        explanation:
          'Für jede komplexe Zahl $z = r(\\cos\\varphi + i\\sin\\varphi)$ und $n \\in \\mathbb{Z}$ gilt der **Satz von Moivre**. Umgekehrt hat $z^n = w = R\\,e^{i\\alpha}$ ($w \\neq 0$) genau $n$ verschiedene Lösungen in $\\mathbb{C}$:',
        formulaLatex: '(\\cos\\varphi + i\\sin\\varphi)^n = \\cos(n\\varphi) + i\\sin(n\\varphi), \\qquad z_k = \\sqrt[n]{R}\\,e^{i\\frac{\\alpha + 2\\pi k}{n}}',
      },
      {
        id: 'mae12-c2',
        type: 'concept',
        conceptIndex: 2,
        title: 'Fundamentalsatz der Algebra & Primpolynome',
        explanation:
          'Jedes nicht-konstante Polynom $p(z)$ vom Grad $n \\ge 1$ zerfällt über $\\mathbb{C}$ vollständig in $n$ Linearfaktoren. Hat $p$ **reelle** Koeffizienten, treten nicht-reelle Nullstellen immer als konjugierte Paare $z_0, \\bar{z}_0$ auf — ihr Produkt $(x - z_0)(x - \\bar{z}_0) = x^2 - 2\\operatorname{Re}(z_0)x + |z_0|^2$ ist ein reelles quadratisches Primpolynom!',
        formulaLatex: 'p(z) = a_n\\prod_{k=1}^{n}(z - z_k) \\text{ über } \\mathbb{C}, \\qquad p(\\bar{z}_0) = \\overline{p(z_0)} = 0',
      },
      {
        id: 'mae12-deriv',
        type: 'derivation',
        title: 'Beweis: Konjugierte Nullstellen bei reellen Polynomen',
        goalLatex: 'p(x) = \\sum_{k=0}^n a_k x^k \\; (a_k \\in \\mathbb{R}) \\;\\land\\; p(z_0) = 0 \\implies p(\\bar{z}_0) = 0',
        intro: 'Wir nutzen nur die Verträglichkeit der Konjugation mit Summe und Produkt:',
        steps: [
          {
            id: 'mae12-s1',
            title: 'Konjugation auf p(z₀) = 0 anwenden',
            formulaLatex: '0 = \\overline{0} = \\overline{p(z_0)} = \\overline{\\sum_{k=0}^n a_k z_0^k} = \\sum_{k=0}^n \\overline{a_k}\\cdot (\\bar{z}_0)^k',
            ruleTag: 'Konjugationsregeln',
            whyDetail: 'Es gilt $\\overline{u+v} = \\bar{u}+\\bar{v}$ und $\\overline{u\\cdot v} = \\bar{u}\\cdot\\bar{v}$.',
            highlightAction: 'expand',
          },
          {
            id: 'mae12-s2',
            title: 'Reelle Koeffizienten bleiben unverändert',
            formulaLatex: 'a_k \\in \\mathbb{R} \\implies \\overline{a_k} = a_k \\implies p(\\bar{z}_0) = \\sum_{k=0}^n a_k (\\bar{z}_0)^k = 0',
            ruleTag: 'a_k reell',
            whyDetail: 'Da reelle Zahlen auf der reellen Achse liegen, ändert Spiegelung an ihr nichts: $\\overline{a_k} = a_k$. Also ist $\\bar{z}_0$ ebenfalls Nullstelle!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'mae12-res',
        type: 'resolution',
        title: 'Auflösung: Einheitswurzeln & Zerlegung über ℝ und ℂ',
        recapProblem: 'Wie faktorisiert man $x^4 + 1$ über $\\mathbb{C}$ und über $\\mathbb{R}$?',
        solutionStepsLatex: [
          'z^4 = -1 = e^{i\\pi} \\implies z_k = e^{i\\frac{\\pi + 2\\pi k}{4}} \\quad (k=0,1,2,3)',
          'x^4 + 1 = (x^2 - \\sqrt{2}x + 1)(x^2 + \\sqrt{2}x + 1) \\text{ über } \\mathbb{R}',
        ],
        finalAnswer: 'Durch Paaren konjugierter Wurzeln zerfällt sogar $x^4 + 1$ über $\\mathbb{R}$ in zwei quadratische Faktoren!',
        takeaway: 'Über $\\mathbb{R}$ sind nur lineare Polynome und quadratische Polynome mit $\\Delta < 0$ irreduzibel (Primpolynome).',
        animation: {
          scene: 'mae-moivre-roots',
          controls: [
            { id: 'n', label: 'Grad n', min: 2, max: 8, step: 1, defaultValue: 4 },
          ],
        },
      },
      {
        id: 'mae12-ex1',
        type: 'exercise',
        category: 'calculation',
        title: 'Satz von Moivre im Einsatz',
        prompt: 'Berechne $(1 + i)^4$ blitzschnell über Polarkoordinaten ($r = \\sqrt{2}$, $\\varphi = \\dfrac{\\pi}{4}$)!',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'm4', latex: '(1 + i)^4 = (\\sqrt{2})^4\\,e^{i\\cdot 4\\cdot\\frac{\\pi}{4}} = 4\\cdot e^{i\\pi} = -4' },
            { id: 'p4', latex: '(1 + i)^4 = 4' },
            { id: '4i', latex: '(1 + i)^4 = 4i' },
          ],
          correctOptionId: 'm4',
        },
        hint: 'Betrag hoch $4$: $(\\sqrt{2})^4 = 4$. Winkel mal $4$: $4\\cdot\\frac{\\pi}{4} = \\pi$, und $e^{i\\pi} = -1$.',
        solutionExplanation: 'Richtig! Mit Moivre sparst du dir jedes mühsame Ausmultiplizieren — selbst $(1+i)^{100}$ geht in 3 Sekunden!',
      },
      {
        id: 'mae12-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Quadratische Gleichung in ℂ lösen',
        prompt: 'Löse $z^2 - 2z + 5 = 0$ in $\\mathbb{C}$ (per quadratischer Ergänzung)!',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'c1', latex: '(z - 1)^2 = -4 = (2i)^2 \\implies z_{1,2} = 1 \\pm 2i' },
            { id: 'c2', latex: 'z_{1,2} = -1 \\pm 2i' },
            { id: 'c3', text: 'Keine Lösung, da die Diskriminante negativ ist.' },
          ],
          correctOptionId: 'c1',
        },
        hint: 'Schreibe $z^2 - 2z + 5 = (z - 1)^2 + 4 = 0$ und nutze $\\sqrt{-4} = \\pm 2i$!',
        solutionExplanation: 'Genau! Und wie der Satz garantiert, treten die beiden Lösungen $1 + 2i$ und $1 - 2i$ als konjugiertes Paar auf!',
      },
      {
        id: 'mae12-sum',
        type: 'summary',
        title: 'Merksatz: Moivre & Fundamentalsatz',
        keyTakeaways: [
          'Moivre: $(r\\,e^{i\\varphi})^n = r^n e^{in\\varphi}$; jede Gleichung $z^n = w \\neq 0$ hat genau $n$ Lösungen.',
          'Fundamentalsatz der Algebra: Jedes Polynom vom Grad $n \\ge 1$ hat in $\\mathbb{C}$ (mit Vielfachheiten) genau $n$ Nullstellen.',
          'Reelle Polynome haben nicht-reelle Nullstellen stets in konjugierten Paaren $z_0, \\bar{z}_0$.',
        ],
        keyFormulasLatex: [
          { label: 'Einheitswurzeln', latex: '\\zeta_k = e^{i\\frac{2\\pi k}{n}}, \\quad k = 0,\\dots,n-1' },
        ],
        pitfallWarning: 'Bei $z^n = w$ niemals die $2\\pi k$-Periodizität im Exponenten vergessen — sonst findest du nur 1 statt $n$ Wurzeln!',
      },
    ],
  },
];
