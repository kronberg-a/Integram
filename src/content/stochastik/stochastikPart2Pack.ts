import type { Lesson } from '@/types/lesson';

export const STOCHASTIK_PART2_LESSONS: Lesson[] = [
  // =========================================================================
  // 5. NORMALVERTEILUNG, DE MOIVRE-LAPLACE & k-SIGMA-INTERVALLE
  // =========================================================================
  {
    id: 'st-05-normal-approximation',
    courseId: 'stochastik',
    moduleId: 'st-m2-chebyshev-dist',
    order: 5,
    title: 'Normalverteilung, De Moivre–Laplace & kσ-Regeln',
    subtitle: 'Warum Binomial-Histogramme zur Gauß-Glocke verschmelzen, Laplace-Bedingung σ > 3 & Stetigkeitskorrektur',
    estimatedMinutes: 5,
    concepts: ['Satz von De Moivre–Laplace & Standardisierung', 'kσ-Intervalle (68% · 95% · 99,7%)'],
    keywords: ['Normalverteilung', 'De Moivre-Laplace', 'Gauß-Glocke', 'Sigma-Regeln', 'MA-4+'],
    matheSternBlocks: ['MA-4+'],
    hasRigorousProof: false,
    cards: [
      {
        id: 'st05-prob',
        type: 'problem',
        badge: 'MA-4+ · Vom Diskreten ins Stetige',
        title: 'Ab wann darf man das Binomial-Histogramm durch die Gauß-Glocke ersetzen?',
        story:
          'Erhöhe $n$ per Slider: Sobald die **Laplace-Bedingung** $\\sigma = \\sqrt{np(1-p)} > 3$ erfüllt ist, schmiegt sich die orange Gauß-Glocke fast perfekt an die blauen Binomial-Balken an!',
        question:
          'Wie funktioniert die **Standardisierung** $Z = \\dfrac{X - \\mu}{\\sigma}$ — und warum braucht man bei diskreten Balken die $\\pm 0{,}5$-Stetigkeitskorrektur?',
        animation: {
          scene: 'st-normal-ksigma',
          controls: [
            { id: 'n', label: 'Stichprobe n', min: 8, max: 60, step: 4, defaultValue: 30 },
          ],
        },
      },
      {
        id: 'st05-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'De Moivre–Laplace & die drei kσ-Faustregeln',
        explanation:
          'Jede Normalverteilung $\\mathcal{N}(\\mu, \\sigma^2)$ lässt sich durch $Z = \\dfrac{X - \\mu}{\\sigma}$ auf die Standardnormalverteilung $\\Phi(z) = \\int_{-\\infty}^z \\frac{1}{\\sqrt{2\\pi}}e^{-t^2/2}\\,dt$ zurückführen. Daraus entstehen die berühmten **$k\\sigma$-Regeln**:',
        formulaLatex: 'P(|X-\\mu| \\le 1\\sigma) \\approx 68{,}3\\%, \\quad P(|X-\\mu| \\le 2\\sigma) \\approx 95{,}4\\%, \\quad P(|X-\\mu| \\le 3\\sigma) \\approx 99{,}7\\%',
      },
      {
        id: 'st05-deriv',
        type: 'derivation',
        title: 'Approximation mit Stetigkeitskorrektur (±0,5)',
        goalLatex: 'P(a \\le X \\le b) \\approx \\Phi\\!\\left(\\dfrac{b + 0{,}5 - \\mu}{\\sigma}\\right) - \\Phi\\!\\left(\\dfrac{a - 0{,}5 - \\mu}{\\sigma}\\right)',
        intro: 'Warum addiert man oben $+0{,}5$ und subtrahiert unten $-0{,}5$? Die Balkengeometrie erklärt es sofort!',
        steps: [
          {
            id: 'st05-s1',
            title: '1. Jeder Histogramm-Balken bei k hat Breite 1',
            formulaLatex: '\\text{Balken für } X = k \\text{ überdeckt das Intervall } [k - 0{,}5,\\; k + 0{,}5]',
            ruleTag: 'Balkenbreite 1',
            whyDetail: 'Wenn man von $k=a$ bis $k=b$ alle ganzen Balken einschließt, reicht die Fläche von $a - 0{,}5$ bis $b + 0{,}5$!',
            highlightAction: 'expand',
          },
          {
            id: 'st05-s2',
            title: '2. Standardisieren auf μ = 0, σ = 1',
            formulaLatex: 'z_{\\text{oben}} = \\dfrac{b + 0{,}5 - \\mu}{\\sigma}, \\qquad z_{\\text{unten}} = \\dfrac{a - 0{,}5 - \\mu}{\\sigma}',
            ruleTag: 'z-Wert',
            whyDetail: 'Damit liest man jede Binomial-Wahrscheinlichkeit direkt aus der Standardnormal-Tabelle $\\Phi(z)$ ab!',
            highlightAction: 'substitute',
          },
        ],
      },
      {
        id: 'st05-res',
        type: 'resolution',
        title: 'Auflösung: 95%-Prognoseintervall = μ ± 1,96·σ',
        recapProblem: 'In welchem Bereich liegen $95\\%$ aller Ergebnisse bei $n = 400$ fairen Münzwürfen?',
        solutionStepsLatex: [
          '\\mu = 200, \\quad \\sigma = \\sqrt{400\\cdot 0{,}25} = 10 \\implies [200 - 19{,}6,\\; 200 + 19{,}6] \\approx [180,\\, 220]',
        ],
        finalAnswer: 'Mit rund $95\\%$ Wahrscheinlichkeit fallen zwischen $180$ und $220$ Mal Kopf!',
        takeaway: 'Die Standardwerte $1{,}64\\sigma$ ($90\\%$), $1{,}96\\sigma$ ($95\\%$) und $2{,}58\\sigma$ ($99\\%$) sind Gold wert fürs Abitur.',
        animation: {
          scene: 'st-normal-ksigma',
          controls: [
            { id: 'n', label: 'n', min: 8, max: 60, step: 4, defaultValue: 48 },
          ],
        },
      },
      {
        id: 'st05-ex1',
        type: 'exercise',
        category: 'calculation',
        title: 'Laplace-Bedingung prüfen',
        prompt: 'Für eine Binomialverteilung mit $p = 0{,}1$ soll die Laplace-Bedingung $\\sigma > 3$ erfüllt sein. Wie groß muss $n$ mindestens sein?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '101', latex: 'n\\cdot 0{,}1\\cdot 0{,}9 > 9 \\iff 0{,}09\\,n > 9 \\iff n > 100 \\text{ (also } n \\ge 101\\text{)}' },
            { id: '31', latex: 'n > 30' },
            { id: '10', latex: 'n > 10' },
          ],
          correctOptionId: '101',
        },
        hint: 'Quadriere $\\sqrt{n\\cdot p\\cdot(1-p)} > 3$ zu $n\\cdot p\\cdot(1-p) > 9$!',
        solutionExplanation: 'Perfekt! Bei sehr kleinem (oder sehr großem) $p$ ist das Histogramm lange schief — erst ab $n > 100$ wird es symmetrisch glockenförmig.',
      },
      {
        id: 'st05-sum',
        type: 'summary',
        title: 'Merksatz: Normalverteilung & kσ-Regeln',
        keyTakeaways: [
          'Laplace-Bedingung: $\\sigma = \\sqrt{np(1-p)} > 3$ sichert eine gute Normal-Approximation.',
          'Symmetrische $k\\sigma$-Regeln: $1\\sigma \\approx 68{,}3\\%$, $1{,}96\\sigma = 95\\%$, $2\\sigma \\approx 95{,}4\\%$, $3\\sigma \\approx 99{,}7\\%$.',
        ],
        keyFormulasLatex: [
          { label: 'Standardisierung', latex: 'Z = \\dfrac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1)' },
        ],
        pitfallWarning: 'Bei einer stetigen Verteilung gilt für jeden Einzelpunkt $P(X = c) = 0$ — nur Intervalle haben positive Wahrscheinlichkeit!',
      },
    ],
  },

  // =========================================================================
  // 6. GESETZ DER GROSSEN ZAHLEN & ZENTRALER GRENZWERTSATZ
  // =========================================================================
  {
    id: 'st-06-lln-clt',
    courseId: 'stochastik',
    moduleId: 'st-m3-limits-stats',
    order: 6,
    title: 'Gesetz der großen Zahlen & Zentraler Grenzwertsatz',
    subtitle: 'Der strenge Beweis des schwachen GdgZ über Tschebyschew und warum die Gauß-Glocke überall in der Natur auftaucht',
    estimatedMinutes: 5,
    concepts: ['Schwaches Gesetz der großen Zahlen (mit Beweis)', 'Zentraler Grenzwertsatz (ZGS)'],
    keywords: ['Gesetz der großen Zahlen', 'Zentraler Grenzwertsatz', 'Tschebyschew', 'Konvergenz', 'MA-4+'],
    matheSternBlocks: ['MA-4+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'st06-prob',
        type: 'problem',
        badge: 'MA-4+ · Krönung der Stochastik',
        title: 'Warum stabilisiert sich die relative Häufigkeit hₙ gegen p?',
        story:
          'Erhöhe $n$ per Slider: Die orange Zufallskurve der Münzwürfe schwankt anfangs wild, wird aber vom grünen $\\dfrac{1}{\\sqrt{n}}$-Trichter immer enger an $p = 0{,}50$ herangezogen!',
        question:
          'Wie beweist die **Tschebyschew-Ungleichung** in nur 2 Zeilen das **schwache Gesetz der großen Zahlen**?',
        animation: {
          scene: 'st-lln-convergence',
          controls: [
            { id: 'n', label: 'Würfe n', min: 5, max: 100, step: 5, defaultValue: 40 },
          ],
        },
      },
      {
        id: 'st06-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Schwaches Gesetz der großen Zahlen & Zentraler Grenzwertsatz',
        explanation:
          'Für unabhängige, identisch verteilte Zufallsgrößen $X_1, \\dots, X_n$ mit Erwartungswert $\\mu$ und Varianz $\\sigma^2$ konvergiert das Stichprobenmittel $\\bar{X}_n = \\frac{1}{n}\\sum X_i$ stochastisch gegen $\\mu$ (**GdgZ**), und seine normierte Schwankung folgt für großes $n$ der **Standardnormalverteilung** (**ZGS**) — völlig egal, wie $X_i$ ursprünglich verteilt war!',
        formulaLatex: '\\lim_{n\\to\\infty} P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) = 0, \\qquad \\dfrac{\\sum_{i=1}^n X_i - n\\mu}{\\sqrt{n}\\,\\sigma} \\xrightarrow{d} \\mathcal{N}(0, 1)',
      },
      {
        id: 'st06-deriv',
        type: 'derivation',
        title: 'Pflichtbeweis: Schwaches Gesetz der großen Zahlen (Bernoulli)',
        goalLatex: '\\forall\\,\\varepsilon > 0:\\; \\lim_{n\\to\\infty} P\\!\\left(\\left|\\dfrac{X_n}{n} - p\\right| \\ge \\varepsilon\\right) = 0',
        intro: 'Hier zahlt sich unser Beweis der Tschebyschew-Ungleichung voll aus!',
        steps: [
          {
            id: 'st06-s1',
            title: '1. Erwartungswert & Varianz der relativen Häufigkeit Hₙ = Xₙ / n',
            formulaLatex: 'E(H_n) = \\dfrac{1}{n}E(X_n) = p, \\qquad \\operatorname{Var}(H_n) = \\dfrac{1}{n^2}\\operatorname{Var}(X_n) = \\dfrac{p(1-p)}{n}',
            ruleTag: 'Skalierung 1/n²',
            whyDetail: 'Weil $\\operatorname{Var}(aX) = a^2\\operatorname{Var}(X)$ gilt, zieht der Faktor $\\frac{1}{n}$ als $\\frac{1}{n^2}$ heraus und kürzt ein $n$ weg!',
            highlightAction: 'cancel',
          },
          {
            id: 'st06-s2',
            title: '2. Tschebyschew-Ungleichung einsetzen & Limes n → ∞',
            formulaLatex: 'P(|H_n - p| \\ge \\varepsilon) \\le \\dfrac{\\operatorname{Var}(H_n)}{\\varepsilon^2} = \\dfrac{p(1-p)}{n\\cdot\\varepsilon^2} \\le \\dfrac{1}{4n\\varepsilon^2} \\xrightarrow{n\\to\\infty} 0',
            ruleTag: 'p(1−p) ≤ 1/4',
            whyDetail: 'Da $p(1-p) \\le \\frac{1}{4}$ für alle $p \\in [0,1]$ gilt, verschwindet die Wahrscheinlichkeit einer Abweichung $\\ge \\varepsilon$ für $n \\to \\infty$ sogar **gleichmäßig** für jedes unbekannte $p$!',
            highlightAction: 'limit',
          },
        ],
      },
      {
        id: 'st06-res',
        type: 'resolution',
        title: 'Auflösung: Warum wir Wahrscheinlichkeiten aus Daten messen können!',
        recapProblem: 'Was garantiert das Gesetz der großen Zahlen für ein unbekanntes $p$?',
        solutionStepsLatex: [
          'P(|H_n - p| \\ge \\varepsilon) \\le \\dfrac{1}{4n\\varepsilon^2} \\to 0',
        ],
        finalAnswer: 'Durch ausreichend großes $n$ nähert sich die beobachtete relative Häufigkeit $H_n$ mit beliebig hoher Sicherheit der wahren Wahrscheinlichkeit $p$.',
        takeaway: 'Der **Zentrale Grenzwertsatz** erklärt, warum Messfehler, Körpergrößen und Summen vieler kleiner Zufallseinflüsse fast immer eine Gauß-Glocke bilden!',
        animation: {
          scene: 'st-lln-convergence',
          controls: [
            { id: 'n', label: 'Würfe n', min: 5, max: 100, step: 5, defaultValue: 90 },
          ],
        },
      },
      {
        id: 'st06-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Gesetz der großen Zahlen',
        prompt: 'Setze den Beweis des schwachen Gesetzes der großen Zahlen für $H_n = \\dfrac{X_n}{n}$ zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\lim_{n\\to\\infty} P(|H_n - p| \\ge \\varepsilon) = 0',
          steps: [
            { id: 'var', label: 'Varianz', content: 'Berechne $\\operatorname{Var}(H_n) = \\dfrac{1}{n^2}\\operatorname{Var}(X_n) = \\dfrac{p(1-p)}{n}$.' },
            { id: 'cheb', label: 'Tschebyschew', content: 'Wende Tschebyschew an: $P(|H_n - p| \\ge \\varepsilon) \\le \\dfrac{\\operatorname{Var}(H_n)}{\\varepsilon^2} = \\dfrac{p(1-p)}{n\\varepsilon^2}$.' },
            { id: 'lim', label: 'Grenzwert', content: 'Für festes $\\varepsilon > 0$ gilt $\\lim_{n\\to\\infty} \\dfrac{p(1-p)}{n\\varepsilon^2} = 0$, also $P(|H_n - p| \\ge \\varepsilon) \\to 0$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Es gilt $\\operatorname{Var}(H_n) = \\dfrac{1}{n}\\operatorname{Var}(X_n) = p(1-p)$ konstant.',
              wrongReason: 'Vorsicht! Bei der Varianz wird der Faktor $\\frac{1}{n}$ **quadriert** ($\\frac{1}{n^2}$), nicht einfach vorgezogen!',
            },
          ],
          correctOrder: ['var', 'cheb', 'lim'],
        },
        hint: 'Varianz von $H_n$ mit $\\frac{1}{n^2}$ bestimmen $\\to$ Tschebyschew einsetzen $\\to$ Limes $n \\to \\infty$.',
        solutionExplanation: 'Perfekt! Genau dieser Beweis schließt die Brücke zwischen Analysis (Grenzwerte) und Stochastik!',
      },
      {
        id: 'st06-sum',
        type: 'summary',
        title: 'Merksatz: GdgZ & ZGS',
        keyTakeaways: [
          'Gesetz der großen Zahlen: Die relative Häufigkeit $H_n$ konvergiert stochastisch gegen $p$ (Beweis per Tschebyschew).',
          'Zentraler Grenzwertsatz: Normierte Summen vieler unabhängiger Zufallsgrößen werden glockenförmig ($\\mathcal{N}(0,1)$).',
        ],
        keyFormulasLatex: [
          { label: 'GdgZ-Schranke', latex: 'P(|H_n - p| \\ge \\varepsilon) \\le \\dfrac{1}{4n\\varepsilon^2}' },
        ],
        pitfallWarning: 'Das Gesetz der großen Zahlen bedeutet NICHT „Ausgleichsgesetz“ (Spielerfehlschluss): Nach 10-mal Kopf ist beim 11. Wurf immer noch $P(\\text{Zahl}) = 0{,}5$!',
      },
    ],
  },

  // =========================================================================
  // 7. HYPOTHESENTESTS: FEHLER 1. & 2. ART
  // =========================================================================
  {
    id: 'st-07-hypothesis-testing',
    courseId: 'stochastik',
    moduleId: 'st-m3-limits-stats',
    order: 7,
    title: 'Hypothesentests: Fehler 1. & 2. Art',
    subtitle: 'Null- und Gegenhypothese, Signifikanzniveau α, Ablehnungsbereich und der Zielkonflikt zwischen α und β',
    estimatedMinutes: 5,
    concepts: ['Nullhypothese, Signifikanzniveau α & Ablehnungsbereich', 'Fehler 1. Art (α) vs. Fehler 2. Art (β)'],
    keywords: ['Hypothesentest', 'Signifikanzniveau', 'Fehler 1. Art', 'Fehler 2. Art', 'MA-4+'],
    matheSternBlocks: ['MA-4+'],
    hasRigorousProof: false,
    cards: [
      {
        id: 'st07-prob',
        type: 'problem',
        badge: 'MA-4+ · Beurteilende Statistik',
        title: 'Warum kann man Fehler 1. Art (α) und Fehler 2. Art (β) nicht gleichzeitig auf 0 drücken?',
        story:
          'Schiebe die schwarze Entscheidungsgrenze $c$ nach rechts: Die rote Fläche (Fehler 1. Art $\\alpha$) wird kleiner — doch sofort wächst die orange Fläche unter $H_1$ (Fehler 2. Art $\\beta$) an!',
        question:
          'Wie wählt man $H_0$ strategisch richtig, sodass genau der **teure / gefährliche Irrtum** durch $\\alpha$ kontrolliert wird?',
        animation: {
          scene: 'st-hypothesis-errors',
          controls: [
            { id: 'c', label: 'Kritische Grenze c', min: -0.5, max: 3.5, step: 0.1, defaultValue: 1.65 },
          ],
        },
      },
      {
        id: 'st07-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die Entscheidungs-Matrix beim Hypothesentest',
        explanation:
          'Ein Hypothesentest kontrolliert immer direkt den **Fehler 1. Art** $\\alpha = P_{H_0}(X \\in \\bar{A})$ (wir verwerfen eine eigentlich wahre Nullhypothese $H_0$):',
        formulaLatex: '\\alpha = P_{H_0}(\\text{verwerfe } H_0) \\le \\alpha_{\\max}, \\qquad \\beta = P_{H_1}(\\text{behalte } H_0)',
        tokenLinks: [
          { id: 'alpha', latex: '\\alpha', color: 'rose', meaning: 'Fehler 1. Art: wahres H₀ fälschlich verworfen (rote Fläche rechts von c)', highlightKey: 'alpha' },
          { id: 'beta', latex: '\\beta', color: 'amber', meaning: 'Fehler 2. Art: falsches H₀ fälschlich behalten (orange Fläche links von c)', highlightKey: 'beta' },
        ],
      },
      {
        id: 'st07-deriv',
        type: 'derivation',
        title: 'Rechtsseitiger Binomialtest in 3 Schritten',
        goalLatex: 'H_0: p \\le p_0 \\quad \\text{vs.} \\quad H_1: p > p_0 \\quad \\text{auf Niveau } \\alpha = 5\\%',
        intro: 'So bestimmst du den exakten Ablehnungsbereich $\\bar{A} = \\{k, k+1, \\dots, n\\}$ im Abitur:',
        steps: [
          {
            id: 'st07-s1',
            title: '1. Bedingung für die kritische Zahl k aufstellen',
            formulaLatex: 'P_{n; p_0}(X \\ge k) \\le \\alpha \\iff 1 - P_{n; p_0}(X \\le k - 1) \\le \\alpha',
            ruleTag: 'Rechtsseitig',
            whyDetail: 'Wir rechnen stets am ungünstigsten Randwert $p = p_0$ von $H_0$.',
            highlightAction: 'neutral',
          },
          {
            id: 'st07-s2',
            title: '2. Kleinstes k suchen, das die Bedingung erfüllt',
            formulaLatex: 'P_{n; p_0}(X \\le k - 1) \\ge 1 - \\alpha',
            ruleTag: 'Tabelle / GTR',
            whyDetail: 'Je kleiner $k$, desto größer der Ablehnungsbereich — wir wählen das **kleinste** $k$, für das die Irrtumswahrscheinlichkeit gerade noch $\\le \\alpha$ bleibt.',
            highlightAction: 'substitute',
          },
          {
            id: 'st07-s3',
            title: '3. Fehler 2. Art β nur für konkretes p₁ berechenbar!',
            formulaLatex: '\\beta(p_1) = P_{n; p_1}(X \\le k - 1)',
            ruleTag: 'Konkretes p₁',
            whyDetail: 'Der Fehler 2. Art hängt vom wahren Gegenwert $p_1$ ab — ohne konkretes $p_1$ kann man $\\beta$ nicht als Zahl berechnen!',
            highlightAction: 'neutral',
          },
        ],
      },
      {
        id: 'st07-res',
        type: 'resolution',
        title: 'Auflösung: Beide Fehler gleichzeitig senken? Nur durch größeres n!',
        recapProblem: 'Wie verringert man $\\alpha$ UND $\\beta$ gleichzeitig?',
        solutionStepsLatex: [
          'n \\uparrow \\implies \\sigma(H_n) = \\sqrt{\\dfrac{p(1-p)}{n}} \\downarrow \\implies \\text{beide Glocken werden schmaler!}',
        ],
        finalAnswer: 'Bei festem $n$ gibt es einen strikten Trade-off zwischen $\\alpha$ und $\\beta$ — erst eine größere Stichprobe $n$ trennt $H_0$ und $H_1$ schärfer!',
        takeaway: 'Merksatz für die Wahl von $H_0$: Was du **beweisen** willst, kommt in $H_1$ (damit das Verwerfen von $H_0$ ein starkes, $\\alpha$-gesichertes Indiz ist!).',
        animation: {
          scene: 'st-hypothesis-errors',
          controls: [
            { id: 'c', label: 'Grenze c', min: -0.5, max: 3.5, step: 0.1, defaultValue: 2.1 },
          ],
        },
      },
      {
        id: 'st07-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Fehler-Check: Medizin-Zulassung',
        prompt: 'Ein Pharma-Unternehmen will beweisen, dass ein neues Medikament besser wirkt als das alte ($p_0 = 0{,}6$). Was ist hier der **Fehler 1. Art** bei $H_0: p \\le 0{,}6$, $H_1: p > 0{,}6$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'f1', text: 'Das neue Medikament ist gar nicht besser ($H_0$ wahr), wird aber fälschlich als besser zugelassen ($H_0$ verworfen)!' },
            { id: 'f2', text: 'Das neue Medikament ist tatsächlich besser, wird aber nicht zugelassen.' },
            { id: 'f3', text: 'Die Stichprobe war zu groß.' },
          ],
          correctOptionId: 'f1',
        },
        hint: 'Fehler 1. Art = $H_0$ ist wahr, wird aber fälschlich abgelehnt!',
        solutionExplanation: 'Exakt! Genau deshalb wählt man $H_0: p \\le 0{,}6$, damit die Zulassung eines wirkungslosen Medikaments höchstens mit Wahrscheinlichkeit $\\alpha$ passiert.',
      },
      {
        id: 'st07-sum',
        type: 'summary',
        title: 'Merksatz: Hypothesentests',
        keyTakeaways: [
          'Fehler 1. Art ($\\alpha$): Wahres $H_0$ fälschlich verwerfen; Fehler 2. Art ($\\beta$): Falsches $H_0$ fälschlich beibehalten.',
          '„$H_0$ nicht verwerfen“ beweist niemals, dass $H_0$ wahr ist — es reicht nur nicht für einen signifikanten Gegenbeweis!',
        ],
        keyFormulasLatex: [
          { label: 'Signifikanz', latex: 'P_{H_0}(X \\in \\bar{A}) \\le \\alpha' },
        ],
        pitfallWarning: 'Bei einem zweiseitigen Test auf Niveau $\\alpha$ teilt man das Niveau auf beide Ränder auf: links $\\le \\frac{\\alpha}{2}$ und rechts $\\le \\frac{\\alpha}{2}$!',
      },
    ],
  },

  // =========================================================================
  // 8. KONFIDENZINTERVALLE & CHI-QUADRAT-AUSBLICK
  // =========================================================================
  {
    id: 'st-08-confidence-intervals',
    courseId: 'stochastik',
    moduleId: 'st-m3-limits-stats',
    order: 8,
    title: 'Konfidenzintervalle & Stichprobenplanung',
    subtitle: 'Von einer einzigen Stichprobe auf das unbekannte p schließen — und das 1/√n-Gesetz für Wahlumfragen',
    estimatedMinutes: 5,
    concepts: ['Konfidenzintervall für unbekanntes p', 'Stichprobenumfang n & 1/√n-Gesetz'],
    keywords: ['Konfidenzintervall', 'Vertrauensintervall', 'Stichprobenumfang', 'Wahlumfrage', 'MA-4+'],
    matheSternBlocks: ['MA-4+'],
    hasRigorousProof: false,
    cards: [
      {
        id: 'st08-prob',
        type: 'problem',
        badge: 'MA-4+ · Wahlumfragen & Praxis',
        title: 'Wie viele Menschen muss man befragen, um den Fehler zu halbieren?',
        story:
          'Ziehe den Stichproben-Slider $n$ von $100$ auf $400$: Obwohl du **viermal** so viele Menschen befragst, halbiert sich die Breite des $95\\%$-Konfidenzintervalls nur!',
        question:
          'Wie entsteht das Konfidenzintervall für eine unbekannte Wahrscheinlichkeit $p$ — und wie plant man $n$ für eine gewünschte Genauigkeit $\\pm e$?',
        animation: {
          scene: 'st-confidence-interval',
          controls: [
            { id: 'n', label: 'Stichprobe n', min: 40, max: 1000, step: 20, defaultValue: 100 },
          ],
        },
      },
      {
        id: 'st08-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Näherungs-Konfidenzintervall (Wald-Intervall)',
        explanation:
          'Beobachtet man in einer Stichprobe der Größe $n$ die relative Häufigkeit $\\hat{p} = \\dfrac{k}{n}$, dann überdeckt das zufällige Intervall mit Sicherheitswahrscheinlichkeit $\\gamma$ (z. B. $95\\% \\leftrightarrow z = 1{,}96$) den wahren Parameter $p$:',
        formulaLatex: 'I_\\gamma = \\left[\\hat{p} - z\\cdot\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}},\\;\\; \\hat{p} + z\\cdot\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}\\right]',
        sideCards: [
          {
            id: 'st08-chi2',
            tabLabel: 'χ²-Ausblick',
            kind: 'deep-dive',
            title: 'Ausblick: χ²-Anpassungstest',
            body: 'Wenn man nicht nur 2 Kategorien (Treffer/Niete), sondern z. B. alle $6$ Seiten eines Würfels auf Fairness prüft, vergleicht der **$\\chi^2$-Test** beobachtete ($B_i$) und erwartete ($E_i$) Häufigkeiten über $\\chi^2 = \\sum \\dfrac{(B_i - E_i)^2}{E_i}$!',
          },
        ],
      },
      {
        id: 'st08-deriv',
        type: 'derivation',
        title: 'Stichprobenumfang n für Maximalfehler e planen (Worst-Case)',
        goalLatex: 'n \\ge \\dfrac{z^2}{4\\cdot e^2}',
        intro: 'Vor der Umfrage kennt man $\\hat{p}$ noch gar nicht — wie plant man $n$ trotzdem auf der sicheren Seite?',
        steps: [
          {
            id: 'st08-s1',
            title: '1. Halbe Intervallbreite ≤ gewünschter Fehler e',
            formulaLatex: 'z\\cdot\\sqrt{\\dfrac{p(1-p)}{n}} \\le e',
            ruleTag: 'Genauigkeit',
            whyDetail: 'Die halbe Intervallbreite darf den vorgegebenen Maximalfehler $e$ (z. B. $e = 0{,}03 = 3\\%$) nicht überschreiten.',
            highlightAction: 'neutral',
          },
          {
            id: 'st08-s2',
            title: '2. Worst-Case-Abschätzung p(1 − p) ≤ 1/4',
            formulaLatex: 'p(1-p) = \\dfrac{1}{4} - \\left(p - \\dfrac{1}{2}\\right)^2 \\le \\dfrac{1}{4} \\implies \\dfrac{z}{2\\sqrt{n}} \\le e',
            ruleTag: 'Maximum bei p=0,5',
            whyDetail: 'Da $p(1-p)$ bei $p = 0{,}5$ maximal gleich $\\frac{1}{4}$ ist, sind wir mit $\\frac{1}{4}$ für JEDES unbekannte $p$ garantiert auf der sicheren Seite!',
            highlightAction: 'factor',
          },
          {
            id: 'st08-s3',
            title: '3. Nach n auflösen',
            formulaLatex: '\\sqrt{n} \\ge \\dfrac{z}{2e} \\iff n \\ge \\dfrac{z^2}{4\\cdot e^2}',
            ruleTag: 'Planungsformel',
            whyDetail: 'Für $95\\%$ ($z = 1{,}96$) und $e = 3\\%$ ($0{,}03$) ergibt das $n \\ge \\frac{3{,}84}{0{,}0036} \\approx 1067$ — genau deshalb befragen Wahlinstitute immer rund $1000$ Personen!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'st08-res',
        type: 'resolution',
        title: 'Auflösung: Halber Fehler = vierfacher Aufwand!',
        recapProblem: 'Warum ist bei Wahlumfragen fast immer $n \\approx 1000$?',
        solutionStepsLatex: [
          'n \\ge \\dfrac{1{,}96^2}{4\\cdot 0{,}03^2} \\approx 1067',
        ],
        finalAnswer: 'Mit $n \\approx 1000$ erreicht man eine $95\\%$-Fehlertoleranz von $\\pm 3\\%$ — für $\\pm 1{,}5\\%$ bräuchte man bereits $4000$ Befragte!',
        takeaway: 'Die korrekte Interpretation eines $95\\%$-KI: Nicht $p$ ist zufällig, sondern das **Verfahren** liefert in $95\\%$ aller Stichproben ein Intervall, das den festen wahren Wert $p$ einfängt!',
        animation: {
          scene: 'st-confidence-interval',
          controls: [
            { id: 'n', label: 'Stichprobe n', min: 40, max: 1000, step: 20, defaultValue: 1000 },
          ],
        },
      },
      {
        id: 'st08-ex1',
        type: 'exercise',
        category: 'calculation',
        title: '1/√n-Gesetz anwenden',
        prompt: 'Eine Umfrage mit $n = 250$ Personen hat eine Unsicherheit von $\\pm 6\\%$. Wie groß muss $n$ sein, um die Unsicherheit auf $\\pm 2\\%$ (ein Drittel!) zu drücken?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '9x', latex: 'n = 9 \\cdot 250 = 2250 \\text{ (dritteln des Fehlers } \\implies 3^2 = 9\\text{-faches } n\\text{!)}' },
            { id: '3x', latex: 'n = 3 \\cdot 250 = 750' },
            { id: '6x', latex: 'n = 6 \\cdot 250 = 1500' },
          ],
          correctOptionId: '9x',
        },
        hint: 'Der Fehler skaliert mit $\\dfrac{1}{\\sqrt{n}}$ — um ihn durch $3$ zu teilen, muss $\\sqrt{n}$ mal $3$ genommen werden!',
        solutionExplanation: 'Perfekt! $n$ wächst quadratisch mit der gewünschten Präzision ($\\frac{1}{e^2}$).',
      },
      {
        id: 'st08-sum',
        type: 'summary',
        title: 'Merksatz: Konfidenzintervalle',
        keyTakeaways: [
          'Konfidenzintervall: $\\hat{p} \\pm z\\cdot\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ (mit $z = 1{,}96$ für $95\\%$).',
          'Worst-Case-Stichprobenplanung: $n \\ge \\dfrac{z^2}{4e^2}$ ($\\frac{1}{\\sqrt{n}}$-Gesetz).',
        ],
        keyFormulasLatex: [
          { label: 'Planung', latex: 'n \\ge \\dfrac{z^2}{4\\cdot e^2}' },
        ],
        pitfallWarning: 'Höhere Sicherheit (z. B. $99\\%$ statt $95\\%$) macht das Konfidenzintervall **breiter** (unpräziser), nicht schmaler!',
      },
    ],
  },
];
