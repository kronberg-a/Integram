import type { Lesson } from '@/types/lesson';

export const MAE_CONTINUITY_SPACES_LESSONS: Lesson[] = [
  // =========================================================================
  // 6. STETIGKEIT (EPSILON-DELTA VS. FOLGEN) & DEFINITIONSLÜCKEN
  // =========================================================================
  {
    id: 'mae-06-epsilon-delta-continuity',
    courseId: 'mae',
    moduleId: 'mae-m2-continuity',
    order: 6,
    title: 'Stetigkeit (ε-δ vs. Folgen) & Lücken',
    subtitle: 'Warum „ohne Absetzen zeichnen“ nicht reicht: ε-δ-Spiel, x·sin(1/x) und gleichmäßige Stetigkeit',
    estimatedMinutes: 5,
    concepts: ['ε-δ- vs. Folgenstetigkeit', 'Stetige Fortsetzbarkeit & gleichmäßige Stetigkeit'],
    keywords: ['Stetigkeit', 'Epsilon-Delta', 'Folgenstetigkeit', 'Definitionslücke', 'gleichmäßige Stetigkeit'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae06-prob',
        type: 'problem',
        badge: 'maE · Strenge Stetigkeit',
        title: 'Das ε-δ-Spiel an einer Sprungstelle',
        story:
          'Verändere zuerst $\\varepsilon$ bei der glatten Kurve (`Sprung = 0`): Zu jedem blauen $\\varepsilon$-Band passt ein grünes $\\delta$-Fenster. Schalte dann `Sprung = 1` ein — sofort stürzt die Kurve aus dem Band!',
        question:
          'Wie verbinden wir die **$\\varepsilon$-$\\delta$-Definition** mit der **Folgenstetigkeit** — und wann lässt sich eine Definitionslücke stetig schließen?',
        animation: {
          scene: 'mae-epsilon-delta-continuity',
          controls: [
            { id: 'eps', label: 'Zielband ε', min: 0.15, max: 0.8, step: 0.05, defaultValue: 0.45 },
            { id: 'jump', label: 'Sprung (0=nein, 1=ja)', min: 0, max: 1, step: 1, defaultValue: 0 },
          ],
        },
      },
      {
        id: 'mae06-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Zwei äquivalente Definitionen von Stetigkeit',
        explanation:
          'Eine Funktion $f$ ist an $x_0 \\in D$ **stetig**, wenn der Grenzwert mit dem Funktionswert übereinstimmt. In Mathe* arbeiten wir mit beiden äquivalenten Fassungen:',
        formulaLatex: '\\forall\\,\\varepsilon>0\\;\\exists\\,\\delta>0\\;\\forall\\,x\\in D:\\; |x-x_0|<\\delta \\implies |f(x)-f(x_0)|<\\varepsilon',
        sideCards: [
          {
            id: 'mae06-unif',
            tabLabel: 'Gleichmäßig',
            kind: 'deep-dive',
            title: 'Gleichmäßige Stetigkeit (für Riemann-Integrale!)',
            body: 'Bei **gleichmäßiger Stetigkeit** hängt $\\delta(\\varepsilon)$ **nicht** vom Ort $x_0$ ab! Beispiel: $f(x) = \\frac{1}{x}$ ist auf $(0,1]$ zwar überall stetig, aber NICHT gleichmäßig stetig. Auf kompakten Intervallen $[a,b]$ ist jede stetige Funktion automatisch gleichmäßig stetig (Satz von Heine).',
          },
        ],
      },
      {
        id: 'mae06-deriv',
        type: 'derivation',
        title: 'Klassiker aus dem HHG-Lehrplan: x·sin(1/x) vs. |x|/x',
        goalLatex: '\\lim_{x\\to 0} x\\cdot\\sin\\!\\left(\\dfrac{1}{x}\\right) = 0 \\quad \\text{vs.} \\quad \\lim_{x\\to 0} \\dfrac{|x|}{x} \\text{ existiert nicht}',
        intro: 'Wir prüfen mit Einschachtelungssatz und Folgenkriterium, welche Lücke sich stetig schließen lässt.',
        steps: [
          {
            id: 'mae06-s1',
            title: 'Einschachtelung für x · sin(1/x)',
            formulaLatex: '-|x| \\le x\\cdot\\sin\\!\\left(\\dfrac{1}{x}\\right) \\le |x| \\quad \\text{für alle } x \\neq 0',
            ruleTag: '|sin u| ≤ 1',
            whyDetail: 'Obwohl $\\sin(\\frac{1}{x})$ bei $x \\to 0$ unendlich schnell oszilliert, bleibt es immer zwischen $-1$ und $+1$. Der Faktor $x$ drückt die Amplitude auf $0$.',
            highlightAction: 'factor',
          },
          {
            id: 'mae06-s2',
            title: 'Stetige Fortsetzung bei x = 0',
            formulaLatex: '\\tilde{f}(0) := 0 \\implies |\\tilde{f}(x) - 0| \\le |x| < \\varepsilon \\text{ für } \\delta := \\varepsilon',
            ruleTag: 'ε-δ-Beweis',
            whyDetail: 'Mit $\\delta = \\varepsilon$ klappt der $\\varepsilon$-$\\delta$-Beweis in einer Zeile! Die Funktion $x\\sin(1/x)$ ist bei $0$ stetig fortsetzbar.',
            highlightAction: 'limit',
          },
          {
            id: 'mae06-s3',
            title: 'Gegenbeweis bei |x|/x über zwei Nullfolgen',
            formulaLatex: 'x_n = \\dfrac{1}{n} \\implies f(x_n) = +1, \\qquad y_n = -\\dfrac{1}{n} \\implies f(y_n) = -1',
            ruleTag: 'Folgenkriterium',
            whyDetail: 'Beide Folgen streben gegen $0$, aber ihre Bildfolgen gegen $+1 \\neq -1$. Nach der Folgendefinition gibt es keinen Grenzwert — keine stetige Fortsetzung möglich!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'mae06-res',
        type: 'resolution',
        title: 'Auflösung: Folgen für Gegenbeweise, ε-δ für Präzision',
        recapProblem: 'Wann nutzt man welches Kriterium?',
        solutionStepsLatex: [
          '\\text{Unstetigkeit zeigen} \\longrightarrow \\text{2 Folgen mit verschiedenen Bildgrenzwerten!}',
        ],
        finalAnswer: 'Folgenstetigkeit ist die schnellste Waffe gegen Stetigkeit; $\\varepsilon$-$\\delta$ liefert exakte Schranken.',
        takeaway: 'Verknüpfungen (Summe, Produkt, Quotient mit Nenner $\\neq 0$, Verkettung) stetiger Funktionen sind wieder stetig.',
        animation: {
          scene: 'mae-epsilon-delta-continuity',
          controls: [
            { id: 'eps', label: 'ε', min: 0.15, max: 0.8, step: 0.05, defaultValue: 0.35 },
            { id: 'jump', label: 'Sprung', min: 0, max: 1, step: 1, defaultValue: 1 },
          ],
        },
      },
      {
        id: 'mae06-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: ε-δ-Beweis für f(x) = 3x − 1',
        prompt: 'Baue den strengen $\\varepsilon$-$\\delta$-Stetigkeitsbeweis für $f(x) = 3x - 1$ an einer beliebigen Stelle $x_0 \\in \\mathbb{R}$ zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'f(x) = 3x - 1 \\text{ ist stetig in } x_0',
          steps: [
            { id: 's1', label: 'Start', content: 'Sei $\\varepsilon > 0$ beliebig vorgegeben.' },
            { id: 's2', label: 'Wahl δ', content: 'Wähle $\\delta := \\dfrac{\\varepsilon}{3} > 0$.' },
            { id: 's3', label: 'Rechnung', content: 'Für $|x - x_0| < \\delta$ gilt $|f(x)-f(x_0)| = |3x - 3x_0| = 3|x - x_0|$.' },
            { id: 's4', label: 'Abschluss', content: 'Also $|f(x)-f(x_0)| < 3\\cdot\\dfrac{\\varepsilon}{3} = \\varepsilon$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Wähle $\\delta := 3\\cdot\\varepsilon$, damit das $\\delta$-Fenster schön breit ist.',
              wrongReason: 'Mit $\\delta = 3\\varepsilon$ erhieltest du $3|x-x_0| < 9\\varepsilon$ — das ist zu groß! Du musst durch die Steigung $3$ teilen.',
            },
          ],
          correctOrder: ['s1', 's2', 's3', 's4'],
        },
        hint: 'Da $f$ Abstände um den Faktor $3$ streckt, muss $\\delta$ um den Faktor $3$ kleiner als $\\varepsilon$ sein.',
        solutionExplanation: 'Perfekt! Da $\\delta = \\frac{\\varepsilon}{3}$ gar nicht von $x_0$ abhängt, hast du sogar *gleichmäßige Stetigkeit* bewiesen!',
      },
      {
        id: 'mae06-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Definitionslücke stetig schließen',
        prompt: 'Welcher Funktionswert $\\tilde{f}(-1)$ macht $f(x) = \\dfrac{x^2 - 1}{x + 1}$ an der Lücke $x_0 = -1$ stetig?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'm2', latex: '\\dfrac{(x-1)(x+1)}{x+1} = x - 1 \\xrightarrow{x\\to -1} -2' },
            { id: 'zero', latex: '\\tilde{f}(-1) = 0' },
            { id: 'none', text: 'Nicht stetig fortsetzbar (Polstelle).' },
          ],
          correctOptionId: 'm2',
        },
        hint: 'Faktorisiere den Zähler mit der 3. binomischen Formel und kürze $(x+1)$ für $x \\neq -1$!',
        solutionExplanation: 'Genau! Das ist eine hebbare Definitionslücke direkt aus dem HHG-Lehrplan.',
      },
      {
        id: 'mae06-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'Gleichmäßige Stetigkeit prüfen',
        prompt: 'Warum ist $f(x) = \\dfrac{1}{x}$ auf dem offenen Intervall $(0, 1]$ stetig, aber NICHT gleichmäßig stetig?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'steep', text: 'Nahe $x = 0$ wird der Graph beliebig steil — es gibt kein **einheitliches** $\\delta(\\varepsilon)$ für alle $x_0 \\in (0,1]$!' },
            { id: 'jump', text: 'Weil $\\frac{1}{x}$ bei $x = 0{,}5$ einen Sprung hat.' },
            { id: 'isunif', text: 'Sie ist doch gleichmäßig stetig.' },
          ],
          correctOptionId: 'steep',
        },
        hint: 'Betrachte $x_n = \\frac{1}{n}$ und $y_n = \\frac{1}{n+1}$: Ihr Abstand geht gegen $0$, aber $|f(x_n) - f(y_n)| = 1$ bleibt groß!',
        solutionExplanation: 'Brillant! Auf $[a, 1]$ (mit $a > 0$ abgeschlossen) ist $\\frac{1}{x}$ dagegen gleichmäßig stetig (Satz von Heine).',
      },
      {
        id: 'mae06-sum',
        type: 'summary',
        title: 'Merksatz: Stetigkeit',
        keyTakeaways: [
          '$\\varepsilon$-$\\delta$-Stetigkeit und Folgenstetigkeit sind in $\\mathbb{R}$ äquivalent.',
          'Um Unstetigkeit zu zeigen, suche zwei Folgen $x_n, y_n \\to x_0$ mit $\\lim f(x_n) \\neq \\lim f(y_n)$.',
          'Gleichmäßige Stetigkeit auf $[a,b]$ (Satz von Heine) ist der Schlüssel zur Riemann-Integrierbarkeit.',
        ],
        keyFormulasLatex: [
          { label: 'Folgenstetigkeit', latex: '\\forall\\,(x_n)\\text{ mit } x_n\\to x_0:\\; f(x_n)\\to f(x_0)' },
        ],
        pitfallWarning: '$x\\sin(\\frac{1}{x})$ ist bei $0$ stetig fortsetzbar, aber dort NICHT differenzierbar! Erst $x^2\\sin(\\frac{1}{x})$ ist bei $0$ differenzierbar.',
      },
    ],
  },

  // =========================================================================
  // 7. NULLSTELLEN-, ZWISCHENWERT- & EXTREMWERTSATZ
  // =========================================================================
  {
    id: 'mae-07-ivt-evt',
    courseId: 'mae',
    moduleId: 'mae-m2-continuity',
    order: 7,
    title: 'Nullstellen-, Zwischenwert- & Extremwertsatz',
    subtitle: 'Warum jedes Polynom ungeraden Grades eine reelle Nullstelle hat — und warum [a, b] abgeschlossen sein muss',
    estimatedMinutes: 5,
    concepts: ['Nullstellen- & Zwischenwertsatz (IVT)', 'Satz vom Maximum und Minimum (Weierstraß)'],
    keywords: ['Nullstellensatz', 'Zwischenwertsatz', 'Extremwertsatz', 'Weierstraß', 'Kompaktheit'],
    matheSternBlocks: ['maE'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae07-prob',
        type: 'problem',
        badge: 'maE · Die großen Sätze',
        title: 'Nullstellen garantieren ohne Lösungsformel!',
        story:
          'Für $f(x) = x^3 - x - 1$ ist $f(1) = -1 < 0$ und $f(2) = +5 > 0$. Erhöhe den Halbierungs-Slider $k$: Die stetige Kurve kann die $x$-Achse nicht überspringen — wir kreisen die Nullstelle exakt ein!',
        question:
          'Wie beweisen wir mit dem Nullstellensatz, dass **jedes** Polynom ungeraden Grades mindestens eine reelle Nullstelle besitzt?',
        animation: {
          scene: 'mae-ivt-evt-compact',
          controls: [
            { id: 'k', label: 'Halbierungen k', min: 0, max: 6, step: 1, defaultValue: 2 },
          ],
        },
      },
      {
        id: 'mae07-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Zwischenwertsatz & Extremwertsatz',
        explanation:
          'Sei $f: [a,b] \\to \\mathbb{R}$ **stetig** auf dem **abgeschlossenen und beschränkten** Intervall $[a,b]$. Dann gelten zwei mächtige Existenzsätze:',
        formulaLatex: 'f(a)\\cdot f(b) < 0 \\implies \\exists\\,c\\in(a,b):\\; f(c)=0 \\quad\\land\\quad \\exists\\,x_{\\min}, x_{\\max}\\in[a,b]',
      },
      {
        id: 'mae07-deriv',
        type: 'derivation',
        title: 'Beweis: Jedes Polynom ungeraden Grades hat eine reelle Nullstelle',
        goalLatex: 'p(x) = a_n x^n + \\dots + a_0 \\; (n \\text{ ungerade},\\; a_n > 0) \\implies \\exists\\, c \\in \\mathbb{R}:\\; p(c) = 0',
        intro: 'Das ist eine klassische HHG-Mathe*-Aufgabe direkt aus dem Lehrplan!',
        steps: [
          {
            id: 'mae07-s1',
            title: 'Leitterm ausklammern',
            formulaLatex: 'p(x) = x^n \\cdot \\left(a_n + \\dfrac{a_{n-1}}{x} + \\dots + \\dfrac{a_0}{x^n}\\right)',
            ruleTag: 'Ausklammern',
            whyDetail: 'Für $|x| \\to \\infty$ gehen alle Brüche $\\dfrac{a_k}{x^{n-k}} \\to 0$, sodass die Klammer gegen $a_n > 0$ strebt.',
            highlightAction: 'factor',
          },
          {
            id: 'mae07-s2',
            title: 'Vorzeichenwechsel für große |x|',
            formulaLatex: '\\lim_{x\\to+\\infty} p(x) = +\\infty, \\qquad \\lim_{x\\to-\\infty} p(x) = -\\infty',
            ruleTag: 'n ungerade',
            whyDetail: 'Weil $n$ **ungerade** ist, wechselt $x^n$ für $x < 0$ das Vorzeichen! Daher gibt es ein $a < 0$ mit $p(a) < 0$ und ein $b > 0$ mit $p(b) > 0$.',
            highlightAction: 'limit',
          },
          {
            id: 'mae07-s3',
            title: 'Nullstellensatz auf [a, b] anwenden',
            formulaLatex: 'p \\text{ stetig auf } [a,b] \\;\\land\\; p(a) < 0 < p(b) \\implies \\exists\\,c\\in(a,b):\\; p(c) = 0',
            ruleTag: 'IVT',
            whyDetail: 'Da jedes Polynom überall stetig ist, liefert der Nullstellensatz sofort mindestens eine reelle Nullstelle $c$.',
            highlightAction: 'neutral',
          },
        ],
      },
      {
        id: 'mae07-res',
        type: 'resolution',
        title: 'Auflösung: Stetigkeit + Vorzeichenwechsel = Existenz',
        recapProblem: 'Warum scheitert der Satz bei geradem Grad wie $p(x) = x^2 + 1$?',
        solutionStepsLatex: [
          '\\lim_{x\\to\\pm\\infty} (x^2+1) = +\\infty \\quad \\text{(kein Vorzeichenwechsel!)}',
        ],
        finalAnswer: 'Ungerader Grad erzwingt $\\pm\\infty$-Ränder mit verschiedenen Vorzeichen $\\implies$ Nullstelle garantiert.',
        takeaway: 'Auch der Beweis des Extremwertsatzes nutzt direkt Bolzano-Weierstraß auf $[a,b]$!',
        animation: {
          scene: 'mae-ivt-evt-compact',
          controls: [
            { id: 'k', label: 'Halbierungen k', min: 0, max: 6, step: 1, defaultValue: 5 },
          ],
        },
      },
      {
        id: 'mae07-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall-Check: Warum muss [a, b] abgeschlossen sein?',
        prompt: 'Für welche stetige Funktion auf dem **offenen** Intervall $(0, 1)$ bricht der Satz vom Maximum und Minimum?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'inv', latex: 'f(x) = \\dfrac{1}{x} \\text{ auf } (0,1) \\text{ (unbeschränkt, kein Maximum!)}' },
            { id: 'const', latex: 'f(x) = 5 \\text{ auf } (0,1)' },
            { id: 'quad', latex: 'f(x) = (x - 0{,}5)^2 \\text{ auf } [0,1]' },
          ],
          correctOptionId: 'inv',
        },
        hint: 'Was passiert bei $f(x) = \\frac{1}{x}$ oder $f(x) = x$, wenn die Randpunkte $0$ und $1$ fehlen?',
        solutionExplanation: 'Richtig! Auf $(0,1)$ hat $f(x) = \\frac{1}{x}$ kein Maximum (nicht einmal beschränkt), und selbst das beschränkte $f(x)=x$ erreicht sein Supremum $1$ auf $(0,1)$ nicht!',
      },
      {
        id: 'mae07-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Fixpunkt-Beweis mit dem Nullstellensatz!',
        prompt: 'Sei $f: [0, 1] \\to [0, 1]$ stetig. Welche Hilfsfunktion $g(x)$ beweist sofort per Nullstellensatz, dass es einen Fixpunkt $f(c) = c$ gibt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'diff', latex: 'g(x) := f(x) - x \\quad (\\text{es gilt } g(0) \\ge 0 \\text{ und } g(1) \\le 0!)' },
            { id: 'sum', latex: 'g(x) := f(x) + x' },
            { id: 'prod', latex: 'g(x) := f(x)\\cdot x' },
          ],
          correctOptionId: 'diff',
        },
        hint: 'Wir suchen $f(c) = c \\iff f(c) - c = 0$. Prüfe die Vorzeichen an $x=0$ und $x=1$!',
        solutionExplanation: 'Ein absoluter Mathe*-Klassiker! Da $f(0) \\ge 0$ und $f(1) \\le 1$, wechselt $g(x) = f(x) - x$ das Vorzeichen $\\implies \\exists c: f(c) = c$!',
      },
      {
        id: 'mae07-ex3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Nullstelle eines Polynoms ungeraden Grades',
        prompt: 'Ordne die 3 Schritte des Beweises, dass $p(x) = x^3 - 5x + 1$ mindestens eine reelle Nullstelle besitzt!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\exists\\,c \\in \\mathbb{R}:\\; c^3 - 5c + 1 = 0',
          steps: [
            { id: 'cont', label: 'Stetig', content: 'Als Polynom ist $p(x)$ auf ganz $\\mathbb{R}$ stetig.' },
            { id: 'signs', label: 'Vorzeichen', content: 'Es gilt $p(0) = +1 > 0$ und $p(1) = 1 - 5 + 1 = -3 < 0$.' },
            { id: 'ivt', label: 'IVT', content: 'Nach dem Nullstellensatz existiert mindestens ein $c \\in (0, 1)$ mit $p(c) = 0$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Da $p(0) = 1$ und $p(1) = -3$, liegt die Nullstelle exakt in der Mitte $c = 0{,}5$.',
              wrongReason: 'Der Nullstellensatz garantiert nur die **Existenz** in $(0,1)$, nicht dass sie in der Mitte liegt ($p(0{,}5) = -1{,}375 \\neq 0$)!',
            },
          ],
          correctOrder: ['cont', 'signs', 'ivt'],
        },
        hint: 'Stetigkeit feststellen $\\to$ Vorzeichenwechsel nachweisen $\\to$ Nullstellensatz anwenden.',
        solutionExplanation: 'Perfekt! Kurz, sauber und klausurfest.',
      },
      {
        id: 'mae07-sum',
        type: 'summary',
        title: 'Merksatz: Große Sätze über stetige Funktionen',
        keyTakeaways: [
          'Nullstellensatz: $f$ stetig auf $[a,b]$ und $f(a)f(b) < 0 \\implies \\exists c \\in (a,b)$ mit $f(c)=0$.',
          'Zwischenwertsatz: Jeder Wert zwischen $f(a)$ und $f(b)$ wird mindestens einmal angenommen.',
          'Extremwertsatz: Jede auf dem kompakten Intervall $[a,b]$ stetige Funktion nimmt ihr globales Maximum und Minimum an.',
        ],
        keyFormulasLatex: [
          { label: 'Zwischenwertsatz', latex: 'f([a,b]) = [\\min f, \\max f]' },
        ],
        pitfallWarning: 'Ohne Stetigkeit (z. B. Sprungfunktion) oder ohne abgeschlossenes Intervall $[a,b]$ (z. B. $(0,1)$) gelten die Sätze NICHT!',
      },
    ],
  },

  // =========================================================================
  // 8. ABSTRAKTE VEKTORRÄUME & UNTERRAUMKRITERIUM
  // =========================================================================
  {
    id: 'mae-08-abstract-vectorspaces',
    courseId: 'mae',
    moduleId: 'mae-m3-vectorspaces-lgs',
    order: 8,
    title: 'Vektorraum-Axiome & Unterraumkriterium',
    subtitle: 'Warum auch Polynome und Funktionen „Vektoren“ sind — und der 3-Punkte-Schnelltest für Unterräume',
    estimatedMinutes: 5,
    concepts: ['Abstrakter Vektorraum (Axiome)', 'Unterraumkriterium (3-Punkte-Test)'],
    keywords: ['Vektorraum', 'Unterraum', 'Unterraumkriterium', 'Funktionenraum', 'Axiome'],
    matheSternBlocks: ['maE', 'MA-3+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae08-prob',
        type: 'problem',
        badge: 'maE · Abstraktion pur',
        title: 'Wann ist eine Gerade im ℝ² ein Unterraum — und wann nicht?',
        story:
          'Schiebe den Achsenabschnitt $b$ von $0$ weg: Sobald die Gerade nicht mehr durch den Ursprung läuft, fliegt die Summe $\\vec{u} + \\vec{v}$ zweier Punkte auf der Geraden **aus der Geraden heraus**!',
        question:
          'Welche genauen 3 Bedingungen muss eine Teilmenge $U \\subseteq V$ erfüllen, um ein **Untervektorraum** zu sein?',
        animation: {
          scene: 'mae-subspace-check',
          controls: [
            { id: 'b', label: 'Verschiebung b', min: -1.0, max: 1.5, step: 0.1, defaultValue: 0 },
          ],
        },
      },
      {
        id: 'mae08-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Was ist ein Vektorraum wirklich?',
        explanation:
          'In Mathe* ist ein **Vektor** kein bloßer Pfeil mehr, sondern ein Element einer Menge $V$ mit einer **Addition** ($+$) und **Skalarmultiplikation** ($\\cdot$), die 8 Rechenregeln erfüllen (z. B. Assoziativität, Nullvektor, Inverses, Distributivität). Auch alle Polynome $\\mathbb{R}[x]$ oder stetige Funktionen $C([a,b])$ bilden Vektorräume!',
        formulaLatex: 'U \\le V \\iff (1)\\; \\vec{0} \\in U, \\quad (2)\\; \\vec{u},\\vec{v}\\in U \\Rightarrow \\vec{u}+\\vec{v}\\in U, \\quad (3)\\; \\lambda\\in\\mathbb{R},\\vec{u}\\in U \\Rightarrow \\lambda\\vec{u}\\in U',
      },
      {
        id: 'mae08-deriv',
        type: 'derivation',
        title: 'Anwendung: Lösungsmenge eines homogenen LGS ist ein Unterraum',
        goalLatex: 'U = \\{(x,y,z)^T \\in \\mathbb{R}^3 \\mid 2x - y + 3z = 0\\} \\le \\mathbb{R}^3',
        intro: 'Wir prüfen das 3-Punkte-Unterraumkriterium lückenlos — ohne alle 8 Vektorraum-Axiome neu zu beweisen!',
        steps: [
          {
            id: 'mae08-s1',
            title: '1. Nicht-leer / Nullvektor prüfen',
            formulaLatex: '2\\cdot 0 - 0 + 3\\cdot 0 = 0 \\implies \\vec{0} \\in U \\quad \\checkmark',
            ruleTag: '0 ∈ U',
            whyDetail: 'Wenn $\\vec{0} \\notin U$ ist (z. B. bei $2x - y + 3z = 5$), bist du sofort fertig: Kein Unterraum!',
            highlightAction: 'neutral',
          },
          {
            id: 'mae08-s2',
            title: '2. Abgeschlossenheit bzgl. Addition',
            formulaLatex: '2(x_1+x_2) - (y_1+y_2) + 3(z_1+z_2) = (2x_1-y_1+3z_1) + (2x_2-y_2+3z_2) = 0 + 0 = 0',
            ruleTag: 'u + v ∈ U',
            whyDetail: 'Sind $\\vec{u}, \\vec{v} \\in U$, so erfüllt auch ihre Summe die homogene Gleichung.',
            highlightAction: 'expand',
          },
          {
            id: 'mae08-s3',
            title: '3. Abgeschlossenheit bzgl. Skalarmultiplikation',
            formulaLatex: '2(\\lambda x) - (\\lambda y) + 3(\\lambda z) = \\lambda\\cdot(2x - y + 3z) = \\lambda\\cdot 0 = 0',
            ruleTag: 'λu ∈ U',
            whyDetail: 'Ausklammern von $\\lambda$ zeigt: Jedes Vielfache liegt wieder in $U$. Damit ist $U$ ein Unterraum von $\\mathbb{R}^3$!',
            highlightAction: 'factor',
          },
        ],
      },
      {
        id: 'mae08-res',
        type: 'resolution',
        title: 'Auflösung: Ohne Ursprung kein Unterraum',
        recapProblem: 'Warum scheitert $y = 0{,}5x + b$ für $b \\neq 0$?',
        solutionStepsLatex: [
          'b \\neq 0 \\implies \\vec{0} = (0,0)^T \\notin U \\implies \\text{kein Unterraum!}',
        ],
        finalAnswer: 'Unterräume von $\\mathbb{R}^2$ sind nur $\\{\\vec{0}\\}$, Ursprungsgeraden und ganz $\\mathbb{R}^2$.',
        takeaway: 'Ein kompaktes 1-Zeilen-Kriterium fasst (2) und (3) zusammen: $\\vec{0}\\in U$ und $\\lambda\\vec{u} + \\mu\\vec{v} \\in U$.',
        animation: {
          scene: 'mae-subspace-check',
          controls: [
            { id: 'b', label: 'Verschiebung b', min: -1.0, max: 1.5, step: 0.1, defaultValue: 0.8 },
          ],
        },
      },
      {
        id: 'mae08-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Funktionenraum-Check: Welches ist ein Unterraum?',
        prompt: 'Sei $V$ der Vektorraum aller reellen Funktionen $f: \\mathbb{R} \\to \\mathbb{R}$. Welche Teilmenge $U \\subseteq V$ ist ein **Untervektorraum**?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'f0', text: '$U_1 = \\{f \\in V \\mid f(2) = 0\\}$ (alle Funktionen mit Nullstelle bei $2$)' },
            { id: 'f1', text: '$U_2 = \\{f \\in V \\mid f(2) = 1\\}$' },
            { id: 'pos', text: '$U_3 = \\{f \\in V \\mid f(x) \\ge 0 \\text{ für alle } x\\}$' },
          ],
          correctOptionId: 'f0',
        },
        hint: 'Prüfe $\\vec{0} \\in U$ (die Nullfunktion $f(x)\\equiv 0$) und Skalarmultiplikation mit $\\lambda = -1$!',
        solutionExplanation: 'Genau! In $U_2$ fehlt die Nullfunktion; in $U_3$ fliegt $(-1)\\cdot f$ heraus. Nur $U_1$ erfüllt alle 3 Unterraum-Bedingungen!',
      },
      {
        id: 'mae08-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Unterraum-Schnelltest im ℝ³',
        prompt: 'Warum ist $U = \\{(x,y,z)^T \\in \\mathbb{R}^3 \\mid x^2 + y^2 = z^2\\}$ (ein Doppelkegel durch den Ursprung!) KEIN Unterraum des $\\mathbb{R}^3$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'add', text: '$(1,0,1)^T \\in U$ und $(0,1,1)^T \\in U$, aber ihre Summe $(1,1,2)^T$ erfüllt $1^2+1^2 = 2 \\neq 4 = 2^2$!' },
            { id: 'zero', text: 'Weil der Nullvektor nicht in $U$ liegt.' },
            { id: 'scal', text: 'Weil Skalieren mit $\\lambda$ aus $U$ herausführt.' },
          ],
          correctOptionId: 'add',
        },
        hint: 'Sowohl $\\vec{0} \\in U$ als auch $\\lambda\\vec{u} \\in U$ stimmen beim Kegel! Teste die **Addition** zweier Punkte!',
        solutionExplanation: 'Starkes Gegenbeispiel! Der Kegel besteht die ersten zwei Tests ($\\vec{0}$ und Skalierung), scheitert aber an der Abgeschlossenheit bzgl. Addition!',
      },
      {
        id: 'mae08-ex3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Schnitt zweier Unterräume',
        prompt: 'Beweise, dass der **Schnitt** $U_1 \\cap U_2$ zweier Unterräume $U_1, U_2 \\le V$ stets wieder ein Unterraum ist!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'U_1, U_2 \\le V \\implies U_1 \\cap U_2 \\le V',
          steps: [
            { id: 'z', label: 'Nullvektor', content: 'Da $\\vec{0} \\in U_1$ und $\\vec{0} \\in U_2$, gilt sofort $\\vec{0} \\in U_1 \\cap U_2$.' },
            { id: 'lc', label: 'Linearkomb.', content: 'Seien $\\vec{u}, \\vec{v} \\in U_1 \\cap U_2$ und $\\lambda, \\mu \\in \\mathbb{R}$. Dann liegen $\\vec{u}, \\vec{v}$ sowohl in $U_1$ als auch in $U_2$.' },
            { id: 'end', label: 'Abschluss', content: 'Da $U_1$ und $U_2$ Unterräume sind, liegt $\\lambda\\vec{u}+\\mu\\vec{v}$ in $U_1$ UND in $U_2$, also in $U_1 \\cap U_2$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Analog ist auch die Vereinigung $U_1 \\cup U_2$ immer ein Unterraum.',
              wrongReason: 'Falsch! Die Vereinigung von $x$-Achse und $y$-Achse ist nicht abgeschlossen unter Addition!',
            },
          ],
          correctOrder: ['z', 'lc', 'end'],
        },
        hint: 'Nutze das 1-Zeilen-Unterraumkriterium ($\\vec{0}$ und $\\lambda\\vec{u}+\\mu\\vec{v}$) getrennt in $U_1$ und $U_2$.',
        solutionExplanation: 'Makellos! Der Schnitt beliebig vieler Unterräume ist immer wieder ein Unterraum.',
      },
      {
        id: 'mae08-sum',
        type: 'summary',
        title: 'Merksatz: Vektorräume & Unterräume',
        keyTakeaways: [
          'Vektoren sind allgemeine Objekte (Tupel, Matrizen, Polynome, Funktionen), die sich addieren und skalieren lassen.',
          'Unterraumkriterium: (1) $\\vec{0} \\in U$, (2) $\\vec{u}+\\vec{v} \\in U$, (3) $\\lambda\\vec{u} \\in U$.',
          'Die Lösungsmenge jedes homogenen LGS $A\\vec{x} = \\vec{0}$ ist stets ein Unterraum.',
        ],
        keyFormulasLatex: [
          { label: 'Kurztest', latex: 'U \\neq \\emptyset \\;\\land\\; \\forall\\,\\lambda,\\mu\\in\\mathbb{R},\\,\\vec{u},\\vec{v}\\in U:\\; \\lambda\\vec{u}+\\mu\\vec{v}\\in U' },
        ],
        pitfallWarning: 'Die Vereinigung zweier Unterräume $U_1 \\cup U_2$ (z. B. $x$-Achse und $y$-Achse) ist im Allgemeinen KEIN Unterraum — denn $(1,0)+(0,1)=(1,1)$ liegt auf keiner Achse!',
      },
    ],
  },

  // =========================================================================
  // 9. LINEARE UNABHÄNGIGKEIT, BASIS & DIMENSION
  // =========================================================================
  {
    id: 'mae-09-basis-dimension',
    courseId: 'mae',
    moduleId: 'mae-m3-vectorspaces-lgs',
    order: 9,
    title: 'Lineare Unabhängigkeit, Basis & Dimension',
    subtitle: 'Minimale Erzeugendensysteme, eindeutige Koordinaten und der Steinitzsche Austauschsatz',
    estimatedMinutes: 5,
    concepts: ['Lineare Unabhängigkeit & Basis', 'Eindeutigkeit der Koordinaten & Dimension'],
    keywords: ['Basis', 'Dimension', 'lineare Unabhängigkeit', 'Erzeugendensystem', 'Austauschsatz'],
    matheSternBlocks: ['maE', 'MA-3+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae09-prob',
        type: 'problem',
        badge: 'maE · Koordinaten-Fundament',
        title: 'Wann bricht ein Koordinatensystem zusammen?',
        story:
          'Drehe den orangen Vektor $\\vec{b}_2$ per Slider auf $0^\\circ$ oder $180^\\circ$: Sobald $\\vec{b}_2$ auf derselben Geraden wie $\\vec{b}_1$ liegt, verschwindet das 2D-Gitter — die beiden Vektoren sind **linear abhängig**!',
        question:
          'Warum ist eine **Basis** (linear unabhängig + Erzeugendensystem) genau das, was jedem Vektor **eindeutige** Koordinaten verleiht?',
        animation: {
          scene: 'mae-basis-span-2d',
          controls: [
            { id: 'deg', label: 'Winkel b₂', min: 0, max: 180, step: 5, defaultValue: 60, unit: '°' },
          ],
        },
      },
      {
        id: 'mae09-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Lineare Unabhängigkeit, Basis & Dimension',
        explanation:
          'Vektoren $\\vec{b}_1, \\dots, \\vec{b}_n$ heißen **linear unabhängig**, wenn sich der Nullvektor nur trivial kombinieren lässt. Eine **Basis** ist ein linear unabhängiges Erzeugendensystem — alle Basen eines Raums $V$ haben nach dem **Austauschsatz** dieselbe Länge $\\dim(V)$.',
        formulaLatex: '\\lambda_1\\vec{b}_1 + \\dots + \\lambda_n\\vec{b}_n = \\vec{0} \\implies \\lambda_1 = \\dots = \\lambda_n = 0',
      },
      {
        id: 'mae09-deriv',
        type: 'derivation',
        title: 'Beweis: Eindeutigkeit der Koordinaten bzgl. einer Basis',
        goalLatex: '\\sum_{i=1}^n \\alpha_i \\vec{b}_i = \\sum_{i=1}^n \\beta_i \\vec{b}_i \\implies \\alpha_i = \\beta_i \\;\\forall i',
        intro: 'Einer der Pflichtbeweise im HHG-Erweiterungskurs — kurz, kristallklar und 100 % streng:',
        steps: [
          {
            id: 'mae09-s1',
            title: 'Zwei Darstellungen desselben Vektors v annehmen',
            formulaLatex: '\\vec{v} = \\sum_{i=1}^n \\alpha_i \\vec{b}_i = \\sum_{i=1}^n \\beta_i \\vec{b}_i',
            ruleTag: 'Ansatz',
            whyDetail: 'Da $B$ ein Erzeugendensystem ist, existiert mindestens eine Darstellung. Wir prüfen, ob es eine zweite geben kann.',
            highlightAction: 'neutral',
          },
          {
            id: 'mae09-s2',
            title: 'Differenz bilden (alles auf eine Seite)',
            formulaLatex: '\\vec{0} = \\vec{v} - \\vec{v} = \\sum_{i=1}^n (\\alpha_i - \\beta_i)\\vec{b}_i',
            ruleTag: 'Distributivität',
            whyDetail: 'Durch Subtraktion entsteht eine Linearkombination des Nullvektors mit den Koeffizienten $(\\alpha_i - \\beta_i)$.',
            highlightAction: 'factor',
          },
          {
            id: 'mae09-s3',
            title: 'Lineare Unabhängigkeit anwenden',
            formulaLatex: '\\forall\\, i:\\; \\alpha_i - \\beta_i = 0 \\iff \\alpha_i = \\beta_i',
            ruleTag: 'Lin. Unabh.',
            whyDetail: 'Weil die Basisvektoren linear unabhängig sind, muss jeder Koeffizient $0$ sein — die Koordinaten sind eindeutig!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'mae09-res',
        type: 'resolution',
        title: 'Auflösung: Genau genug — nicht zu wenig, nicht zu viel',
        recapProblem: 'Was charakterisiert eine Basis?',
        solutionStepsLatex: [
          '\\text{Basis} \\iff \\text{minimales Erzeugendensystem} \\iff \\text{maximale lin. unabh. Menge}',
        ],
        finalAnswer: 'Jeder Vektor hat bezüglich einer Basis genau ein Koordinaten-Tupel.',
        takeaway: 'Nach dem **Basisergänzungssatz** lässt sich jede linear unabhängige Menge zu einer Basis ergänzen!',
        animation: {
          scene: 'mae-basis-span-2d',
          controls: [
            { id: 'deg', label: 'Winkel b₂', min: 0, max: 180, step: 5, defaultValue: 90, unit: '°' },
          ],
        },
      },
      {
        id: 'mae09-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Eindeutige Basisdarstellung',
        prompt: 'Ordne die 3 Schritte des Eindeutigkeitsbeweises der Koordinaten (und meide den Fehlschluss)!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\sum \\alpha_i \\vec{b}_i = \\sum \\beta_i \\vec{b}_i \\implies \\alpha_i = \\beta_i',
          steps: [
            { id: 'diff', label: 'Subtrahieren', content: 'Bilde die Differenz: $\\sum_{i=1}^n (\\alpha_i - \\beta_i)\\vec{b}_i = \\vec{0}$.' },
            { id: 'indep', label: 'Lin. Unabh.', content: 'Da $\\vec{b}_1,\\dots,\\vec{b}_n$ linear unabhängig sind, folgt $\\alpha_i - \\beta_i = 0$ für alle $i$.' },
            { id: 'eq', label: 'Fazit', content: 'Damit gilt $\\alpha_i = \\beta_i$ für alle $i$ — die Koordinaten sind eindeutig!' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Teile die Gleichung durch die Vektoren $\\vec{b}_i$, dann bleibt $\\alpha_i = \\beta_i$.',
              wrongReason: 'Durch Vektoren kann man in einem Vektorraum nicht teilen!',
            },
          ],
          correctOrder: ['diff', 'indep', 'eq'],
        },
        hint: 'Erst auf $= \\vec{0}$ umstellen, dann die Definition der linearen Unabhängigkeit nutzen.',
        solutionExplanation: 'Perfekt! Genau so nutzt man lineare Unabhängigkeit in fast jedem LinAlg-Beweis.',
      },
      {
        id: 'mae09-ex2',
        type: 'exercise',
        category: 'calculation',
        title: 'Klausur-Rechencheck: Lineare Unabhängigkeit im ℝ³',
        prompt: 'Für welchen Wert von $t \\in \\mathbb{R}$ sind $\\vec{v}_1 = (1,0,1)^T$, $\\vec{v}_2 = (0,1,1)^T$ und $\\vec{v}_3 = (1,1,t)^T$ **linear abhängig**?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 't2', latex: 't = 2 \\quad (\\text{denn } \\vec{v}_1 + \\vec{v}_2 = (1,1,2)^T = \\vec{v}_3!)' },
            { id: 't0', latex: 't = 0' },
            { id: 't1', latex: 't = 1' },
          ],
          correctOptionId: 't2',
        },
        hint: 'Bilde $\\vec{v}_1 + \\vec{v}_2$ — wann stimmt das exakt mit $\\vec{v}_3$ überein?',
        solutionExplanation: 'Bingo! Für $t = 2$ ist $\\vec{v}_3 = \\vec{v}_1 + \\vec{v}_2$; für jedes $t \\neq 2$ bilden die 3 Vektoren eine Basis des $\\mathbb{R}^3$!',
      },
      {
        id: 'mae09-ex3',
        type: 'exercise',
        category: 'visual',
        title: 'Dimension im Funktionenraum',
        prompt: 'Welche Dimension hat der Vektorraum $\\mathcal{P}_3 = \\{a_0 + a_1 x + a_2 x^2 + a_3 x^3\\}$ aller Polynome bis Grad $3$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'd4', latex: '\\dim(\\mathcal{P}_3) = 4 \\text{ mit Standardbasis } (1,\\, x,\\, x^2,\\, x^3)' },
            { id: 'd3', latex: '\\dim(\\mathcal{P}_3) = 3' },
            { id: 'inf', latex: '\\dim(\\mathcal{P}_3) = \\infty' },
          ],
          correctOptionId: 'd4',
        },
        hint: 'Zähle alle Basis-Monome von $x^0 = 1$ bis $x^3$!',
        solutionExplanation: 'Genau! Vergiss den konstanten Term $x^0 = 1$ nie: $\\dim(\\mathcal{P}_d) = d + 1$.',
      },
      {
        id: 'mae09-sum',
        type: 'summary',
        title: 'Merksatz: Basis & Dimension',
        keyTakeaways: [
          'Basis = linear unabhängig + Erzeugendensystem $\\iff$ eindeutige Koordinaten für jeden Vektor.',
          'Austauschsatz: Jede Basis eines endlich-dimensionalen Raums hat gleich viele Vektoren ($\\dim V$).',
          'Enthält eine Menge den Nullvektor $\\vec{0}$, ist sie sofort linear abhängig!',
        ],
        keyFormulasLatex: [
          { label: 'Dimension', latex: '\\dim(\\mathbb{R}^n) = n, \\qquad \\dim(\\mathcal{P}_d) = d + 1' },
        ],
        pitfallWarning: 'Im Polynomraum $\\mathcal{P}_2 = \\{a_0 + a_1 x + a_2 x^2\\}$ ist die Dimension $3$ (nicht $2$!), weil die Basis $\\{1, x, x^2\\}$ drei Elemente hat!',
      },
    ],
  },

  // =========================================================================
  // 10. GAUSS-VERFAHREN & LÖSUNGSRAUM-STRUKTUR
  // =========================================================================
  {
    id: 'mae-10-gauss-lgs',
    courseId: 'mae',
    moduleId: 'mae-m3-vectorspaces-lgs',
    order: 10,
    title: 'Gauß-Verfahren & Lösungsraum-Struktur',
    subtitle: 'Zeilenstufenform, Rang, freie Parameter und warum L(A, b) = x_p + ker(A) ein verschobener Unterraum ist',
    estimatedMinutes: 5,
    concepts: ['Lösungsstruktur x_p + ker(A)', 'Rang & Satz über freie Parameter'],
    keywords: ['Gauß-Verfahren', 'LGS', 'Rang', 'Kern', 'inhomogen', 'homogen'],
    matheSternBlocks: ['maE', 'MA-3+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'mae10-prob',
        type: 'problem',
        badge: 'maE · Struktur statt Blind-Rechnen',
        title: 'Was macht die rechte Seite b mit der Lösungsmenge?',
        story:
          'Bewege den Slider $b$: Die blaue gestrichelte Gerade ist der homogene Lösungsraum $\\ker(A)$ durch den Ursprung. Die orange Lösungsmenge von $A\\vec{x} = \\vec{b}$ ist exakt dieselbe Gerade — nur um eine partikuläre Lösung $\\vec{x}_p$ **parallel verschoben**!',
        question:
          'Warum gilt für **jedes** lösbare lineare Gleichungssystem $A\\vec{x} = \\vec{b}$ die Zerlegung $\\mathcal{L}(A,\\vec{b}) = \\vec{x}_p + \\ker(A)$?',
        animation: {
          scene: 'mae-gauss-solution-space',
          controls: [
            { id: 'b', label: 'Rechte Seite b', min: -1.5, max: 2.2, step: 0.1, defaultValue: 1.5 },
          ],
        },
      },
      {
        id: 'mae10-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Lösbarkeitskriterium & freie Parameter',
        explanation:
          'Nach dem Gauß-Verfahren in Zeilenstufenform liest man sofort den **Rang** $r = \\operatorname{rg}(A)$ (Anzahl der Nicht-Nullzeilen) ab. Ein LGS $A\\vec{x} = \\vec{b}$ mit $n$ Unbekannten ist genau dann lösbar, wenn $\\operatorname{rg}(A) = \\operatorname{rg}(A \\mid \\vec{b})$. Dann gilt:',
        formulaLatex: '\\dim\\ker(A) = n - \\operatorname{rg}(A) = \\text{Anzahl der frei wählbaren Parameter}',
      },
      {
        id: 'mae10-deriv',
        type: 'derivation',
        title: 'Beweis des Struktursatzes L(A, b) = x_p + ker(A)',
        goalLatex: 'A\\vec{x} = \\vec{b} \\iff \\vec{x} - \\vec{x}_p \\in \\ker(A)',
        intro: 'Sei $\\vec{x}_p$ eine feste Lösung von $A\\vec{x}_p = \\vec{b}$. Wir beweisen beide Richtungen in zwei Zeilen!',
        steps: [
          {
            id: 'mae10-s1',
            title: 'Hinrichtung (⇒): Jede Lösung x hat Form x_p + h',
            formulaLatex: 'A(\\vec{x} - \\vec{x}_p) = A\\vec{x} - A\\vec{x}_p = \\vec{b} - \\vec{b} = \\vec{0} \\implies \\vec{h} := \\vec{x} - \\vec{x}_p \\in \\ker(A)',
            ruleTag: 'Linearität',
            whyDetail: 'Die Differenz zweier Lösungen des inhomogenen Systems löst automatisch das zugehörige homogene System!',
            highlightAction: 'cancel',
          },
          {
            id: 'mae10-s2',
            title: 'Rückrichtung (⇐): Jedes x_p + h löst A·x = b',
            formulaLatex: 'A(\\vec{x}_p + \\vec{h}) = A\\vec{x}_p + A\\vec{h} = \\vec{b} + \\vec{0} = \\vec{b}',
            ruleTag: 'Superposition',
            whyDetail: 'Addiert man zu einer speziellen Lösung $\\vec{x}_p$ einen beliebigen Vektor $\\vec{h} \\in \\ker(A)$, bleibt die rechte Seite $\\vec{b}$ unverändert!',
            highlightAction: 'expand',
          },
        ],
      },
      {
        id: 'mae10-res',
        type: 'resolution',
        title: 'Auflösung: Homogen = Richtung, Partikulär = Aufpunkt',
        recapProblem: 'Wie hängen homogenes und inhomogenes LGS zusammen?',
        solutionStepsLatex: [
          '\\mathcal{L}(A,\\vec{b}) = \\vec{x}_p + \\ker(A), \\qquad \\dim\\ker(A) = n - \\operatorname{rg}(A)',
        ],
        finalAnswer: 'Das inhomogene LGS ist genau dann eindeutig lösbar, wenn $\\operatorname{rg}(A) = \\operatorname{rg}(A\\mid\\vec{b}) = n$ (also $\\ker(A) = \\{\\vec{0}\\}$).',
        takeaway: 'Diese Struktur-Formel taucht in ganz Mathe* wieder auf — sogar bei linearen Differentialgleichungen!',
        animation: {
          scene: 'mae-gauss-solution-space',
          controls: [
            { id: 'b', label: 'b', min: -1.5, max: 2.2, step: 0.1, defaultValue: -0.8 },
          ],
        },
      },
      {
        id: 'mae10-ex1',
        type: 'exercise',
        category: 'calculation',
        title: 'Rang-Check: Wie viele freie Parameter?',
        prompt: 'Ein lösbares LGS mit $n = 5$ Unbekannten hat nach dem Gauß-Verfahren genau $3$ Nicht-Nullzeilen ($\\operatorname{rg}(A) = 3$). Welche Dimension hat der homogene Lösungsraum $\\ker(A)$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '2', latex: '\\dim\\ker(A) = 5 - 3 = 2 \\text{ freie Parameter}' },
            { id: '3', latex: '\\dim\\ker(A) = 3 \\text{ freie Parameter}' },
            { id: '0', latex: '\\dim\\ker(A) = 0 \\text{ (eindeutige Lösung)}' },
          ],
          correctOptionId: '2',
        },
        hint: 'Propädeutischer Dimensionssatz: $\\text{freie Parameter} = n - \\operatorname{rg}(A)$.',
        solutionExplanation: 'Genau! $3$ Variablen sind durch die Stufen gebunden, die übrigen $5 - 3 = 2$ Variablen sind frei wählbar.',
      },
      {
        id: 'mae10-ex2',
        type: 'exercise',
        category: 'edge-case',
        title: 'Lösbarkeits-Check über den Rang',
        prompt: 'Nach dem Gauß-Verfahren lautet die letzte Zeile der erweiterten Matrix $(A \\mid \\vec{b})$: $(0 \\;\\; 0 \\;\\; 0 \\mid 4)$. Was gilt für $\\operatorname{rg}(A)$ und $\\operatorname{rg}(A \\mid \\vec{b})$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: '$\\operatorname{rg}(A) < \\operatorname{rg}(A \\mid \\vec{b})$ — Widerspruch $0 = 4$, das LGS hat **keine** Lösung!' },
            { id: 'inf', text: 'Das LGS hat unendlich viele Lösungen.' },
            { id: 'one', text: 'Das LGS hat genau eine Lösung $x_3 = 4$.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Lies die Zeile als Gleichung: $0\\cdot x_1 + 0\\cdot x_2 + 0\\cdot x_3 = 4$!',
        solutionExplanation: 'Genau! Sobald $\\operatorname{rg}(A) \\neq \\operatorname{rg}(A \\mid \\vec{b})$, ist die Lösungsmenge leer ($\\mathcal{L} = \\emptyset$).',
      },
      {
        id: 'mae10-ex3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Differenz zweier LGS-Lösungen liegt im Kern',
        prompt: 'Beweise, dass die Differenz $\\vec{x}_1 - \\vec{x}_2$ zweier Lösungen von $A\\vec{x} = \\vec{b}$ stets das homogene System $A\\vec{h} = \\vec{0}$ löst!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'A\\vec{x}_1 = \\vec{b} \\;\\land\\; A\\vec{x}_2 = \\vec{b} \\implies \\vec{x}_1 - \\vec{x}_2 \\in \\ker(A)',
          steps: [
            { id: 'lin', label: 'Linearität', content: 'Berechne $A(\\vec{x}_1 - \\vec{x}_2) = A\\vec{x}_1 - A\\vec{x}_2$.' },
            { id: 'sub', label: 'Einsetzen', content: 'Da beide Lösungen sind, folgt $A\\vec{x}_1 - A\\vec{x}_2 = \\vec{b} - \\vec{b} = \\vec{0}$.' },
            { id: 'ker', label: 'Fazit', content: 'Also liegt $\\vec{h} := \\vec{x}_1 - \\vec{x}_2$ im homogenen Lösungsraum $\\ker(A)$!' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Auch die Summe $\\vec{x}_1 + \\vec{x}_2$ löst stets $A\\vec{x} = \\vec{b}$.',
              wrongReason: 'Falsch! $A(\\vec{x}_1 + \\vec{x}_2) = \\vec{b} + \\vec{b} = 2\\vec{b} \\neq \\vec{b}$ (für $\\vec{b} \\neq \\vec{0}$)!',
            },
          ],
          correctOrder: ['lin', 'sub', 'ker'],
        },
        hint: 'Linearität von $A$ nutzen $\\to$ $A\\vec{x}_1 = A\\vec{x}_2 = \\vec{b}$ einsetzen $\\to$ ergibt $\\vec{0}$.',
        solutionExplanation: 'Perfekt! Genau das begründet die Parallelverschiebung $\\mathcal{L}(A,\\vec{b}) = \\vec{x}_p + \\ker(A)$.',
      },
      {
        id: 'mae10-sum',
        type: 'summary',
        title: 'Merksatz: Gauß-Verfahren & Lösungsraum',
        keyTakeaways: [
          'Lösbarkeit: $\\operatorname{rg}(A) = \\operatorname{rg}(A\\mid\\vec{b})$ (keine Widerspruchszeile $0 = c \\neq 0$).',
          'Lösungsmenge: $\\mathcal{L}(A,\\vec{b}) = \\vec{x}_p + \\ker(A)$ (affiner Unterraum parallel zu $\\ker(A)$).',
          'Anzahl freier Parameter $= n - \\operatorname{rg}(A) = \\dim\\ker(A)$.',
        ],
        keyFormulasLatex: [
          { label: 'Struktursatz', latex: '\\mathcal{L}(A,\\vec{b}) = \\vec{x}_p + \\ker(A)' },
        ],
        pitfallWarning: 'Die Lösungsmenge eines inhomogenen LGS ($\\vec{b} \\neq \\vec{0}$) ist KEIN Untervektorraum, weil $\\vec{0}$ keine Lösung ist!',
      },
    ],
  },
];
