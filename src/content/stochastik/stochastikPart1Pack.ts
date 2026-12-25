import type { Lesson } from '@/types/lesson';

export const STOCHASTIK_PART1_LESSONS: Lesson[] = [
  // =========================================================================
  // 1. WAHRSCHEINLICHKEITSMASS, URNENMODELLE & PARADOXA
  // =========================================================================
  {
    id: 'st-01-probability-axioms',
    courseId: 'stochastik',
    moduleId: 'st-m1-basics-bayes',
    order: 1,
    title: 'Wahrscheinlichkeitsmaß, Urnen & Paradoxa',
    subtitle: 'Kolmogorow-Axiome, Gegenereignis-Trick, Geburtstagsparadoxon und Monty Hall',
    estimatedMinutes: 5,
    concepts: ['Kolmogorow-Axiome & Additionsregel', 'Gegenereignis & Paradoxa (Geburtstag, Monty Hall)'],
    keywords: ['Wahrscheinlichkeitsmaß', 'Kolmogorow', 'Urnenmodell', 'Geburtstagsparadoxon', 'MA-2+'],
    matheSternBlocks: ['MA-2+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'st01-prob',
        type: 'problem',
        badge: 'MA-2+ · Stochastik I',
        title: 'Warum reichen 23 Menschen für über 50% Geburtstags-Übereinstimmung?',
        story:
          'Bewege den Gruppengrößen-Slider $n$: Schon bei einer normalen Schulklasse ($n = 23$) überschreitet die Kurve die orange $50\\%$-Marke, obwohl das Jahr $365$ Tage hat!',
        question:
          'Wie rechnet man solche Paradoxa sauber über die **Kolmogorow-Axiome** und das **Gegenereignis** aus?',
        animation: {
          scene: 'st-birthday-paradox',
          controls: [
            { id: 'n', label: 'Personenzahl n', min: 2, max: 55, step: 1, defaultValue: 23 },
          ],
        },
      },
      {
        id: 'st01-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die 3 Kolmogorow-Axiome des Wahrscheinlichkeitsmaßes',
        explanation:
          'Auf einer endlichen Ergebnismenge $\\Omega$ ist ein **Wahrscheinlichkeitsmaß** $P$ eine Abbildung auf Ereignisse $A \\subseteq \\Omega$, die exakt 3 Axiome erfüllt:',
        formulaLatex: '(1)\\; P(A) \\ge 0, \\qquad (2)\\; P(\\Omega) = 1, \\qquad (3)\\; A \\cap B = \\emptyset \\implies P(A \\cup B) = P(A) + P(B)',
      },
      {
        id: 'st01-deriv',
        type: 'derivation',
        title: 'Herleitung der allgemeinen Additionsregel & Geburtstagsparadoxon',
        goalLatex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B) \\qquad \\text{und} \\qquad P(\\bar{A}) = 1 - P(A)',
        intro: 'Alle Rechenregeln der Stochastik folgen lückenlos aus den 3 Axiomen — ohne Raten!',
        steps: [
          {
            id: 'st01-s1',
            title: 'Gegenereignis aus Axiom (2) und (3)',
            formulaLatex: 'A \\cup \\bar{A} = \\Omega \\;\\land\\; A \\cap \\bar{A} = \\emptyset \\implies P(A) + P(\\bar{A}) = 1 \\implies P(\\bar{A}) = 1 - P(A)',
            ruleTag: 'Disjunkt',
            whyDetail: 'Da $A$ und $\\bar{A}$ sich ausschließen, liefert Axiom (3) sofort $P(A) + P(\\bar{A}) = P(\\Omega) = 1$.',
            highlightAction: 'neutral',
          },
          {
            id: 'st01-s2',
            title: 'Geburtstagsparadoxon über das Gegenereignis „alle verschieden“',
            formulaLatex: 'P(\\text{mind. 2 gleich}) = 1 - \\dfrac{365}{365}\\cdot\\dfrac{364}{365}\\cdots\\dfrac{365-n+1}{365}',
            ruleTag: 'Gegenereignis',
            whyDetail: 'Es gibt $\\binom{23}{2} = 253$ verschiedene Personen-Paare — jedes Paar ist eine Chance auf einen Treffer! Schon bei $n=23$ fällt das Produkt unter $0{,}493$, also $P > 50{,}7\\%$!',
            highlightAction: 'factor',
          },
        ],
      },
      {
        id: 'st01-res',
        type: 'resolution',
        title: 'Auflösung: Paare wachsen quadratisch — Intuition täuscht!',
        recapProblem: 'Warum ist Wechseln beim Ziegenproblem (Monty Hall) besser?',
        solutionStepsLatex: [
          'P(\\text{Gewinn bei Bleiben}) = \\dfrac{1}{3}, \\qquad P(\\text{Gewinn bei Wechseln}) = \\dfrac{2}{3}',
        ],
        finalAnswer: 'Mit Wahrscheinlichkeit $\\frac{2}{3}$ hast du anfangs eine Ziege gewählt — der Moderator zeigt die andere Ziege, sodass Wechseln dann **garantiert** gewinnt!',
        takeaway: 'Wenn in einer Aufgabe „mindestens ein …“ steht, schalte sofort auf das **Gegenereignis** $1 - P(\\text{kein …})$ um!',
        animation: {
          scene: 'st-birthday-paradox',
          controls: [
            { id: 'n', label: 'Personen n', min: 2, max: 55, step: 1, defaultValue: 30 },
          ],
        },
      },
      {
        id: 'st01-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Allgemeine Additionsregel',
        prompt: 'Beweise $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ aus den Kolmogorow-Axiomen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
          steps: [
            { id: 'disj1', label: 'Zerlegen', content: 'Schreibe $A \\cup B = A \\cup (B \\setminus A)$ als **disjunkte** Vereinigung.' },
            { id: 'ax3', label: 'Axiom (3)', content: 'Nach Axiom (3) gilt $P(A \\cup B) = P(A) + P(B \\setminus A)$.' },
            { id: 'disj2', label: 'B zerlegen', content: 'Ebenso gilt $B = (B \\setminus A) \\cup (A \\cap B)$ disjunkt $\\implies P(B \\setminus A) = P(B) - P(A \\cap B)$.' },
            { id: 'sub', label: 'Einsetzen', content: 'Einsetzen liefert $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Nach Axiom (3) gilt immer $P(A \\cup B) = P(A) + P(B)$, den Schnitt ziehen wir nur zur Sicherheit ab.',
              wrongReason: 'Axiom (3) gilt NUR für disjunkte Ereignisse ($A \\cap B = \\emptyset$)!',
            },
          ],
          correctOrder: ['disj1', 'ax3', 'disj2', 'sub'],
        },
        hint: 'Zerlege sowohl $A \\cup B$ als auch $B$ in disjunkte Teile, damit Axiom (3) greifen darf.',
        solutionExplanation: 'Perfekt! Disjunktes Zerlegen ist der Standardtrick in der Maß- und Wahrscheinlichkeitstheorie.',
      },
      {
        id: 'st01-sum',
        type: 'summary',
        title: 'Merksatz: Wahrscheinlichkeitsmaß',
        keyTakeaways: [
          'Kolmogorow-Axiome: $P(A) \\ge 0$, $P(\\Omega) = 1$, Additivität für **disjunkte** Ereignisse.',
          'Gegenereignis: $P(\\bar{A}) = 1 - P(A)$; allgemeine Additionsregel: $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$.',
        ],
        keyFormulasLatex: [
          { label: 'Addition', latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)' },
        ],
        pitfallWarning: 'Addiere niemals $P(A) + P(B)$ ohne zu prüfen, ob $A \\cap B = \\emptyset$ gilt!',
      },
    ],
  },

  // =========================================================================
  // 2. BEDINGTE WAHRSCHEINLICHKEIT, UNABHÄNGIGKEIT & SATZ VON BAYES
  // =========================================================================
  {
    id: 'st-02-bayes-independence',
    courseId: 'stochastik',
    moduleId: 'st-m1-basics-bayes',
    order: 2,
    title: 'Bedingte Wahrscheinlichkeit & Satz von Bayes',
    subtitle: 'Vierfeldertafel, stochastische Unabhängigkeit und der Basisraten-Trugschluss bei medizinischen Tests',
    estimatedMinutes: 5,
    concepts: ['Bedingte Wahrscheinlichkeit & Unabhängigkeit', 'Satz von Bayes & Totale Wahrscheinlichkeit'],
    keywords: ['Bayes', 'Bedingte Wahrscheinlichkeit', 'Unabhängigkeit', 'Vierfeldertafel', 'MA-2+'],
    matheSternBlocks: ['MA-2+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'st02-prob',
        type: 'problem',
        badge: 'MA-2+ · Basisraten-Falle',
        title: '95%-genauer Test fällt positiv aus — bist du zu 95% krank?',
        story:
          'Ziehe den Prävalenz-Slider $P(K)$ ganz nach links auf $1\\%$: Obwohl der Test $95\\%$ Sensitivität und $95\\%$ Spezifität hat, überwiegt die rote **Falsch-Positiv**-Fläche die grüne Echt-Positiv-Fläche massiv!',
        question:
          'Wie dreht der **Satz von Bayes** die bedingte Wahrscheinlichkeit $P(+ \\mid K)$ exakt in $P(K \\mid +)$ um?',
        animation: {
          scene: 'st-bayes-area',
          controls: [
            { id: 'prev', label: 'Prävalenz P(K)', min: 0.01, max: 0.5, step: 0.01, defaultValue: 0.05 },
          ],
        },
      },
      {
        id: 'st02-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Bedingte Wahrscheinlichkeit, Unabhängigkeit & Bayes',
        explanation:
          'Die bedingte Wahrscheinlichkeit $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$) verkleinert den Grundraum auf $B$. Zwei Ereignisse heißen **stochastisch unabhängig**, wenn $P(A \\cap B) = P(A)\\cdot P(B)$ gilt. Aus der Symmetrie von $A \\cap B$ folgt sofort der **Satz von Bayes**:',
        formulaLatex: 'P(A \\mid B) = \\dfrac{P(B \\mid A)\\cdot P(A)}{P(B)} = \\dfrac{P(B \\mid A)\\cdot P(A)}{P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})}',
      },
      {
        id: 'st02-deriv',
        type: 'derivation',
        title: 'Herleitung des Satzes von Bayes in 2 Zeilen',
        goalLatex: 'P(A \\mid B) = \\dfrac{P(B \\mid A)\\cdot P(A)}{P(B)}',
        intro: 'Die komplette Bayes-Formel ist nur das zweifache Aufschreiben derselben Schnittmenge $P(A \\cap B)$:',
        steps: [
          {
            id: 'st02-s1',
            title: '1. Multiplikationssatz auf beide Arten anwenden',
            formulaLatex: 'P(A \\cap B) = P(A \\mid B)\\cdot P(B) = P(B \\mid A)\\cdot P(A)',
            ruleTag: 'Symmetrie',
            whyDetail: 'Weil $A \\cap B = B \\cap A$ gilt, können wir die Schnittwahrscheinlichkeit über beide Baumdiagramme ausdrücken.',
            highlightAction: 'neutral',
          },
          {
            id: 'st02-s2',
            title: '2. Durch P(B) > 0 teilen & Totale Wahrscheinlichkeit einsetzen',
            formulaLatex: 'P(A \\mid B) = \\dfrac{P(B \\mid A)\\cdot P(A)}{P(B)}, \\qquad P(B) = P(B \\mid A)\\,P(A) + P(B \\mid \\bar{A})\\,P(\\bar{A})',
            ruleTag: 'Bayes',
            whyDetail: 'Der Nenner $P(B)$ zerfällt über die totale Wahrscheinlichkeit in „Echt-Positiv + Falsch-Positiv“!',
            highlightAction: 'substitute',
          },
        ],
      },
      {
        id: 'st02-res',
        type: 'resolution',
        title: 'Auflösung: Bei 1% Prävalenz sind 84% aller positiven Tests Fehlalarme!',
        recapProblem: 'Wie hoch ist $P(K \\mid +)$ bei $P(K) = 0{,}01$, $P(+\\mid K)=0{,}95$, $P(+\\mid\\bar{K})=0{,}05$?',
        solutionStepsLatex: [
          'P(K \\mid +) = \\dfrac{0{,}95\\cdot 0{,}01}{0{,}95\\cdot 0{,}01 + 0{,}05\\cdot 0{,}99} = \\dfrac{0{,}0095}{0{,}0590} \\approx 16{,}1\\%',
        ],
        finalAnswer: 'Trotz $95\\%$-Test ist man nach einem positiven Ergebnis bei einer seltenen Krankheit nur zu rund $16\\%$ tatsächlich krank!',
        takeaway: 'Verwechsle niemals $P(A \\mid B)$ mit $P(B \\mid A)$ — das ist der berühmte „Prosecutor’s Fallacy“!',
        animation: {
          scene: 'st-bayes-area',
          controls: [
            { id: 'prev', label: 'Prävalenz P(K)', min: 0.01, max: 0.5, step: 0.01, defaultValue: 0.01 },
          ],
        },
      },
      {
        id: 'st02-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Unabhängigkeit vs. Unvereinbarkeit (Disjunktheit)',
        prompt: 'Zwei Ereignisse $A, B$ mit $P(A) > 0$ und $P(B) > 0$ sind **disjunkt** ($A \\cap B = \\emptyset$). Sind sie dann stochastisch unabhängig?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'never', text: 'Niemals! Denn $P(A \\cap B) = 0 \\neq P(A)\\cdot P(B) > 0$ — tritt $A$ ein, weiß man sicher, dass $B$ NICHT eintritt!' },
            { id: 'always', text: 'Ja, disjunkt heißt gerade, dass sie nichts miteinander zu tun haben.' },
            { id: 'half', text: 'Nur wenn $P(A) = P(B) = 0{,}5$.' },
          ],
          correctOptionId: 'never',
        },
        hint: 'Prüfe die Gleichung $P(A \\cap B) = P(A)\\cdot P(B)$ für $A \\cap B = \\emptyset$!',
        solutionExplanation: 'Exakt! Disjunkte Ereignisse (mit $P > 0$) sind sogar **maximal abhängig**, weil das eine das andere sofort ausschließt!',
      },
      {
        id: 'st02-sum',
        type: 'summary',
        title: 'Merksatz: Bayes & Unabhängigkeit',
        keyTakeaways: [
          'Satz von Bayes: $P(A \\mid B) = \\dfrac{P(B \\mid A)\\cdot P(A)}{P(B)}$ dreht Baumdiagramme um.',
          'Unabhängigkeit: $P(A \\cap B) = P(A)\\cdot P(B)$ (nicht verwechseln mit $A \\cap B = \\emptyset$!).',
        ],
        keyFormulasLatex: [
          { label: 'Bayes', latex: 'P(A \\mid B) = \\dfrac{P(B \\mid A)\\cdot P(A)}{P(B \\mid A)P(A) + P(B \\mid \\bar{A})P(\\bar{A})}' },
        ],
        pitfallWarning: 'Die Vierfeldertafel ist dein schnellster Begleiter: Sie zeigt $P(A\\cap B)$ und beide Randwahrscheinlichkeiten auf einen Blick.',
      },
    ],
  },

  // =========================================================================
  // 3. ZUFALLSGRÖSSEN, ERWARTUNGSWERT, VARIANZ & TSCHEBYSCHEW
  // =========================================================================
  {
    id: 'st-03-random-variables-chebyshev',
    courseId: 'stochastik',
    moduleId: 'st-m2-chebyshev-dist',
    order: 3,
    title: 'Zufallsgrößen & Ungleichung von Tschebyschew',
    subtitle: 'Linearität von E(X), Verschiebungssatz für Var(X) und der strenge Beweis der Tschebyschew-Ungleichung',
    estimatedMinutes: 6,
    concepts: ['Erwartungswert, Varianz & Verschiebungssatz', 'Ungleichung von Tschebyschew (mit Beweis)'],
    keywords: ['Zufallsgröße', 'Erwartungswert', 'Varianz', 'Tschebyschew', 'MA-4+'],
    matheSternBlocks: ['MA-4+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'st03-prob',
        type: 'problem',
        badge: 'MA-4+ · Highlight 4. Semester',
        title: 'Wie selten sind extreme Ausreißer — ganz egal, welche Verteilung vorliegt?',
        story:
          'Ziehe den Faktor $k$ größer: Die **Ungleichung von Tschebyschew** garantiert für **jede beliebige** Zufallsgröße mit bekanntem $\\mu$ und $\\sigma$, dass höchstens $\\dfrac{1}{k^2}$ der Wahrscheinlichkeit außerhalb von $[\\mu - k\\sigma, \\mu + k\\sigma]$ liegen kann!',
        question:
          'Wie beweisen wir diese universelle Schranke in nur 3 Zeilen direkt aus der Definition der Varianz?',
        animation: {
          scene: 'st-chebyshev-bound',
          controls: [
            { id: 'k', label: 'Abstand k·σ', min: 1.1, max: 3.5, step: 0.1, defaultValue: 2.0 },
          ],
        },
      },
      {
        id: 'st03-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Erwartungswert, Varianz & Rechenregeln',
        explanation:
          'Für eine diskrete Zufallsgröße $X$ messen $\\mu = E(X) = \\sum x_i P(X=x_i)$ den Schwerpunkt und $\\operatorname{Var}(X) = E\\big((X-\\mu)^2\\big) = E(X^2) - (E(X))^2$ (Verschiebungssatz!) die Streuung:',
        formulaLatex: 'E(aX + b) = a\\,E(X) + b, \\qquad \\operatorname{Var}(aX + b) = a^2\\,\\operatorname{Var}(X)',
      },
      {
        id: 'st03-deriv',
        type: 'derivation',
        title: 'Pflichtbeweis: Ungleichung von Tschebyschew',
        goalLatex: 'P(|X - \\mu| \\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2} \\quad (c > 0)',
        intro: 'Einer der schönsten und wichtigsten Beweise aus MA-4+ — und gleichzeitig der Schlüssel zum Gesetz der großen Zahlen!',
        steps: [
          {
            id: 'st03-s1',
            title: '1. Definition der Varianz aufschreiben',
            formulaLatex: '\\operatorname{Var}(X) = \\sum_{i} (x_i - \\mu)^2\\cdot P(X = x_i)',
            ruleTag: 'Definition',
            whyDetail: 'Alle Summanden $(x_i - \\mu)^2 \\cdot P(X = x_i)$ sind nicht-negativ ($\\ge 0$).',
            highlightAction: 'neutral',
          },
          {
            id: 'st03-s2',
            title: '2. Nur Ausreißer mit |xᵢ − μ| ≥ c behalten',
            formulaLatex: '\\operatorname{Var}(X) \\ge \\sum_{|x_i - \\mu| \\ge c} (x_i - \\mu)^2\\cdot P(X = x_i) \\ge \\sum_{|x_i - \\mu| \\ge c} c^2\\cdot P(X = x_i)',
            ruleTag: 'Weglassen + Abschätzen',
            whyDetail: 'Weglassen nicht-negativer Summanden macht die Summe kleiner oder gleich; für die verbliebenen Terme gilt $(x_i - \\mu)^2 \\ge c^2$.',
            highlightAction: 'factor',
          },
          {
            id: 'st03-s3',
            title: '3. c² ausklammern und teilen',
            formulaLatex: '\\operatorname{Var}(X) \\ge c^2\\cdot P(|X - \\mu| \\ge c) \\iff P(|X - \\mu| \\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2}',
            ruleTag: 'Tschebyschew!',
            whyDetail: 'Setzt man $c = k\\cdot\\sigma$, kürzt sich $\\sigma^2$ weg und es bleibt die berühmte Form $P(|X-\\mu| \\ge k\\sigma) \\le \\dfrac{1}{k^2}$!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'st03-res',
        type: 'resolution',
        title: 'Auflösung: Universelle Garantie ohne Verteilungs-Annahme',
        recapProblem: 'Wie viel Wahrscheinlichkeit liegt garantiert im $3\\sigma$-Intervall?',
        solutionStepsLatex: [
          'P(|X - \\mu| < 3\\sigma) \\ge 1 - \\dfrac{1}{3^2} = \\dfrac{8}{9} \\approx 88{,}9\\%',
        ],
        finalAnswer: 'Selbst für die verrückteste, schiefste Verteilung liegen mindestens $88{,}9\\%$ innerhalb von $\\mu \\pm 3\\sigma$ (bei der Normalverteilung sogar $99{,}7\\%$!).',
        takeaway: 'Merke dir die **Additivität der Varianz** $\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$ — sie gilt (im Gegensatz zu $E(X+Y)$) nur für **unabhängige** Zufallsgrößen!',
        animation: {
          scene: 'st-chebyshev-bound',
          controls: [
            { id: 'k', label: 'Faktor k', min: 1.1, max: 3.5, step: 0.1, defaultValue: 3.0 },
          ],
        },
      },
      {
        id: 'st03-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Ungleichung von Tschebyschew',
        prompt: 'Setze den 3-Schritt-Beweis der Tschebyschew-Ungleichung lückenlos zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'P(|X - \\mu| \\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2}',
          steps: [
            { id: 'drop', label: 'Weglassen', content: '$\\operatorname{Var}(X) = \\sum_i (x_i-\\mu)^2 P(X=x_i) \\ge \\sum_{|x_i-\\mu|\\ge c} (x_i-\\mu)^2 P(X=x_i)$.' },
            { id: 'est', label: 'Abschätzen', content: 'Ersetze $(x_i - \\mu)^2 \\ge c^2$ in jedem verbliebenen Summanden: $\\ge c^2 \\sum_{|x_i-\\mu|\\ge c} P(X=x_i)$.' },
            { id: 'div', label: 'Teilen', content: 'Die Summe ist $P(|X-\\mu|\\ge c)$; Division durch $c^2 > 0$ liefert $P(|X-\\mu|\\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2}$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Nutze an dieser Stelle die Glockenkurve der Normalverteilung, um $c^2$ herauszuziehen.',
              wrongReason: 'Falsch! Gerade das Besondere an Tschebyschew ist, dass der Beweis für JEDE Verteilung gilt — völlig ohne Normalverteilung!',
            },
          ],
          correctOrder: ['drop', 'est', 'div'],
        },
        hint: 'Erst Summanden weglassen $\\to$ $(x_i-\\mu)^2$ durch $c^2$ nach unten abschätzen $\\to$ durch $c^2$ teilen.',
        solutionExplanation: 'Perfekt! Diesen 3-Zeiler wirst du in MA-4+ direkt wieder für das Gesetz der großen Zahlen einsetzen.',
      },
      {
        id: 'st03-sum',
        type: 'summary',
        title: 'Merksatz: Erwartungswert, Varianz & Tschebyschew',
        keyTakeaways: [
          'Verschiebungssatz: $\\operatorname{Var}(X) = E(X^2) - (E(X))^2$; Skalierung: $\\operatorname{Var}(aX+b) = a^2\\operatorname{Var}(X)$.',
          'Tschebyschew: $P(|X - \\mu| \\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2}$ bzw. $P(|X-\\mu| \\ge k\\sigma) \\le \\dfrac{1}{k^2}$.',
        ],
        keyFormulasLatex: [
          { label: 'Tschebyschew', latex: 'P(|X - \\mu| \\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2}' },
        ],
        pitfallWarning: 'Bei $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$ wird $a$ **quadriert** und die Konstante $b$ fällt komplett weg (Verschieben ändert die Streuung nicht!).',
      },
    ],
  },

  // =========================================================================
  // 4. BERNOULLI-KETTEN & BINOMIALVERTEILUNG
  // =========================================================================
  {
    id: 'st-04-binomial-bernoulli',
    courseId: 'stochastik',
    moduleId: 'st-m2-chebyshev-dist',
    order: 4,
    title: 'Bernoulli-Ketten & Binomialverteilung',
    subtitle: 'Herleitung von E(X) = n·p und Var(X) = n·p·(1−p) über Indikatorvariablen (+ Poisson-Ausblick)',
    estimatedMinutes: 5,
    concepts: ['Binomialverteilung B(n, p)', 'Herleitung von μ = n·p & σ² = n·p·(1−p)'],
    keywords: ['Bernoulli-Kette', 'Binomialverteilung', 'Indikatorvariable', 'Poisson', 'MA-4+'],
    matheSternBlocks: ['MA-4+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'st04-prob',
        type: 'problem',
        badge: 'MA-4+ · Basisverteilung',
        title: 'Warum gilt E(X) = n·p und σ = √(n·p·(1−p))?',
        story:
          'Spiele mit $n$ und $p$: Die grünen Balken markieren das $1\\sigma$-Intervall rund um $\\mu = n\\cdot p$. Mit größerem $n$ wächst der Erwartungswert linear mit $n$, die Breite $\\sigma$ aber nur mit $\\sqrt{n}$!',
        question:
          'Wie beweisen wir $E(X) = n\\cdot p$ und $\\operatorname{Var}(X) = n\\cdot p\\cdot(1-p)$ in **3 Zeilen** — ganz ohne komplizierte Binomialkoeffizienten-Summen?',
        animation: {
          scene: 'st-binomial-hist',
          controls: [
            { id: 'n', label: 'Kettenlänge n', min: 4, max: 28, step: 2, defaultValue: 16 },
            { id: 'p', label: 'Trefferquote p', min: 0.1, max: 0.9, step: 0.05, defaultValue: 0.5 },
          ],
        },
      },
      {
        id: 'st04-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Binomialverteilung als Summe von n Bernoulli-Variablen',
        explanation:
          'Eine **Bernoulli-Kette** der Länge $n$ besteht aus $n$ **unabhängigen** Durchführungen mit konstanter Trefferwahrscheinlichkeit $p$. Zerlegt man die Trefferzahl $X = X_1 + X_2 + \\dots + X_n$ in $0$-$1$-Indikatorvariablen $X_i$, wird jede Formel plötzlich trivial:',
        formulaLatex: 'P(X = k) = \\binom{n}{k}\\,p^k\\,(1-p)^{n-k}, \\qquad X = \\sum_{i=1}^{n} X_i',
        sideCards: [
          {
            id: 'st04-poisson',
            tabLabel: 'Poisson',
            kind: 'deep-dive',
            title: 'Ausblick: Poisson-Verteilung für seltene Ereignisse',
            body: 'Wenn $n$ sehr groß und $p$ sehr klein ist mit festem $\\lambda = n\\cdot p$ (z. B. radioaktiver Zerfall oder Tippfehler pro Seite), konvergiert $B(n,p)$ gegen die **Poisson-Verteilung** $P(X=k) = \\dfrac{\\lambda^k}{k!}e^{-\\lambda}$ mit $E(X) = \\operatorname{Var}(X) = \\lambda$!',
          },
        ],
      },
      {
        id: 'st04-deriv',
        type: 'derivation',
        title: 'Elegante Herleitung von μ und σ² über Indikatorvariablen',
        goalLatex: 'E(X) = n\\cdot p \\qquad \\text{und} \\qquad \\operatorname{Var}(X) = n\\cdot p\\cdot(1 - p)',
        intro: 'Statt $\\sum k\\binom{n}{k}p^k(1-p)^{n-k}$ zu quälen, nutzen wir Linearität von $E$ und Unabhängigkeit!',
        steps: [
          {
            id: 'st04-s1',
            title: '1. Eine einzelne Bernoulli-Variable Xᵢ auswerten',
            formulaLatex: 'E(X_i) = 1\\cdot p + 0\\cdot(1-p) = p, \\qquad E(X_i^2) = 1^2\\cdot p + 0^2\\cdot(1-p) = p',
            ruleTag: 'Xᵢ² = Xᵢ',
            whyDetail: 'Da $X_i$ nur die Werte $0$ und $1$ annimmt, gilt $X_i^2 = X_i$!',
            highlightAction: 'neutral',
          },
          {
            id: 'st04-s2',
            title: '2. Varianz von Xᵢ per Verschiebungssatz',
            formulaLatex: '\\operatorname{Var}(X_i) = E(X_i^2) - (E(X_i))^2 = p - p^2 = p\\cdot(1 - p)',
            ruleTag: 'Verschiebungssatz',
            whyDetail: 'Für $p = 0{,}5$ ist $p(1-p) = 0{,}25$ maximal — faire Münzen streuen am stärksten!',
            highlightAction: 'factor',
          },
          {
            id: 'st04-s3',
            title: '3. Über alle n unabhängigen Versuche summieren',
            formulaLatex: 'E(X) = \\sum_{i=1}^n E(X_i) = n\\cdot p, \\qquad \\operatorname{Var}(X) = \\sum_{i=1}^n \\operatorname{Var}(X_i) = n\\cdot p\\cdot(1-p)',
            ruleTag: 'Unabhängigkeit!',
            whyDetail: 'Die Linearität von $E$ gilt immer; die Additivität von $\\operatorname{Var}$ gilt exakt wegen der **Unabhängigkeit** der $n$ Bernoulli-Versuche!',
            highlightAction: 'expand',
          },
        ],
      },
      {
        id: 'st04-res',
        type: 'resolution',
        title: 'Auflösung: Das √n-Gesetz steckt direkt in σ = √(np(1−p))!',
        recapProblem: 'Wie ändert sich $\\sigma$, wenn man $n$ vervierfacht?',
        solutionStepsLatex: [
          '\\sigma(4n) = \\sqrt{4n\\,p(1-p)} = 2\\cdot\\sigma(n), \\qquad \\sigma\\!\\left(\\dfrac{X}{n}\\right) = \\sqrt{\\dfrac{p(1-p)}{n}}',
        ],
        finalAnswer: 'Die absolute Streuung wächst mit $\\sqrt{n}$, während die Streuung der relativen Häufigkeit $\\frac{X}{n}$ mit $\\frac{1}{\\sqrt{n}}$ schrumpft!',
        takeaway: 'Prüfe vor jeder Binomial-Rechnung: Ziehen **mit Zurücklegen** (konstantes $p$ & Unabhängigkeit)? Ohne Zurücklegen gilt die hypergeometrische Verteilung!',
        animation: {
          scene: 'st-binomial-hist',
          controls: [
            { id: 'n', label: 'n', min: 4, max: 28, step: 2, defaultValue: 24 },
            { id: 'p', label: 'p', min: 0.1, max: 0.9, step: 0.05, defaultValue: 0.3 },
          ],
        },
      },
      {
        id: 'st04-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Modell-Check: Wann ist X NICHT binomialverteilt?',
        prompt: 'In einer Urne liegen $10$ rote und $10$ blaue Kugeln. Du ziehst $5$ Kugeln **ohne Zurücklegen** und zählst die roten Kugeln $X$. Gilt $X \\sim B(5; 0{,}5)$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: 'Nein! Ohne Zurücklegen ändert sich $p$ nach jedem Zug — die Züge sind abhängig (hypergeometrische Verteilung).' },
            { id: 'yes', text: 'Ja, weil am Anfang $p = 0{,}5$ ist.' },
            { id: 'only-even', text: 'Ja, solange man weniger als die Hälfte zieht.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Prüfe die Kernbedingung einer Bernoulli-Kette: Bleibt die Trefferwahrscheinlichkeit $p$ bei jedem Zug exakt konstant?',
        solutionExplanation: 'Richtig! Ohne Zurücklegen ändern sich die Quoten nach jedem Zug — nur bei riesigen Grundgesamtheiten ($N \\gg n$) darf man näherungsweise mit $B(n,p)$ rechnen.',
      },
      {
        id: 'st04-sum',
        type: 'summary',
        title: 'Merksatz: Binomialverteilung',
        keyTakeaways: [
          'Bernoulli-Kette: $n$ unabhängige Versuche mit konstanter Trefferwahrscheinlichkeit $p$.',
          'Indikator-Trick $X = \\sum X_i$ liefert sofort $\\mu = n\\cdot p$ und $\\sigma = \\sqrt{n\\cdot p\\cdot(1-p)}$.',
        ],
        keyFormulasLatex: [
          { label: 'Kenngrößen', latex: '\\mu = n\\cdot p, \\qquad \\sigma = \\sqrt{n\\cdot p\\cdot(1-p)}' },
        ],
        pitfallWarning: 'Nicht verwechseln: $P(X \\le k)$ (kumuliert) vs. $P(X = k)$ (Einzelwahrscheinlichkeit) vs. $P(X \\ge k) = 1 - P(X \\le k-1)$!',
      },
    ],
  },
];
