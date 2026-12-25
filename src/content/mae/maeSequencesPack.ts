import type { Lesson } from '@/types/lesson';

export const MAE_SEQUENCES_LESSONS: Lesson[] = [
  // =========================================================================
  // 1. VOLLSTÄNDIGE INDUKTION & BERNOULLISCHE UNGLEICHUNG
  // =========================================================================
  {
    id: 'mae-01-induction',
    courseId: 'mae',
    moduleId: 'mae-m1-sequences',
    order: 1,
    title: 'Vollständige Induktion & Bernoulli',
    subtitle: 'Das Domino-Prinzip für alle n ∈ ℕ, Summenformeln und der Beweis der Bernoullischen Ungleichung',
    estimatedMinutes: 5,
    concepts: ['Prinzip der vollständigen Induktion', 'Bernoullische Ungleichung (1+x)ⁿ ≥ 1+nx'],
    keywords: ['Induktion', 'Bernoulli', 'Induktionsanfang', 'Induktionsschritt', 'Rekursion'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae01-prob',
        type: 'problem',
        badge: 'maE · Beweismethode #1',
        title: 'Wie beweist man unendlich viele Aussagen auf einmal?',
        story:
          'Teste mit den Slidern die **Bernoullische Ungleichung** $(1+x)^n \\ge 1 + n\\cdot x$ für verschiedene $n$ und $x$. Doch Vorsicht: Schiebe $x$ einmal unter $-1$ — plötzlich kippt die Ungleichung!',
        question:
          'Wie beweisen wir lückenlos für **alle** $n \\in \\mathbb{N}$, dass $(1+x)^n \\ge 1 + n\\cdot x$ gilt — und an welcher exakten Stelle des Beweises brauchen wir $x \\ge -1$?',
        animation: {
          scene: 'mae-induction-domino',
          controls: [
            { id: 'n', label: 'Exponent n', min: 1, max: 6, step: 1, defaultValue: 3 },
            { id: 'x', label: 'Basis-Verschiebung x', min: -1.8, max: 1.5, step: 0.1, defaultValue: 0.4 },
          ],
        },
      },
      {
        id: 'mae01-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die 3 Teile der vollständigen Induktion',
        explanation:
          'Um eine Aussage $A(n)$ für alle $n \\ge n_0$ zu beweisen, reichen zwei Steine: Der erste Stein fällt (**Induktionsanfang**), und jeder fallende Stein stößt den nächsten um (**Induktionsschritt** unter Verwendung der **Induktionsvoraussetzung**).',
        formulaLatex: 'A(n_0) \\;\\land\\; \\Big(\\forall n \\ge n_0:\\; A(n) \\implies A(n+1)\\Big) \\implies \\forall n \\ge n_0:\\; A(n)',
        sideCards: [
          {
            id: 'mae01-horses',
            tabLabel: 'Pferde-Falle',
            kind: 'deep-dive',
            title: 'Warum der Übergang n = 1 → 2 fatal sein kann',
            body: 'Im berühmten Scheinbeweis „Alle Pferde haben dieselbe Farbe“ gilt der Induktionsanfang $n=1$ trivial — aber der Schritt $n=1 \\to n=2$ scheitert, weil zwei 1-elementige Teilmengen aus $\\{P_1, P_2\\}$ **keinen gemeinsamen Überlapp** haben! Prüfe immer, ob dein IS wirklich schon ab $n_0$ funktioniert.',
          },
        ],
      },
      {
        id: 'mae01-deriv',
        type: 'derivation',
        title: 'Beweis der Bernoullischen Ungleichung',
        goalLatex: '(1+x)^n \\ge 1 + n\\cdot x \\quad \\text{für alle } n \\in \\mathbb{N}_0,\\; x \\ge -1',
        intro: 'Wir führen jeden einzelnen Schritt sauber aus und achten genau auf die Vorzeichenregel bei Ungleichungen.',
        steps: [
          {
            id: 'mae01-s1',
            title: 'Induktionsanfang (IA) für n = 0',
            formulaLatex: '(1+x)^0 = 1 \\ge 1 + 0\\cdot x = 1 \\quad \\checkmark',
            ruleTag: 'IA',
            whyDetail: 'Für $n=0$ steht links $(1+x)^0 = 1$ (nach Konvention $0^0=1$ bzw. für $n=1$: $1+x = 1+x$). Die Aussage $A(0)$ ist wahr.',
            highlightAction: 'neutral',
          },
          {
            id: 'mae01-s2',
            title: 'Induktionsvoraussetzung (IV) & Behauptung (IB)',
            formulaLatex: '\\text{IV: } (1+x)^n \\ge 1 + n\\cdot x \\quad \\text{für ein festes } n \\in \\mathbb{N}_0',
            ruleTag: 'IV',
            whyDetail: 'Wir nehmen $A(n)$ für ein festes, aber beliebiges $n$ als wahr an. Ziel (IB) ist $(1+x)^{n+1} \\ge 1 + (n+1)\\cdot x$.',
            highlightAction: 'neutral',
          },
          {
            id: 'mae01-s3',
            title: 'Potenz abspalten und IV anwenden',
            formulaLatex: '(1+x)^{n+1} = (1+x)^n \\cdot (1+x) \\;\\overset{\\text{IV, } 1+x\\ge 0}{\\ge}\\; (1+n\\cdot x)\\cdot(1+x)',
            ruleTag: 'IV + Vorzeichen',
            whyDetail: 'Da $x \\ge -1$ gilt, ist der Faktor $(1+x) \\ge 0$! Nur deshalb bleibt das $\\ge$-Zeichen beim Multiplizieren erhalten.',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Warum brauchen wir im Schritt $(1+x)^n(1+x) \\ge (1+nx)(1+x)$ zwingend die Voraussetzung $x \\ge -1$?',
              options: [
                { id: 'sign', labelText: 'Weil $1+x \\ge 0$ sein muss — bei negativem Faktor dreht sich $\\ge$ um!' },
                { id: 'zero', labelText: 'Weil man sonst durch $0$ teilt.' },
              ],
              correctOptionId: 'sign',
              explanation: 'Multipliziert man eine Ungleichung mit einer negativen Zahl $1+x < 0$, kehrt sich das Ungleichheitszeichen um!',
            },
          },
          {
            id: 'mae01-s4',
            title: 'Ausmultiplizieren & quadratischen Term weglassen',
            formulaLatex: '(1+n\\cdot x)(1+x) = 1 + (n+1)\\cdot x + \\underbrace{n\\cdot x^2}_{\\ge\\, 0} \\ge 1 + (n+1)\\cdot x',
            ruleTag: 'n·x² ≥ 0',
            whyDetail: 'Da $n \\ge 0$ und $x^2 \\ge 0$ für alle $x \\in \\mathbb{R}$, ist $n\\cdot x^2 \\ge 0$. Weglassen eines nicht-negativen Summanden macht die rechte Seite kleiner oder gleich.',
            highlightAction: 'expand',
          },
        ],
      },
      {
        id: 'mae01-res',
        type: 'resolution',
        title: 'Auflösung: Zwei Bedingungen tragen den Beweis',
        recapProblem: 'Wo greift $x \\ge -1$ in der Bernoullischen Ungleichung?',
        solutionStepsLatex: [
          '\\text{IA: } n=0 \\checkmark',
          '\\text{IS: } (1+x)^{n+1} = (1+x)^n(1+x) \\ge (1+nx)(1+x) = 1+(n+1)x + nx^2 \\ge 1+(n+1)x',
        ],
        finalAnswer: 'Die Bedingung $x \\ge -1$ sichert $1+x \\ge 0$ beim Einsetzen der IV; $n\\cdot x^2 \\ge 0$ liefert den Abschluss.',
        takeaway: 'In Mathe* ist jede Voraussetzung eines Satzes ein tragender Pfeiler des Beweises — prüfe immer, wo sie benutzt wird!',
        animation: {
          scene: 'mae-induction-domino',
          controls: [
            { id: 'n', label: 'Exponent n', min: 1, max: 6, step: 1, defaultValue: 4 },
            { id: 'x', label: 'x', min: -1.8, max: 1.5, step: 0.1, defaultValue: -0.5 },
          ],
        },
      },
      {
        id: 'mae01-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Endliche geometrische Summe',
        prompt: 'Setze den Induktionsbeweis der geometrischen Summenformel in der richtigen logischen Reihenfolge zusammen (1 Baustein ist ein Fehlschluss!).',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\sum_{k=0}^{n} q^k = \\dfrac{1 - q^{n+1}}{1 - q} \\quad (q \\neq 1)',
          steps: [
            {
              id: 'ia',
              label: 'IA (n=0)',
              content: 'Links steht $q^0 = 1$, rechts $\\dfrac{1-q^1}{1-q} = 1$. Wahr!',
            },
            {
              id: 'split',
              label: 'IS · Abspalten',
              content: '$\\sum_{k=0}^{n+1} q^k = \\left(\\sum_{k=0}^{n} q^k\\right) + q^{n+1}$',
            },
            {
              id: 'iv-use',
              label: 'IS · IV einsetzen',
              content: 'Nach IV folgt $\\dfrac{1-q^{n+1}}{1-q} + \\dfrac{q^{n+1}(1-q)}{1-q}$.',
            },
            {
              id: 'finish',
              label: 'IS · Vereinfachen',
              content: 'Zähler zusammenfassen: $\\dfrac{1 - q^{n+1} + q^{n+1} - q^{n+2}}{1-q} = \\dfrac{1-q^{n+2}}{1-q}$.',
            },
            {
              id: 'fake',
              label: 'Falle',
              content: 'Wir setzen einfach $q = 1$ ein, dann ist die Summe sofort $n+1$.',
              wrongReason: 'Für $q = 1$ ist der Nenner $1 - q = 0$! Die Formel gilt ausdrücklich nur für $q \\neq 1$.',
            },
          ],
          correctOrder: ['ia', 'split', 'iv-use', 'finish'],
        },
        hint: 'Starte mit dem Induktionsanfang $n=0$, spalte dann den $(n+1)$-ten Summanden ab, setze die IV ein und bringe auf den Hauptnenner.',
        solutionExplanation: 'Exakt! IA $\\to$ Abspalten $\\to$ IV einsetzen $\\to$ Hauptnenner vereinfachen. Den Sonderfall $q=1$ muss man getrennt behandeln.',
      },
      {
        id: 'mae01-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Klausur-Check: Induktion bei Ungleichungen (2ⁿ > n²)',
        prompt: 'Ab welchem kleinsten $n_0 \\in \\mathbb{N}$ gilt die Ungleichung $2^n > n^2$ für **alle** $n \\ge n_0$ (Induktionsanfang)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'n5', latex: 'n_0 = 5 \\text{ (denn } 2^4 = 16 = 4^2\\text{, aber } 2^5 = 32 > 25 = 5^2\\text{)}' },
            { id: 'n3', latex: 'n_0 = 3 \\text{ (denn } 2^3 = 8 < 9\\text{)}' },
            { id: 'n1', latex: 'n_0 = 1 \\text{ (denn } 2^1 = 2 > 1^2\\text{)}' },
          ],
          correctOptionId: 'n5',
        },
        hint: 'Teste $n = 1, 2, 3, 4, 5$! Bei $n=2, 3, 4$ scheitert $2^n > n^2$ noch.',
        solutionExplanation: 'Genau! Obwohl $n=1$ zufällig stimmt, gilt es für $n=2,3,4$ NICHT — erst ab $n_0 = 5$ trägt der Induktionsschritt $2^{n+1} = 2\\cdot 2^n > 2n^2 > (n+1)^2$!',
      },
      {
        id: 'mae01-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'Gegenbeispiel-Test: Bernoulli für x < −1',
        prompt: 'Setze $n = 3$ und $x = -2{,}5$ in $(1+x)^n$ und $1 + n\\cdot x$ ein. Warum scheitert Bernoulli?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'fail', latex: '(-1{,}5)^3 = -3{,}375 \\text{ vs. } 1 - 7{,}5 = -6{,}5 \\text{ (hier noch } >\\text{, aber bei } x=-3, n=5: (-2)^5 = -32 < -14\\text{!)}' },
            { id: 'always', text: 'Bernoulli scheitert für jedes $x < 0$.' },
            { id: 'never', text: 'Bernoulli gilt immer für alle $x \\in \\mathbb{R}$.' },
          ],
          correctOptionId: 'fail',
        },
        hint: 'Für $-1 \\le x < 0$ gilt Bernoulli sehr wohl! Erst für $x < -1$ (z. B. $x = -3$, $n = 5$) kippt die Ungleichung.',
        solutionExplanation: 'Stark! Genau für $x \\in [-1, 0)$ ist $1+x \\ge 0$ und Bernoulli bleibt gültig — erst für $x < -1$ bricht der Beweis.',
      },
      {
        id: 'mae01-sum',
        type: 'summary',
        title: 'Merksatz: Vollständige Induktion',
        keyTakeaways: [
          'Immer 3 Blöcke klar trennen: Induktionsanfang (IA), Induktionsvoraussetzung (IV), Induktionsschritt (IS).',
          'Die Bernoullische Ungleichung $(1+x)^n \\ge 1+nx$ gilt für alle $n \\in \\mathbb{N}_0$ und $x \\ge -1$.',
          'Bei Ungleichungen im IS immer das Vorzeichen jedes multiplizierten Faktors prüfen!',
        ],
        keyFormulasLatex: [
          { label: 'Bernoulli', latex: '(1+x)^n \\ge 1 + n\\cdot x \\quad (x \\ge -1)' },
          { label: 'Geom. Summe', latex: '\\sum_{k=0}^n q^k = \\dfrac{1-q^{n+1}}{1-q} \\quad (q \\neq 1)' },
        ],
        pitfallWarning: 'Induktionsschritt ohne Induktionsanfang beweist gar nichts — z. B. folgt aus $n = n+1$ zwar $n+1 = n+2$, aber die Aussage ist für kein einziges $n$ wahr!',
      },
    ],
  },

  // =========================================================================
  // 2. ZAHLENFOLGEN & EPSILON-N-KONVERGENZ
  // =========================================================================
  {
    id: 'mae-02-sequence-limits',
    courseId: 'mae',
    moduleId: 'mae-m1-sequences',
    order: 2,
    title: 'Zahlenfolgen & ε-N-Konvergenz',
    subtitle: 'Was „nähert sich an“ wirklich heißt: ε-Schlauch, N(ε)-Nachweis, Grenzwert- & Einschachtelungssatz',
    estimatedMinutes: 5,
    concepts: ['ε-N-Grenzwertdefinition', 'Einschachtelungssatz (Sandwich)'],
    keywords: ['Zahlenfolge', 'Konvergenz', 'Epsilon', 'Grenzwertsätze', 'Einschachtelungssatz'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae02-prob',
        type: 'problem',
        badge: 'maE · Präzision statt Bauchgefühl',
        title: 'Wann liegt eine Folge wirklich „beliebig nah“ an a?',
        story:
          'Schiebe den blauen **$\\varepsilon$-Schlauch** um den Grenzwert $a = 2$ immer enger zusammen. Beobachte, wie die orange Grenze **$N(\\varepsilon)$** nach rechts wandert — ab diesem Index liegt *jedes* Folgenglied $a_n = \\dfrac{2n+1}{n}$ drinnen!',
        question:
          'Wie formulieren wir diesen Schlauch-Test mit Quantoren ($\\forall, \\exists$), sodass kein Zweifel mehr bleibt?',
        animation: {
          scene: 'mae-epsilon-n-sequence',
          controls: [
            { id: 'eps', label: 'Schlauchbreite ε', min: 0.08, max: 0.6, step: 0.02, defaultValue: 0.35 },
          ],
        },
      },
      {
        id: 'mae02-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die ε-N-Definition der Konvergenz',
        explanation:
          'Eine reelle Zahlenfolge $(a_n)$ heißt **konvergent gegen $a \\in \\mathbb{R}$**, wenn zu **jeder** noch so kleinen Toleranz $\\varepsilon > 0$ ein Startindex $N(\\varepsilon) \\in \\mathbb{N}$ existiert, ab dem **alle** weiteren Glieder im $\\varepsilon$-Schlauch um $a$ liegen:',
        formulaLatex: '\\forall\\, \\varepsilon > 0 \\;\\; \\exists\\, N \\in \\mathbb{N} \\;\\; \\forall\\, n \\ge N:\\; |a_n - a| < \\varepsilon',
        tokenLinks: [
          { id: 'eps', latex: '\\varepsilon', color: 'blue', meaning: 'Frei wählbare halbe Schlauchbreite um den Grenzwert a', highlightKey: 'eps' },
          { id: 'N', latex: 'N(\\varepsilon)', color: 'amber', meaning: 'Startindex, ab dem ausnahmslos alle Folgenglieder im Schlauch liegen', highlightKey: 'N' },
        ],
        sideCards: [
          {
            id: 'mae02-squeeze',
            tabLabel: 'Sandwich-Satz',
            kind: 'reminder',
            title: 'Einschachtelungssatz für Folgen',
            body: 'Gilt $b_n \\le a_n \\le c_n$ ab einem Index $N_0$ und konvergieren beide Schranken gegen denselben Grenzwert $\\lim b_n = \\lim c_n = a$, dann konvergiert auch $(a_n)$ gegen $a$!',
            formulaLatex: 'b_n \\le a_n \\le c_n \\;\\land\\; \\lim b_n = \\lim c_n = a \\implies \\lim a_n = a',
          },
        ],
      },
      {
        id: 'mae02-deriv',
        type: 'derivation',
        title: 'Strenger ε-N-Nachweis für aₙ = (2n+1)/n',
        goalLatex: '\\lim_{n\\to\\infty} \\dfrac{2n+1}{n} = 2',
        intro: 'In Mathe* läuft jeder $\\varepsilon$-$N$-Beweis wie ein Spiel: Der Gegner wählt $\\varepsilon > 0$, wir liefern ein passendes $N(\\varepsilon)$.',
        steps: [
          {
            id: 'mae02-s1',
            title: 'Beliebiges ε > 0 vorgeben',
            formulaLatex: '\\text{Sei } \\varepsilon > 0 \\text{ beliebig vorgegeben.}',
            ruleTag: 'Start',
            whyDetail: 'Weil die Definition mit $\\forall \\varepsilon > 0$ beginnt, dürfen wir $\\varepsilon$ nicht fest wählen (z. B. $0{,}01$), sondern müssen es als Variable behalten.',
            highlightAction: 'neutral',
          },
          {
            id: 'mae02-s2',
            title: 'Abstand |aₙ − a| vereinfachen',
            formulaLatex: '\\left|\\dfrac{2n+1}{n} - 2\\right| = \\left|\\dfrac{2n+1 - 2n}{n}\\right| = \\left|\\dfrac{1}{n}\\right| = \\dfrac{1}{n}',
            ruleTag: 'Umformen',
            whyDetail: 'Da $n \\in \\mathbb{N}$ positiv ist, fallen die Betragsstriche bei $\\dfrac{1}{n}$ weg.',
            highlightAction: 'cancel',
          },
          {
            id: 'mae02-s3',
            title: 'Ungleichung nach n auflösen',
            formulaLatex: '\\dfrac{1}{n} < \\varepsilon \\iff n > \\dfrac{1}{\\varepsilon}',
            ruleTag: 'Archimedes',
            whyDetail: 'Nach dem archimedischen Axiom gibt es zu jeder reellen Zahl $\\dfrac{1}{\\varepsilon}$ eine natürliche Zahl $N > \\dfrac{1}{\\varepsilon}$ (z. B. $N = \\lfloor \\frac{1}{\\varepsilon}\\rfloor + 1$).',
            highlightAction: 'limit',
            checkpoint: {
              prompt: 'Welches kleinste $N \\in \\mathbb{N}$ garantiert $\\dfrac{1}{n} < \\varepsilon$ für $\\varepsilon = 0{,}01$?',
              options: [
                { id: '101', labelText: '$N = 101$ (denn für $n = 100$ ist $\\frac{1}{100} = 0{,}01$, nicht echt kleiner!)' },
                { id: '100', labelText: '$N = 100$' },
              ],
              correctOptionId: '101',
              explanation: 'Achte auf das strikte $<$! Bei $n=100$ ist $|a_{100}-2| = 0{,}01 \\not< 0{,}01$, erst ab $n \\ge 101$ stimmt es.',
            },
          },
        ],
      },
      {
        id: 'mae02-res',
        type: 'resolution',
        title: 'Auflösung: Rückwärts rechnen, vorwärts aufschreiben',
        recapProblem: 'Wie zeigt man Konvergenz über $\\varepsilon$ und $N$?',
        solutionStepsLatex: [
          '\\text{Wähle } N > \\dfrac{1}{\\varepsilon}. \\text{ Dann gilt für alle } n \\ge N: \\quad |a_n - 2| = \\dfrac{1}{n} \\le \\dfrac{1}{N} < \\varepsilon.',
        ],
        finalAnswer: 'Mit $N(\\varepsilon) = \\lfloor \\frac{1}{\\varepsilon}\\rfloor + 1$ liegen ab $N$ alle Folgenglieder im $\\varepsilon$-Schlauch.',
        takeaway: 'Jede konvergente Folge ist automatisch **beschränkt** — aber nicht jede beschränkte Folge konvergiert (z. B. $(-1)^n$).',
        animation: {
          scene: 'mae-epsilon-n-sequence',
          controls: [
            { id: 'eps', label: 'ε', min: 0.08, max: 0.6, step: 0.02, defaultValue: 0.2 },
          ],
        },
      },
      {
        id: 'mae02-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Eindeutigkeit des Grenzwerts',
        prompt: 'Warum kann eine Folge niemals zwei verschiedene Grenzwerte $a \\neq b$ haben? Baue den klassischen $\\varepsilon$-Widerspruchsbeweis zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'a_n \\to a \\;\\land\\; a_n \\to b \\implies a = b',
          steps: [
            {
              id: 'assume',
              label: 'Annahme',
              content: 'Angenommen $a \\neq b$. Wähle $\\varepsilon := \\dfrac{|a - b|}{2} > 0$.',
            },
            {
              id: 'nmax',
              label: 'Startindex',
              content: 'Es gibt $N_1, N_2$ für $\\varepsilon$. Setze $N := \\max(N_1, N_2)$.',
            },
            {
              id: 'tri',
              label: 'Dreiecksungl.',
              content: 'Für $n \\ge N$ gilt $|a-b| \\le |a - a_n| + |a_n - b| < \\varepsilon + \\varepsilon = |a-b|$.',
            },
            {
              id: 'contra',
              label: 'Widerspruch',
              content: '$|a-b| < |a-b|$ ist ein Widerspruch! Also muss $a = b$ gelten.',
            },
            {
              id: 'bad',
              label: 'Falle',
              content: 'Wir wählen $\\varepsilon := |a-b| \\cdot 2$, damit beide Schläuche extra groß sind.',
              wrongReason: 'Zu große Schläuche überlappen sich — wir brauchen gerade *disjunkte* Schläuche mit $\\varepsilon = \\dfrac{|a-b|}{2}$!',
            },
          ],
          correctOrder: ['assume', 'nmax', 'tri', 'contra'],
        },
        hint: 'Trenne $a$ und $b$ durch zwei nicht-überlappende Schläuche mit Radius $\\varepsilon = \\frac{|a-b|}{2}$.',
        solutionExplanation: 'Genau! Die $\\varepsilon/2$-Technik + Dreiecksungleichung ist das Standardwerkzeug in ganz Analysis I.',
      },
      {
        id: 'mae02-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Klausur-Rechencheck: N(ε) explizit bestimmen',
        prompt: 'Für $a_n = \\dfrac{3n - 2}{n + 1}$ gilt $\\lim a_n = 3$. Ab welchem kleinsten $N \\in \\mathbb{N}$ gilt $|a_n - 3| < \\varepsilon = 0{,}05$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'n100', latex: '\\left|\\dfrac{-5}{n+1}\\right| < \\dfrac{1}{20} \\iff n + 1 > 100 \\iff N = 100' },
            { id: 'n99', latex: 'N = 99' },
            { id: 'n20', latex: 'N = 20' },
          ],
          correctOptionId: 'n100',
        },
        hint: 'Vereinfache erst $|\\frac{3n-2}{n+1} - 3| = \\frac{5}{n+1}$ und löse $\\frac{5}{n+1} < \\frac{1}{20}$ nach $n$ auf!',
        solutionExplanation: 'Exakt! Für $n = 99$ ist $\\frac{5}{100} = 0{,}05$ (nicht strikt kleiner) — erst ab $N = 100$ gilt $|a_n - 3| < 0{,}05$.',
      },
      {
        id: 'mae02-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'Einschachtelungssatz anwenden',
        prompt: 'Welcher Grenzwert ergibt sich sofort per Einschachtelungssatz für $a_n = \\dfrac{\\cos(n^2)}{n}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'zero', latex: '-\\dfrac{1}{n} \\le \\dfrac{\\cos(n^2)}{n} \\le \\dfrac{1}{n} \\implies \\lim_{n\\to\\infty} a_n = 0' },
            { id: 'div', text: 'Die Folge divergiert, weil $\\cos(n^2)$ oszilliert.' },
            { id: 'one', latex: '\\lim_{n\\to\\infty} a_n = 1' },
          ],
          correctOptionId: 'zero',
        },
        hint: 'Nutze $-1 \\le \\cos(n^2) \\le 1$ und teile durch $n > 0$!',
        solutionExplanation: 'Perfekt! Auch wenn der Zähler wild springt, drücken $-\\frac{1}{n}$ und $+\\frac{1}{n}$ die Folge auf $0$.',
      },
      {
        id: 'mae02-sum',
        type: 'summary',
        title: 'Merksatz: ε-N-Konvergenz',
        keyTakeaways: [
          'Quantoren-Reihenfolge ist heilig: $\\forall \\varepsilon > 0\\; \\exists N\\; \\forall n \\ge N$ (erst $\\varepsilon$, dann $N(\\varepsilon)$!).',
          'Grenzwerte sind eindeutig; jede konvergente Folge ist beschränkt.',
          'Grenzwertsätze (Summe, Produkt, Quotient bei $b \\neq 0$) ersparen ständiges $\\varepsilon$-$N$-Rechnen, sobald Grundgrenzwerte sitzen.',
        ],
        keyFormulasLatex: [
          { label: 'Definition', latex: '\\forall\\,\\varepsilon>0\\;\\exists\\,N\\in\\mathbb{N}\\;\\forall\\,n\\ge N:\\;|a_n-a|<\\varepsilon' },
        ],
        pitfallWarning: 'Die Quantoren $\\forall \\varepsilon\\; \\exists N$ darf man niemals vertauschen! „$\\exists N\\; \\forall \\varepsilon$“ würde bedeuten, dass die Folge ab $N$ konstant gleich $a$ ist.',
      },
    ],
  },

  // =========================================================================
  // 3. HÄUFUNGSWERTE & SATZ VON BOLZANO-WEIERSTRASS
  // =========================================================================
  {
    id: 'mae-03-bolzano-weierstrass',
    courseId: 'mae',
    moduleId: 'mae-m1-sequences',
    order: 3,
    title: 'Häufungswerte & Bolzano-Weierstraß',
    subtitle: 'Warum jede beschränkte Folge eine konvergente Teilfolge hat — der berühmte Intervallhalbierungsbeweis',
    estimatedMinutes: 5,
    concepts: ['Häufungswert vs. Grenzwert', 'Satz von Bolzano-Weierstraß'],
    keywords: ['Häufungswert', 'Teilfolge', 'Bolzano-Weierstraß', 'Beschränktheit', 'Bisektion'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae03-prob',
        type: 'problem',
        badge: 'maE · Schlüsselsatz der Analysis',
        title: 'Gefangen im Intervall — es gibt kein Entkommen!',
        story:
          'Die Folge $a_n = (-1)^n\\dfrac{n}{n+1}$ springt ewig hin und her und hat **keinen** Grenzwert. Erhöhe den Schritt-Slider $k$: Durch wiederholtes Halbieren des Intervalls fangen wir trotzdem eine konvergente Teilfolge ein!',
        question:
          'Was unterscheidet einen **Häufungswert** von einem Grenzwert — und warum garantiert Beschränktheit allein schon mindestens einen Häufungswert?',
        animation: {
          scene: 'mae-bolzano-bisection',
          controls: [
            { id: 'k', label: 'Halbierungsschritt k', min: 0, max: 5, step: 1, defaultValue: 2 },
          ],
        },
      },
      {
        id: 'mae03-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Grenzwert vs. Häufungswert',
        explanation:
          'Bei einem **Grenzwert** liegen *fast alle* Glieder (alle bis auf endlich viele) in jeder $\\varepsilon$-Umgebung. Bei einem **Häufungswert** genügt es, dass **unendlich viele** Glieder in jeder $\\varepsilon$-Umgebung liegen — äquivalent: Es gibt eine **Teilfolge** $(a_{n_k})$, die gegen diesen Wert konvergiert.',
        formulaLatex: '\\text{Satz von Bolzano-Weierstraß: Jede beschränkte Folge in } \\mathbb{R} \\text{ besitzt eine konvergente Teilfolge.}',
      },
      {
        id: 'mae03-deriv',
        type: 'derivation',
        title: 'Beweis von Bolzano-Weierstraß (Intervallhalbierung)',
        goalLatex: '|a_n| \\le M \\implies \\exists\\text{ Teilfolge } (a_{n_k}) \\text{ mit } \\lim_{k\\to\\infty} a_{n_k} = h',
        intro: 'Die Beweisidee ist genial: Wir sperren unendlich viele Folgenglieder in immer halb so große Käfige ein.',
        steps: [
          {
            id: 'mae03-s1',
            title: 'Startintervall I₀ wählen',
            formulaLatex: 'I_0 = [u_0, v_0] = [-M, M] \\quad \\text{enthält alle } a_n',
            ruleTag: 'Beschränktheit',
            whyDetail: 'Da $(a_n)$ beschränkt ist, existiert ein $M > 0$ mit $-M \\le a_n \\le M$ für alle $n \\in \\mathbb{N}$.',
            highlightAction: 'neutral',
          },
          {
            id: 'mae03-s2',
            title: 'Halbieren nach dem Schubfachprinzip',
            formulaLatex: 'I_k = [u_k, m_k] \\cup [m_k, v_k], \\quad m_k = \\dfrac{u_k + v_k}{2}',
            ruleTag: 'Bisektion',
            whyDetail: 'Da in $I_k$ unendlich viele Folgenglieder liegen, muss mindestens eine der beiden Hälften wieder **unendlich viele** Folgenglieder enthalten! Diese Hälfte wählen wir als $I_{k+1}$.',
            highlightAction: 'factor',
            checkpoint: {
              prompt: 'Warum enthält mindestens eine der beiden Hälften von $I_k$ unendlich viele Folgenglieder?',
              options: [
                { id: 'inf', labelText: 'Wären in beiden Hälften nur endlich viele, gäbe es insgesamt nur endlich viele Glieder in $I_k$!' },
                { id: 'mid', labelText: 'Weil der Mittelpunkt $m_k$ immer ein Folgenglied ist.' },
              ],
              correctOptionId: 'inf',
              explanation: 'Endlich plus endlich bleibt endlich — unendlich viele Glieder lassen sich nicht auf zwei endliche Hälften aufteilen!',
            },
          },
          {
            id: 'mae03-s3',
            title: 'Intervallschachtelung & Teilfolge picken',
            formulaLatex: 'v_k - u_k = \\dfrac{2M}{2^k} \\xrightarrow{k\\to\\infty} 0 \\implies \\bigcap_{k=0}^{\\infty} I_k = \\{h\\}',
            ruleTag: 'Vollständigkeit',
            whyDetail: 'Die Intervalle $I_0 \\supset I_1 \\supset I_2 \\supset \\dots$ bilden eine Intervallschachtelung in $\\mathbb{R}$ mit eindeutigem Punkt $h$. Da jedes $I_k$ unendlich viele Glieder enthält, können wir streng wachsend $n_1 < n_2 < \\dots$ mit $a_{n_k} \\in I_k$ wählen. Nach Einschachtelungssatz gilt $a_{n_k} \\to h$!',
            highlightAction: 'limit',
          },
        ],
      },
      {
        id: 'mae03-res',
        type: 'resolution',
        title: 'Auflösung: Eingekreist bis auf einen Punkt',
        recapProblem: 'Wie entsteht die konvergente Teilfolge bei $a_n = (-1)^n \\frac{n}{n+1}$?',
        solutionStepsLatex: [
          'a_{2k} = \\dfrac{2k}{2k+1} \\to +1, \\qquad a_{2k-1} = -\\dfrac{2k-1}{2k} \\to -1',
        ],
        finalAnswer: 'Die Folge hat zwei Häufungswerte ($+1$ und $-1$), also keinen Grenzwert — aber zwei konvergente Teilfolgen!',
        takeaway: 'Eine beschränkte Folge konvergiert genau dann, wenn sie **genau einen** Häufungswert besitzt.',
        animation: {
          scene: 'mae-bolzano-bisection',
          controls: [
            { id: 'k', label: 'Schritt k', min: 0, max: 5, step: 1, defaultValue: 4 },
          ],
        },
      },
      {
        id: 'mae03-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Konvergenz ⇔ beschränkt + 1 Häufungswert',
        prompt: 'Warum gilt Bolzano-Weierstraß **nicht** für die unbeschränkte Folge $a_n = n$, und welche Kette beweist Bolzano-Weierstraß in $\\mathbb{R}$?',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\text{Beweisschritte für Bolzano-Weierstraß in } \\mathbb{R}',
          steps: [
            {
              id: 's1',
              label: 'Käfig',
              content: 'Beschränktheit liefert ein Startintervall $I_0 = [-M, M]$ mit allen $a_n$.',
            },
            {
              id: 's2',
              label: 'Halbieren',
              content: 'Wähle rekursiv die Hälfte $I_{k+1} \\subset I_k$ mit unendlich vielen Folgengliedern.',
            },
            {
              id: 's3',
              label: 'Schachtelung',
              content: 'Wegen $|I_k| = \\dfrac{2M}{2^k} \\to 0$ existiert nach Vollständigkeit ein Punkt $h \\in \\bigcap I_k$.',
            },
            {
              id: 's4',
              label: 'Teilfolge',
              content: 'Wähle $n_1 < n_2 < \\dots$ mit $a_{n_k} \\in I_k \\implies |a_{n_k} - h| \\le \\dfrac{2M}{2^k} \\to 0$.',
            },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Da $I_k$ in $\\mathbb{Q}$ liegt, liegt der Schachtelungspunkt $h$ automatisch in $\\mathbb{Q}$.',
              wrongReason: 'Falsch! $\\mathbb{Q}$ ist nicht vollständig — eine Schachtelung rationaler Intervalle kann einen irrationalen Punkt wie $\\sqrt{2}$ treffen!',
            },
          ],
          correctOrder: ['s1', 's2', 's3', 's4'],
        },
        hint: 'Käfig $\\to$ Halbieren $\\to$ Schachtelung in $\\mathbb{R}$ $\\to$ Teilfolge herauspicken.',
        solutionExplanation: 'Perfekt! Die Vollständigkeit von $\\mathbb{R}$ ist das Herzstück des Beweises — in $\\mathbb{Q}$ gilt Bolzano-Weierstraß nicht.',
      },
      {
        id: 'mae03-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Häufungswerte bestimmen',
        prompt: 'Welche Menge von Häufungswerten hat die Folge $a_n = (-1)^n + \\dfrac{1}{n}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'pm1', latex: 'H = \\{-1,\\; +1\\} \\text{ (gerade Teilfolge } \\to +1\\text{, ungerade } \\to -1\\text{)}' },
            { id: 'only1', latex: 'H = \\{+1\\}' },
            { id: 'empty', latex: 'H = \\emptyset' },
          ],
          correctOptionId: 'pm1',
        },
        hint: 'Zerlege die Folge in gerade Indizes $n = 2k$ und ungerade Indizes $n = 2k-1$!',
        solutionExplanation: 'Genau! $\\limsup a_n = +1$ und $\\liminf a_n = -1$ — weil sie verschieden sind, konvergiert die Folge nicht.',
      },
      {
        id: 'mae03-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'Falle: Nur 1 Häufungswert, trotzdem divergent!',
        prompt: 'Warum konvergiert $a_{2k} = \\dfrac{1}{k}$, $a_{2k+1} = 2k+1$ NICHT, obwohl sie nur den einzigen Häufungswert $0$ hat?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'unbdd', text: 'Weil sie **unbeschränkt** ist — die ungerade Teilfolge haut gegen $+\\infty$ ab!' },
            { id: 'two', text: 'Weil sie eigentlich zwei Häufungswerte hat.' },
            { id: 'mono', text: 'Weil sie nicht monoton ist.' },
          ],
          correctOptionId: 'unbdd',
        },
        hint: 'Prüfe die Beschränktheit der ungeraden Folgenglieder!',
        solutionExplanation: 'Merke: „Genau ein Häufungswert $\\iff$ konvergent“ gilt NUR für **beschränkte** Folgen!',
      },
      {
        id: 'mae03-sum',
        type: 'summary',
        title: 'Merksatz: Bolzano-Weierstraß',
        keyTakeaways: [
          'Grenzwert: *fast alle* Glieder in jeder $\\varepsilon$-Umgebung. Häufungswert: *unendlich viele* Glieder.',
          'Bolzano-Weierstraß: Jede **beschränkte** Folge in $\\mathbb{R}$ hat mindestens eine konvergente Teilfolge.',
          'Unbeschränkte Folgen wie $a_n = n$ haben keinen Häufungswert.',
        ],
        keyFormulasLatex: [
          { label: 'Intervallbreite', latex: '|I_k| = \\dfrac{v_0 - u_0}{2^k} \\xrightarrow{k\\to\\infty} 0' },
        ],
        pitfallWarning: '„Genau ein Häufungswert“ reicht OHNE Beschränktheit nicht für Konvergenz! Gegenbeispiel: $a_{2k} = 0$ und $a_{2k+1} = 2k+1$ hat nur den Häufungswert $0$, divergiert aber!',
      },
    ],
  },

  // =========================================================================
  // 4. VOLLSTÄNDIGKEIT VON R & MONOTONIEKRITERIUM (LIM (1+1/n)^n = e)
  // =========================================================================
  {
    id: 'mae-04-completeness-monotone',
    courseId: 'mae',
    moduleId: 'mae-m1-sequences',
    order: 4,
    title: 'Vollständigkeit von ℝ & Monotoniekriterium',
    subtitle: 'Intervallschachtelung, Supremum/Infimum und der strenge Mathe*-Beweis für lim (1 + 1/n)ⁿ = e',
    estimatedMinutes: 6,
    concepts: ['Intervallschachtelung & Supremum', 'Monotoniekriterium für Folgen'],
    keywords: ['Vollständigkeit', 'Intervallschachtelung', 'Supremum', 'Monotoniekriterium', 'Eulersche Zahl'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae04-prob',
        type: 'problem',
        badge: 'maE · Das Geheimnis von ℝ',
        title: 'Woher wissen wir, dass ein Grenzwert existiert, den wir nicht kennen?',
        story:
          'Erhöhe $n$: Die untere Folge $a_n = \\left(1+\\dfrac{1}{n}\\right)^n$ wächst streng, die obere Folge $b_n = \\left(1+\\dfrac{1}{n}\\right)^{n+1}$ fällt streng — und beide klemmen die irrationale Zahl $e$ immer enger ein!',
        question:
          'Warum reicht „monoton wachsend + nach oben beschränkt“ in $\\mathbb{R}$ (aber nicht in $\\mathbb{Q}$!), um Konvergenz zu beweisen?',
        animation: {
          scene: 'mae-interval-nesting-e',
          controls: [
            { id: 'n', label: 'Schachtelung n', min: 1, max: 8, step: 1, defaultValue: 4 },
          ],
        },
      },
      {
        id: 'mae04-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Vollständigkeit & Monotoniekriterium',
        explanation:
          'Die **Vollständigkeit von $\\mathbb{R}$** besagt: Jede Intervallschachtelung $[a_n, b_n]$ mit $b_n - a_n \\to 0$ enthält genau eine reelle Zahl $c$. Daraus folgt die Existenz des **Supremums** (kleinste obere Schranke) und das **Monotoniekriterium**:',
        formulaLatex: '(a_n) \\text{ monoton wachsend und nach oben beschränkt} \\implies \\lim_{n\\to\\infty} a_n = \\sup\\{a_n\\}',
      },
      {
        id: 'mae04-deriv',
        type: 'derivation',
        title: 'Beweis: (1 + 1/n)ⁿ und (1 + 1/n)ⁿ⁺¹ bilden eine Intervallschachtelung',
        goalLatex: 'a_n := \\left(1+\\dfrac{1}{n}\\right)^n < e < \\left(1+\\dfrac{1}{n}\\right)^{n+1} =: b_n',
        intro: 'Mit der Bernoullischen Ungleichung beweisen wir, dass $(a_n)$ streng wächst, $(b_n)$ streng fällt und $b_n - a_n \\to 0$.',
        steps: [
          {
            id: 'mae04-s1',
            title: 'Quotient aₙ₊₁ / aₙ > 1 per Bernoulli',
            formulaLatex: '\\dfrac{a_{n+1}}{a_n} = \\dfrac{\\left(1+\\frac{1}{n+1}\\right)^{n+1}}{\\left(1+\\frac{1}{n}\\right)^n} \\;\\ge\\; 1 \\quad (\\text{via Bernoulli})',
            ruleTag: 'Monotonie aₙ',
            whyDetail: 'Schreibt man $\\frac{a_{n+1}}{a_n} = \\left(1 - \\frac{1}{(n+1)^2}\\right)^{n+1} \\cdot \\frac{n+1}{n}$ und wendet Bernoulli auf $\\left(1 - \\frac{1}{(n+1)^2}\\right)^{n+1} \\ge 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$ an, kürzt sich alles exakt zu $\\ge 1$!',
            highlightAction: 'factor',
          },
          {
            id: 'mae04-s2',
            title: 'Obere Schranke bₙ fällt monoton',
            formulaLatex: 'b_n = a_n\\cdot\\left(1+\\dfrac{1}{n}\\right) \\implies b_1 = 4 \\ge b_2 = \\dfrac{27}{8} > b_3 > \\dots',
            ruleTag: 'Monotonie bₙ',
            whyDetail: 'Analog zeigt man per Bernoulli $\\frac{b_{n-1}}{b_n} > 1$. Damit liegt jedes $a_n$ unter $b_1 = 4$ — die Folge $(a_n)$ ist nach oben beschränkt!',
            highlightAction: 'neutral',
          },
          {
            id: 'mae04-s3',
            title: 'Intervallbreite schrumpft gegen 0',
            formulaLatex: '0 < b_n - a_n = a_n\\cdot\\dfrac{1}{n} < \\dfrac{4}{n} \\xrightarrow{n\\to\\infty} 0',
            ruleTag: 'Nullfolge',
            whyDetail: 'Da $a_n < 4$ ist, schrumpft die Breite $b_n - a_n < \\dfrac{4}{n} \\to 0$. Nach dem Intervallschachtelungsprinzip gibt es eine eindeutige reelle Zahl $e = \\lim a_n = \\lim b_n$!',
            highlightAction: 'limit',
            checkpoint: {
              prompt: 'Warum gilt $b_n - a_n < \\dfrac{4}{n}$?',
              options: [
                { id: 'bound', labelText: 'Weil $b_n - a_n = a_n \\cdot \\frac{1}{n}$ und $a_n < b_1 = 4$ für alle $n$ gilt!' },
                { id: 'const', labelText: 'Weil $a_n$ immer kleiner als $1$ ist.' },
              ],
              correctOptionId: 'bound',
              explanation: 'Genau: $b_n - a_n = a_n(1+\\frac{1}{n}) - a_n = \\frac{a_n}{n} < \\frac{4}{n} \\to 0$.',
            },
          },
        ],
      },
      {
        id: 'mae04-res',
        type: 'resolution',
        title: 'Auflösung: Existenz von e ohne Taschenrechner bewiesen!',
        recapProblem: 'Wie sichern wir die Existenz von $e$?',
        solutionStepsLatex: [
          'a_n \\uparrow, \\quad b_n \\downarrow, \\quad b_n - a_n < \\dfrac{4}{n} \\to 0 \\implies \\exists!\\, e \\in \\bigcap_{n=1}^\\infty [a_n, b_n]',
        ],
        finalAnswer: 'Das Intervallschachtelungsprinzip in $\\mathbb{R}$ garantiert die Existenz des eindeutigen Grenzwerts $e \\approx 2{,}71828\\dots$',
        takeaway: 'In $\\mathbb{Q}$ gibt es Löcher ($\\sqrt{2}, e, \\pi$) — erst die Vollständigkeit von $\\mathbb{R}$ macht Analysis möglich!',
        animation: {
          scene: 'mae-interval-nesting-e',
          controls: [
            { id: 'n', label: 'n', min: 1, max: 8, step: 1, defaultValue: 6 },
          ],
        },
      },
      {
        id: 'mae04-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Rekursive Folge per Monotoniekriterium',
        prompt: 'Für $a_1 = 1$, $a_{n+1} = \\sqrt{2 + a_n}$ wollen wir den Grenzwert finden. Bringe die 4 Schritte in die zwingende logische Reihenfolge!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'a_1 = 1,\\; a_{n+1} = \\sqrt{2 + a_n} \\implies \\lim_{n\\to\\infty} a_n = 2',
          steps: [
            {
              id: 'bound',
              label: '1. Schranke',
              content: 'Per Induktion zeigen: $a_n < 2$ für alle $n$ (IA: $1<2$; IS: $\\sqrt{2+a_n} < \\sqrt{4} = 2$).',
            },
            {
              id: 'mono',
              label: '2. Monotonie',
              content: 'Zeigen: $a_{n+1} > a_n$ (da $a_n < 2 \\implies a_n^2 - a_n - 2 < 0 \\implies 2 + a_n > a_n^2$).',
            },
            {
              id: 'exists',
              label: '3. Existenz',
              content: 'Nach dem Monotoniekriterium **existiert** der Grenzwert $a := \\lim_{n\\to\\infty} a_n \\in [1, 2]$.',
            },
            {
              id: 'solve',
              label: '4. Berechnen',
              content: 'Erst jetzt darf man $a = \\sqrt{2+a} \\implies a^2 - a - 2 = 0 \\implies a = 2$ lösen!',
            },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Sofort $a = \\sqrt{2+a}$ setzen ohne Existenzbeweis — das reicht immer!',
              wrongReason: 'Gefährlicher Fehler! Für $a_{n+1} = 2a_n - 1$ liefert $a = 2a-1$ zwar $a=1$, obwohl die Folge ab $a_1=2$ gegen $+\\infty$ divergiert!',
            },
          ],
          correctOrder: ['bound', 'mono', 'exists', 'solve'],
        },
        hint: 'Du darfst die Grenzwertgleichung $a = f(a)$ erst lösen, NACHDEM du bewiesen hast, dass der Grenzwert existiert!',
        solutionExplanation: 'Genau das ist ein Lieblingsfehler in Mathe*-Klausuren: Immer erst Beschränktheit + Monotonie $\\to$ Existenz, und erst DANN $a = f(a)$ auflösen!',
      },
      {
        id: 'mae04-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Supremum vs. Maximum bestimmen',
        prompt: 'Bestimme Supremum und Maximum der Menge $M = \\left\\{1 - \\dfrac{1}{n} \\;\\middle|\\; n \\in \\mathbb{N}\\right\\}$.',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'sup1', latex: '\\sup M = 1\\text{, aber } \\max M \\text{ existiert nicht (da } 1 \\notin M\\text{!)}' },
            { id: 'max1', latex: '\\sup M = \\max M = 1' },
            { id: 'none', text: 'Weder Supremum noch Maximum existieren.' },
          ],
          correctOptionId: 'sup1',
        },
        hint: 'Prüfe, ob die kleinste obere Schranke $1$ selbst Element der Menge $M$ ist!',
        solutionExplanation: 'Genau! Ein Maximum muss selbst in $M$ liegen — ein Supremum darf auch „knapp außerhalb“ als Grenzwert liegen.',
      },
      {
        id: 'mae04-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'Warum bricht die Intervallschachtelung in ℚ?',
        prompt: 'Warum hat die Intervallschachtelung $I_n = [a_n, b_n]$ mit $a_n^2 < 2 < b_n^2$ in $\\mathbb{Q}$ KEINEN Schnittpunkt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'irr', text: 'Weil der eindeutige Schachtelungspunkt $\\sqrt{2}$ irrational ist ($\\sqrt{2} \\notin \\mathbb{Q}$) — $\\mathbb{Q}$ hat Lücken!' },
            { id: 'width', text: 'Weil $b_n - a_n$ nicht gegen $0$ geht.' },
            { id: 'dense', text: 'Weil $\\mathbb{Q}$ nicht dicht liegt.' },
          ],
          correctOptionId: 'irr',
        },
        hint: 'Welcher Zahl nähern sich $a_n$ und $b_n$ mit $a_n^2 < 2 < b_n^2$ an?',
        solutionExplanation: 'Genau! $\\mathbb{Q}$ ist zwar dicht, aber nicht vollständig — erst $\\mathbb{R}$ schließt alle irrationalen Lücken.',
      },
      {
        id: 'mae04-sum',
        type: 'summary',
        title: 'Merksatz: Vollständigkeit & Monotoniekriterium',
        keyTakeaways: [
          'Vollständigkeit von $\\mathbb{R}$: Jede Intervallschachtelung hat genau einen inneren Punkt (in $\\mathbb{Q}$ falsch!).',
          'Monotoniekriterium: Monoton wachsend + nach oben beschränkt $\\implies$ konvergent (gegen das Supremum).',
          'Bei rekursiven Folgen immer erst Konvergenz beweisen, danach $a = f(a)$ lösen!',
        ],
        keyFormulasLatex: [
          { label: 'Eulersche Zahl', latex: 'e = \\lim_{n\\to\\infty}\\left(1+\\dfrac{1}{n}\\right)^n' },
        ],
        pitfallWarning: 'Die harmonische Reihe $s_n = \\sum_{k=1}^n \\frac{1}{k}$ ist zwar streng monoton wachsend, aber NICHT nach oben beschränkt — sie divergiert gegen $+\\infty$!',
      },
    ],
  },

  // =========================================================================
  // 5. CAUCHY-KRITERIUM & BANACHSCHER FIXPUNKTSATZ
  // =========================================================================
  {
    id: 'mae-05-cauchy-banach',
    courseId: 'mae',
    moduleId: 'mae-m1-sequences',
    order: 5,
    title: 'Cauchy-Kriterium & Banachscher Fixpunktsatz',
    subtitle: 'Konvergenz ohne Grenzwert-Kenntnis, Kontraktionen q < 1 und das Newton-Verfahren als Spezialfall',
    estimatedMinutes: 6,
    concepts: ['Cauchy-Konvergenzkriterium', 'Banachscher Fixpunktsatz'],
    keywords: ['Cauchy-Folge', 'Banachscher Fixpunktsatz', 'Kontraktion', 'Fixpunkt', 'Newton-Verfahren'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae05-prob',
        type: 'problem',
        badge: 'maE · Highlight 1. Semester',
        title: 'Wann zieht eine Iteration $x_{n+1} = g(x_n)$ magisch in den Fixpunkt?',
        story:
          'Ziehe am **Kontraktions-Slider** $q$: Für $q < 1$ schrumpft jeder Schritt die Distanz und das Cobweb-Netz spiralt sicher in den orangen Fixpunkt $x^* = 1$. Ab $q \\ge 1$ explodiert die Spirale!',
        question:
          'Wie beweisen wir gleichzeitig **Existenz**, **Eindeutigkeit** und sogar eine **Fehlerabschätzung** des Fixpunkts?',
        animation: {
          scene: 'mae-banach-cobweb',
          controls: [
            { id: 'q', label: 'Kontraktion q', min: 0.2, max: 1.3, step: 0.05, defaultValue: 0.6 },
          ],
        },
      },
      {
        id: 'mae05-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Cauchy-Folgen & Vollständigkeit',
        explanation:
          'Eine Folge $(x_n)$ heißt **Cauchy-Folge**, wenn ihre Glieder untereinander beliebig dicht zusammenrücken — ganz ohne den Grenzwert $x^*$ vorab zu kennen. In $\\mathbb{R}$ gilt das **Cauchy-Kriterium**:',
        formulaLatex: '(x_n) \\text{ konvergent in } \\mathbb{R} \\iff \\forall\\,\\varepsilon > 0\\;\\exists\\,N\\;\\forall\\,m,n \\ge N:\\; |x_m - x_n| < \\varepsilon',
      },
      {
        id: 'mae05-c2',
        type: 'concept',
        conceptIndex: 2,
        title: 'Banachscher Fixpunktsatz (Kontraktion)',
        explanation:
          'Bildet $g: [a,b] \\to [a,b]$ ein abgeschlossenes Intervall in sich ab und schrumpft Abstände um einen festen Faktor $0 \\le q < 1$, dann konvergiert $x_{n+1} = g(x_n)$ für **jeden** Startwert $x_0 \\in [a,b]$ gegen den **eindeutigen** Fixpunkt $x^* = g(x^*)$:',
        formulaLatex: '|g(x) - g(y)| \\le q\\cdot |x - y| \\quad (0 \\le q < 1) \\implies |x_n - x^*| \\le \\dfrac{q^n}{1-q}\\,|x_1 - x_0|',
        tokenLinks: [
          { id: 'q', latex: 'q < 1', color: 'emerald', meaning: 'Kontraktionsfaktor: schrumpft jeden Schrittabstand geometrisch', highlightKey: 'q' },
          { id: 'xstar', latex: 'x^*', color: 'amber', meaning: 'Eindeutiger Fixpunkt g(x*) = x*, in den jede Startfolge spiralt', highlightKey: 'xstar' },
        ],
        sideCards: [
          {
            id: 'mae05-newton',
            tabLabel: 'Newton-Trick',
            kind: 'deep-dive',
            title: 'Newton-Verfahren als Banach-Spezialfall',
            body: 'Das Newton-Verfahren $x_{n+1} = g(x_n)$ mit $g(x) = x - \\dfrac{f(x)}{f\'(x)}$ hat an einer einfachen Nullstelle $x^*$ die Ableitung $g\'(x^*) = \\dfrac{f(x^*)f\'\'(x^*)}{(f\'(x^*))^2} = 0 < 1$! In einer Umgebung von $x^*$ ist $g$ also eine Super-Kontraktion.',
          },
        ],
      },
      {
        id: 'mae05-deriv',
        type: 'derivation',
        title: 'Beweis des Banachschen Fixpunktsatzes via Cauchy',
        goalLatex: '|x_m - x_n| \\le \\dfrac{q^n}{1-q}\\,|x_1 - x_0| \\xrightarrow{n\\to\\infty} 0',
        intro: 'Wir zeigen in 3 sauberen Schritten, dass $(x_n)$ eine Cauchy-Folge ist und ihr Grenzwert der eindeutige Fixpunkt sein muss.',
        steps: [
          {
            id: 'mae05-s1',
            title: 'Schrittweiten schrumpfen geometrisch',
            formulaLatex: '|x_{k+1} - x_k| = |g(x_k) - g(x_{k-1})| \\le q\\,|x_k - x_{k-1}| \\le \\dots \\le q^k\\,|x_1 - x_0|',
            ruleTag: 'Induktion',
            whyDetail: 'Durch $k$-maliges Anwenden der Kontraktionsungleichung fällt der Abstand aufeinanderfolgender Glieder wie $q^k$.',
            highlightAction: 'factor',
          },
          {
            id: 'mae05-s2',
            title: 'Teleskopsumme & geometrische Reihe → Cauchy!',
            formulaLatex: '|x_m - x_n| \\le \\sum_{k=n}^{m-1} |x_{k+1}-x_k| \\le |x_1-x_0|\\sum_{k=n}^{\\infty} q^k = \\dfrac{q^n}{1-q}|x_1-x_0|',
            ruleTag: 'Cauchy-Beweis',
            whyDetail: 'Da $0 \\le q < 1$, geht $\\dfrac{q^n}{1-q} \\to 0$. Also ist $(x_n)$ eine **Cauchy-Folge** und konvergiert in dem abgeschlossenen Intervall $[a,b]$ gegen ein $x^* \\in [a,b]$!',
            highlightAction: 'limit',
            checkpoint: {
              prompt: 'Warum brauchen wir $q < 1$ streng (und nicht nur $|g(x)-g(y)| < |x-y|$)?',
              options: [
                { id: 'geom', labelText: 'Nur für festes $q < 1$ konvergiert die geometrische Reihe $\\sum q^k = \\frac{1}{1-q}$!' },
                { id: 'zero', labelText: 'Weil $q=1$ durch $0$ teilt, aber es gibt trotzdem immer einen Fixpunkt.' },
              ],
              correctOptionId: 'geom',
              explanation: 'Gegenbeispiel: $g(x) = x + \\frac{1}{x}$ auf $[1,\\infty)$ erfüllt $|g\'(x)| = 1 - \\frac{1}{x^2} < 1$, hat aber KEINEN Fixpunkt!',
            },
          },
          {
            id: 'mae05-s3',
            title: 'Fixpunkt & Eindeutigkeit',
            formulaLatex: 'x^* = \\lim x_{n+1} = \\lim g(x_n) = g(x^*), \\qquad |x^* - y^*| = |g(x^*)-g(y^*)| \\le q|x^*-y^*|',
            ruleTag: 'Eindeutigkeit',
            whyDetail: 'Da jede Kontraktion stetig ist, darf der Limes in $g$ hineingezogen werden. Gäbe es zwei Fixpunkte $x^* \\neq y^*$, folgte $(1-q)|x^*-y^*| \\le 0$, Widerspruch zu $q < 1$!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'mae05-res',
        type: 'resolution',
        title: 'Auflösung: Cauchy + geometrische Reihe = Fixpunkt-Garantie',
        recapProblem: 'Warum konvergiert die Cobweb-Spirale für jedes $q < 1$?',
        solutionStepsLatex: [
          '|x_m - x_n| \\le \\dfrac{q^n}{1-q}|x_1-x_0| \\to 0 \\implies x_n \\to x^* = g(x^*)',
        ],
        finalAnswer: 'Jede Selbstabbildung $g: [a,b] \\to [a,b]$ mit Kontraktionszahl $q < 1$ besitzt genau einen Fixpunkt.',
        takeaway: 'Die a-priori-Abschätzung $|x_n - x^*| \\le \\frac{q^n}{1-q}|x_1-x_0|$ sagt dir schon nach dem 1. Schritt, wie viele Iterationen du für 10 Nachkommastellen brauchst!',
        animation: {
          scene: 'mae-banach-cobweb',
          controls: [
            { id: 'q', label: 'Kontraktion q', min: 0.2, max: 1.3, step: 0.05, defaultValue: 0.45 },
          ],
        },
      },
      {
        id: 'mae05-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Eindeutigkeit des Fixpunkts',
        prompt: 'Setze den 3-Zeilen-Beweis zusammen, dass eine Kontraktion mit $q < 1$ höchstens EINEN Fixpunkt haben kann!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'g(x^*)=x^* \\;\\land\\; g(y^*)=y^* \\implies x^* = y^*',
          steps: [
            {
              id: 'sub',
              label: 'Einsetzen',
              content: 'Nutze die Fixpunkteigenschaft: $|x^* - y^*| = |g(x^*) - g(y^*)|$.',
            },
            {
              id: 'kont',
              label: 'Kontraktion',
              content: 'Wende die Kontraktion an: $|g(x^*) - g(y^*)| \\le q\\cdot |x^* - y^*|$.',
            },
            {
              id: 'end',
              label: 'Folgerung',
              content: 'Also $(1 - q)\\cdot |x^* - y^*| \\le 0$. Wegen $1 - q > 0$ folgt $|x^* - y^*| = 0$, also $x^* = y^*$.',
            },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Teile beide Seiten direkt durch $|x^* - y^*|$ ohne Fallunterscheidung.',
              wrongReason: 'Vorsicht! Wenn $x^* = y^*$ ist, teilst du durch $0$. Umstellen zu $(1-q)|x^*-y^*| \\le 0$ vermeidet jede Division durch $0$!',
            },
          ],
          correctOrder: ['sub', 'kont', 'end'],
        },
        hint: 'Fixpunkteigenschaft $\\to$ Kontraktionsungleichung $\\to$ alles auf eine Seite bringen (keine Division durch 0!).',
        solutionExplanation: 'Sauber und elegant: $(1-q)|x^*-y^*| \\le 0$ mit $1-q > 0$ erzwingt $|x^*-y^*| = 0$.',
      },
      {
        id: 'mae05-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Klausur-Check: Kontraktionskonstante q bestimmen',
        prompt: 'Für $g(x) = \\dfrac{1}{2}\\cos(x)$ auf $\\mathbb{R}$ gilt nach dem Mittelwertsatz $|g(x) - g(y)| \\le q\\,|x - y|$. Welches kleinste $q$ garantiert Banach?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'half', latex: 'q = \\max |g\'(x)| = \\max \\left|-\\dfrac{1}{2}\\sin(x)\\right| = \\dfrac{1}{2} < 1' },
            { id: 'one', latex: 'q = 1' },
            { id: 'two', latex: 'q = 2' },
          ],
          correctOptionId: 'half',
        },
        hint: 'Leite $g(x)$ ab und bestimme $\\max_{x\\in\\mathbb{R}} |g\'(x)|$!',
        solutionExplanation: 'Perfekt! Mit $q = \\frac{1}{2} < 1$ halbiert jeder Iterationsschritt den Abstand zum eindeutigen Fixpunkt $x^* \\approx 0{,}4502$!',
      },
      {
        id: 'mae05-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'A-priori-Fehlerabschätzung nutzen',
        prompt: 'Bei einer Kontraktion mit $q = \\dfrac{1}{2}$ sei $|x_1 - x_0| = 1$. Wie groß ist der Fehler $|x_4 - x^*|$ nach $4$ Schritten höchstens?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'eighth', latex: '|x_4 - x^*| \\le \\dfrac{(1/2)^4}{1 - 1/2}\\cdot 1 = \\dfrac{1/16}{1/2} = \\dfrac{1}{8} = 0{,}125' },
            { id: 'half', latex: '|x_4 - x^*| \\le \\dfrac{1}{2}' },
            { id: 'sixteenth', latex: '|x_4 - x^*| \\le \\dfrac{1}{16}' },
          ],
          correctOptionId: 'eighth',
        },
        hint: 'Setze $n = 4$, $q = \\frac{1}{2}$ und $|x_1 - x_0| = 1$ in $\\dfrac{q^n}{1-q}|x_1-x_0|$ ein!',
        solutionExplanation: 'Genau! Vergiss den Faktor $\\frac{1}{1-q} = 2$ im Nenner nicht — er summiert alle zukünftigen Restschritte mit ein.',
      },
      {
        id: 'mae05-sum',
        type: 'summary',
        title: 'Merksatz: Cauchy & Banach',
        keyTakeaways: [
          'Cauchy-Kriterium: In $\\mathbb{R}$ ist eine Folge genau dann konvergent, wenn sie eine Cauchy-Folge ist.',
          'Banach: $g: [a,b] \\to [a,b]$ mit $|g(x)-g(y)| \\le q|x-y|$ ($q < 1$) $\\implies$ eindeutiger Fixpunkt $x^*$.',
          'Für differenzierbares $g$ reicht nach MWS: $\\max_{x\\in[a,b]} |g\'(x)| \\le q < 1$.',
        ],
        keyFormulasLatex: [
          { label: 'Fehlerabschätzung', latex: '|x_n - x^*| \\le \\dfrac{q^n}{1-q}\\,|x_1 - x_0|' },
        ],
        pitfallWarning: 'Es reicht NICHT, dass $|x_{n+1} - x_n| \\to 0$ geht! Gegenbeispiel: $s_n = \\sum_{k=1}^n \\frac{1}{k}$ hat $s_{n+1}-s_n = \\frac{1}{n+1} \\to 0$, ist aber KEINE Cauchy-Folge!',
      },
    ],
  },
];
