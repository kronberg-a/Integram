import type { Lesson } from '@/types/lesson';

export const CALC2_MATHE_STERN_WAVE2_LESSONS: Lesson[] = [
  // =========================================================================
  // 9. DER HHG-KÖNIGSWEG: ln(x) := ∫_1^x (1/t) dt & e^x
  // =========================================================================
  {
    id: 'c2-09-ln-integral-exp',
    courseId: 'calc2',
    moduleId: 'c2-m1-integration-tech',
    order: 4,
    title: 'Der HHG-Königsweg: ln(x) := ∫₁ˣ (1/t) dt & eˣ',
    subtitle: 'Warum Mathe* den Logarithmus als Hyperbelfläche definiert und die e-Funktion daraus als Umkehrfunktion gewinnt',
    estimatedMinutes: 6,
    concepts: ['Integraldefinition von ln(x) & Funktionalgleichung', 'e-Funktion als Umkehrfunktion & ∫ f′/f dx'],
    keywords: ['Logarithmus', 'Funktionalgleichung', 'Exponentialfunktion', 'Hyperbelfläche', 'MA-2+'],
    matheSternBlocks: ['MA-2+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'c209-prob',
        type: 'problem',
        badge: 'MA-2+ · HHG-Königsweg',
        title: 'Wie entsteht das Logarithmusgesetz ln(a·b) = ln(a) + ln(b) aus einer Fläche?',
        story:
          'Bewege $a$ und $b$: Die grüne Fläche unter $\\dfrac{1}{t}$ von $1$ bis $a$ ist $\\ln(a)$. Die orange Fläche von $a$ bis $a\\cdot b$ ist zwar $a$-mal breiter, aber überall $a$-mal niedriger — sie hat **exakt** den Flächeninhalt $\\ln(b)$!',
        question:
          'Wie beweisen wir lückenlos aus $\\ln(x) := \\int_1^x \\dfrac{1}{t}\\,dt$, dass $\\ln(a\\cdot b) = \\ln(a) + \\ln(b)$ gilt und die Umkehrfunktion $e^x$ ihre eigene Ableitung ist?',
        animation: {
          scene: 'c2-ln-integral-area',
          controls: [
            { id: 'a', label: 'Faktor a', min: 1.1, max: 2.5, step: 0.1, defaultValue: 1.8 },
            { id: 'b', label: 'Faktor b', min: 1.1, max: 2.5, step: 0.1, defaultValue: 2.0 },
          ],
        },
      },
      {
        id: 'c209-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Definition über das Integral & sofortige Folgen',
        explanation:
          'Da $t \\mapsto \\dfrac{1}{t}$ auf $(0, \\infty)$ stetig ist, definiert $\\ln(x) := \\int_1^x \\dfrac{1}{t}\\,dt$ nach dem Hauptsatz sofort eine differenzierbare, streng monoton wachsende Funktion mit:',
        formulaLatex: '\\ln(1) = 0, \\qquad \\ln\'(x) = \\dfrac{1}{x} > 0, \\qquad \\int \\dfrac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C',
      },
      {
        id: 'c209-deriv',
        type: 'derivation',
        title: 'Beweis der Funktionalgleichung & Ableitung von eˣ',
        goalLatex: '\\ln(a\\cdot b) = \\ln(a) + \\ln(b) \\quad \\text{und} \\quad (e^x)\' = e^x',
        intro: 'Hier greifen alle zentralen Werkzeuge aus Analysis I wie Zahnräder ineinander!',
        steps: [
          {
            id: 'c209-s1',
            title: '1. Intervalladditivität des Integrals',
            formulaLatex: '\\ln(a\\cdot b) = \\int_1^{ab} \\dfrac{1}{t}\\,dt = \\int_1^{a} \\dfrac{1}{t}\\,dt + \\int_a^{ab} \\dfrac{1}{t}\\,dt',
            ruleTag: 'Additivität',
            whyDetail: 'Wir spalten das Integral an der Stelle $t = a$ in zwei Teilflächen auf.',
            highlightAction: 'expand',
          },
          {
            id: 'c209-s2',
            title: '2. Substitution t = a·u im zweiten Integral',
            formulaLatex: '\\int_a^{ab} \\dfrac{1}{t}\\,dt \\;\\overset{t=au,\\;dt=a\\,du}{=}\\; \\int_1^b \\dfrac{1}{a\\cdot u}\\cdot a\\,du = \\int_1^b \\dfrac{1}{u}\\,du = \\ln(b)',
            ruleTag: 'Kürzen von a',
            whyDetail: 'Der Faktor $a$ aus $dt = a\\,du$ kürzt sich exakt gegen das $a$ im Nenner! Damit folgt $\\ln(ab) = \\ln(a) + \\ln(b)$!',
            highlightAction: 'cancel',
          },
          {
            id: 'c209-s3',
            title: '3. Basis e & Ableitung von exp(x) = ln⁻¹(x)',
            formulaLatex: '\\ln(e) := 1, \\qquad \\exp\'(x) = \\dfrac{1}{\\ln\'(\\exp(x))} = \\dfrac{1}{\\frac{1}{\\exp(x)}} = \\exp(x)',
            ruleTag: 'Umkehrregel',
            whyDetail: 'Da $\\ln: (0,\\infty) \\to \\mathbb{R}$ bijektiv ist, existiert die eindeutige Basis $e$ mit $\\ln(e) = 1$, und die Umkehrfunktionsregel liefert gratis $(e^x)\' = e^x$!',
            highlightAction: 'substitute',
          },
        ],
      },
      {
        id: 'c209-res',
        type: 'resolution',
        title: 'Auflösung: Ein einziges Integral erzeugt ln und eˣ!',
        recapProblem: 'Warum liebt der HHG-Lehrplan diesen Zugang?',
        solutionStepsLatex: [
          '\\ln(x) := \\int_1^x \\dfrac{dt}{t} \\implies \\ln(ab) = \\ln a + \\ln b \\implies (e^x)\' = e^x',
        ],
        finalAnswer: 'Kein einziger unbewiesener Grenzwert-Sprung mehr — Stetigkeit, Differenzierbarkeit, Funktionalgleichung und $(e^x)\'=e^x$ folgen alle aus HDI + Substitution + Umkehrregel!',
        takeaway: 'Merke dir die logarithmische Integration $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ — sie taucht überall im Abitur auf.',
        animation: {
          scene: 'c2-ln-integral-area',
          controls: [
            { id: 'a', label: 'a', min: 1.1, max: 2.5, step: 0.1, defaultValue: 2.0 },
            { id: 'b', label: 'b', min: 1.1, max: 2.5, step: 0.1, defaultValue: 1.5 },
          ],
        },
      },
      {
        id: 'c209-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Warum ist die Wertemenge von ln ganz ℝ?',
        prompt: 'Zeige mit der Funktionalgleichung, dass $\\ln(x)$ nach oben unbeschränkt ist (also $\\lim_{x\\to\\infty} \\ln(x) = +\\infty$)!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: '\\lim_{x\\to\\infty} \\ln(x) = +\\infty',
          steps: [
            { id: 'pos', label: 'Positiv', content: 'Es gilt $\\ln(2) = \\int_1^2 \\dfrac{1}{t}\\,dt \\ge \\dfrac{1}{2} > 0$.' },
            { id: 'pow', label: 'Induktion', content: 'Aus der Funktionalgleichung folgt $\\ln(2^n) = n\\cdot\\ln(2) \\ge \\dfrac{n}{2}$.' },
            { id: 'inf', label: 'Grenzwert', content: 'Da $\\dfrac{n}{2} \\to +\\infty$ und $\\ln$ monoton wächst, gilt $\\lim_{x\\to\\infty} \\ln(x) = +\\infty$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Weil $\\dfrac{1}{t} > 0$ ist, strebt das Integral automatisch gegen $+\\infty$.',
              wrongReason: 'Vorsicht! $\\int_1^\\infty \\frac{1}{t^2}\\,dt = 1 < \\infty$, obwohl $\\frac{1}{t^2} > 0$ ist! Erst die Abschätzung $\\ln(2^n) \\ge \\frac{n}{2}$ beweist die Divergenz.',
            },
          ],
          correctOrder: ['pos', 'pow', 'inf'],
        },
        hint: 'Schätze $\\ln(2)$ nach unten ab, wende $\\ln(2^n) = n\\ln(2)$ an und schließe mit Monotonie.',
        solutionExplanation: 'Brillant! Und mit $\\ln(2^{-n}) = -n\\ln(2) \\to -\\infty$ folgt über den Zwischenwertsatz sofort $W(\\ln) = \\mathbb{R}$!',
      },
      {
        id: 'c209-sum',
        type: 'summary',
        title: 'Merksatz: ln(x) & eˣ in MA-2+',
        keyTakeaways: [
          '$\\ln(x) := \\int_1^x \\frac{1}{t}\\,dt$ liefert $\\ln\'(x)=\\frac{1}{x}$ und $\\ln(ab)=\\ln a + \\ln b$ per Substitution $t=au$.',
          '$e^x$ ist die Umkehrfunktion von $\\ln(x)$, woraus $(e^x)\' = e^x$ und $e^{a+b} = e^a\\cdot e^b$ folgen.',
          'Standardintegral: $\\int \\dfrac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ (Betragsstriche nicht vergessen!).',
        ],
        keyFormulasLatex: [
          { label: 'Definition', latex: '\\ln(x) := \\int_1^x \\dfrac{1}{t}\\,dt, \\qquad \\int \\dfrac{dx}{x} = \\ln|x| + C' },
        ],
        pitfallWarning: 'Bei $\\int \\frac{1}{x}\\,dx$ für $x < 0$ unbedingt den Betrag $\\ln|x|$ schreiben — denn $\\ln(x)$ ist für negative $x$ nicht definiert!',
      },
    ],
  },

  // =========================================================================
  // 10. TAYLOR-RESTGLIED, ARCUS-FUNKTIONEN & LINEARE DGL
  // =========================================================================
  {
    id: 'c2-10-taylor-remainder-arcus',
    courseId: 'calc2',
    moduleId: 'c2-m4-taylor-ode',
    order: 2,
    title: 'Taylor-Restglied, Arcus-Funktionen & DGL',
    subtitle: 'Lagrange-Restgliedabschätzung für Taylorreihen, (arcsin x)′ / (arctan x)′ und einfache lineare DGL',
    estimatedMinutes: 6,
    concepts: ['Lagrange-Restglied & Konvergenz von Taylorreihen', 'Arcus-Ableitungen & lineare DGL y′ = k·y'],
    keywords: ['Taylorreihe', 'Lagrange-Restglied', 'Arcus-Funktionen', 'arctan', 'Differentialgleichung', 'MA-2+'],
    matheSternBlocks: ['MA-2+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'c210-prob',
        type: 'problem',
        badge: 'MA-2+ · Präzise Approximation',
        title: 'Woher wissen wir, dass die Taylorreihe wirklich gegen sin(x) konvergiert?',
        story:
          'Erhöhe den Taylor-Grad $N$: Das orange Fehlerband zwischen $\\sin(x)$ und $T_N(x)$ schnurrt zusammen. Doch ein bloßes Polynom genügt in Mathe* nicht — wir brauchen eine **exakte Schranke** für den Fehler $|R_N(x)|$!',
        question:
          'Wie beweist das **Lagrange-Restglied**, dass $R_N(x) \\to 0$ geht — und wie leitet man $(\\arctan x)\' = \\dfrac{1}{1+x^2}$ sauber her?',
        animation: {
          scene: 'c2-taylor-remainder',
          controls: [
            { id: 'n', label: 'Taylor-Grad N', min: 1, max: 9, step: 2, defaultValue: 3 },
          ],
        },
      },
      {
        id: 'c210-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Satz von Taylor mit Lagrange-Restglied',
        explanation:
          'Ist $f$ auf einem Intervall $(n+1)$-mal stetig differenzierbar, dann gibt es zwischen $x_0$ und $x$ eine Zwischenstelle $\\xi$ mit:',
        formulaLatex: 'f(x) = \\sum_{k=0}^{n} \\dfrac{f^{(k)}(x_0)}{k!}(x - x_0)^k + R_n(x), \\qquad R_n(x) = \\dfrac{f^{(n+1)}(\\xi)}{(n+1)!}(x - x_0)^{n+1}',
        sideCards: [
          {
            id: 'c210-dgl',
            tabLabel: 'Lineare DGL',
            kind: 'deep-dive',
            title: 'Einfache gewöhnliche lineare DGL',
            body: 'Die homogene lineare DGL $y\'(x) = k\\cdot y(x)$ hat als eindeutige Lösungsschar $y(x) = C\\cdot e^{kx}$ (Beweis: Leite $h(x) = y(x)\\cdot e^{-kx}$ ab $\\implies h\'(x) = 0$!). Für $y\' = k\\cdot y + b$ addiert man einfach die konstante Gleichgewichtslösung $-\\frac{b}{k}$.',
            formulaLatex: 'y\' = k\\cdot y \\iff y(x) = C\\cdot e^{kx}',
          },
        ],
      },
      {
        id: 'c210-deriv',
        type: 'derivation',
        title: 'Herleitung von (arctan x)′ & Restglied-Konvergenz für sin(x)',
        goalLatex: '(\\arctan x)\' = \\dfrac{1}{1 + x^2} \\qquad \\text{und} \\qquad \\lim_{n\\to\\infty} R_n(x) = 0',
        intro: 'Beide Rechnungen sind echte Standard-Werkzeuge aus MA-2+:',
        steps: [
          {
            id: 'c210-s1',
            title: '1. Restglied für sin(x) abschätzen',
            formulaLatex: '|R_n(x)| = \\left|\\dfrac{\\sin^{(n+1)}(\\xi)}{(n+1)!}\\,x^{n+1}\\right| \\le \\dfrac{|x|^{n+1}}{(n+1)!} \\xrightarrow{n\\to\\infty} 0',
            ruleTag: '|f⁽ⁿ⁺¹⁾| ≤ 1',
            whyDetail: 'Da jede Ableitung von $\\sin(x)$ nur $\\pm\\sin$ oder $\\pm\\cos$ ist, gilt $|f^{(n+1)}(\\xi)| \\le 1$. Und die Fakultät $(n+1)!$ wächst schneller als jede Potenz $|x|^{n+1}$!',
            highlightAction: 'limit',
          },
          {
            id: 'c210-s2',
            title: '2. (arctan x)′ über Umkehrfunktionsregel',
            formulaLatex: 'y = \\arctan(x) \\iff x = \\tan(y) \\implies (\\arctan x)\' = \\dfrac{1}{\\tan\'(y)} = \\dfrac{1}{1 + \\tan^2(y)}',
            ruleTag: 'tan′ = 1 + tan²',
            whyDetail: 'Nutze die Ableitung $\\tan\'(y) = \\dfrac{1}{\\cos^2(y)} = 1 + \\tan^2(y)$.',
            highlightAction: 'substitute',
          },
          {
            id: 'c210-s3',
            title: '3. Rücksubstitution tan(y) = x',
            formulaLatex: '(\\arctan x)\' = \\dfrac{1}{1 + x^2} \\implies \\int \\dfrac{1}{1 + x^2}\\,dx = \\arctan(x) + C',
            ruleTag: 'Grundintegral',
            whyDetail: 'Analog liefert $(\\arcsin x)\' = \\dfrac{1}{\\sqrt{1 - x^2}}$ das zweite wichtige Arcus-Grundintegral!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'c210-res',
        type: 'resolution',
        title: 'Auflösung: Fakultät schlägt Potenz → globale Taylorreihe!',
        recapProblem: 'Konvergiert die Taylorreihe von $\\sin(x)$ für jedes $x \\in \\mathbb{R}$?',
        solutionStepsLatex: [
          '\\forall\\,x\\in\\mathbb{R}:\\; |R_n(x)| \\le \\dfrac{|x|^{n+1}}{(n+1)!} \\to 0 \\implies \\sin(x) = \\sum_{k=0}^\\infty (-1)^k\\dfrac{x^{2k+1}}{(2k+1)!}',
        ],
        finalAnswer: 'Dank des Lagrange-Restglieds gilt die Taylorreihe von $\\sin(x)$, $\\cos(x)$ und $e^x$ auf ganz $\\mathbb{R}$!',
        takeaway: 'Die Arcus-Funktionen vervollständigen unsere Grundintegrale für rationale und Wurzel-Ausdrücke.',
        animation: {
          scene: 'c2-taylor-remainder',
          controls: [
            { id: 'n', label: 'Taylor-Grad N', min: 1, max: 9, step: 2, defaultValue: 7 },
          ],
        },
      },
      {
        id: 'c210-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Eindeutigkeit der DGL y′ = k·y',
        prompt: 'Warum gibt es außer $y(x) = C\\cdot e^{kx}$ **keine andere** Lösung der Differentialgleichung $y\' = k\\cdot y$? Baue den Trick-Beweis zusammen!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'y\'(x) = k\\cdot y(x) \\implies \\exists\\,C\\in\\mathbb{R}:\\; y(x) = C\\cdot e^{kx}',
          steps: [
            { id: 'def', label: 'Hilfsfunktion', content: 'Definiere $h(x) := y(x)\\cdot e^{-kx}$ für eine beliebige Lösung $y$.' },
            { id: 'prod', label: 'Produktregel', content: '$h\'(x) = y\'(x)\\cdot e^{-kx} + y(x)\\cdot(-k\\,e^{-kx}) = (y\'(x) - k\\,y(x))\\,e^{-kx}$.' },
            { id: 'zero', label: 'DGL nutzen', content: 'Wegen $y\' = k\\cdot y$ folgt $h\'(x) = 0$ für alle $x \\in \\mathbb{R}$, also $h(x) = C$ konstant.' },
            { id: 'done', label: 'Auflösen', content: 'Multiplikation mit $e^{kx}$ liefert $y(x) = C\\cdot e^{kx}$.' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Teile einfach durch $y(x)$ und integriere $\\frac{y\'}{y} = k$, das gilt ohne Einschränkung.',
              wrongReason: 'Vorsicht! Durch $y(x)$ darf man nur teilen, wenn $y(x) \\neq 0$ ist — der Trick mit $h(x) = y(x)e^{-kx}$ vermeidet jede Division durch $0$!',
            },
          ],
          correctOrder: ['def', 'prod', 'zero', 'done'],
        },
        hint: 'Hilfsfunktion $h(x) = y(x)e^{-kx}$ ableiten $\\to$ $h\'(x) = 0$ $\\to$ $h(x) = C$ $\\to$ nach $y(x)$ auflösen.',
        solutionExplanation: 'Perfekt! Dieser $e^{-kx}$-Faktor-Trick ist die Basis aller linearen Differentialgleichungen.',
      },
      {
        id: 'c210-sum',
        type: 'summary',
        title: 'Merksatz: Taylor-Restglied, Arcus & DGL',
        keyTakeaways: [
          'Lagrange-Restglied: $R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$ beweist Konvergenz der Taylorreihe.',
          'Arcus-Ableitungen: $(\\arctan x)\' = \\frac{1}{1+x^2}$ und $(\\arcsin x)\' = \\frac{1}{\\sqrt{1-x^2}}$.',
          'Die lineare DGL $y\' = k\\cdot y$ hat exakt die Lösungen $y(x) = C\\cdot e^{kx}$.',
        ],
        keyFormulasLatex: [
          { label: 'Arcus-Integrale', latex: '\\int \\dfrac{dx}{1+x^2} = \\arctan x + C, \\qquad \\int \\dfrac{dx}{\\sqrt{1-x^2}} = \\arcsin x + C' },
        ],
        pitfallWarning: 'Nicht jede unendlich oft differenzierbare Funktion stimmt mit ihrer Taylorreihe überein! Berühmtes Gegenbeispiel: $f(x) = e^{-1/x^2}$ ($f(0)=0$) hat überall $f^{(n)}(0)=0$, ist aber nicht die Nullfunktion!',
      },
    ],
  },
];
