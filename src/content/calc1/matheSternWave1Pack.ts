import type { Lesson } from '@/types/lesson';

export const CALC1_MATHE_STERN_WAVE1_LESSONS: Lesson[] = [
  // =========================================================================
  // 16. ABLEITUNG DER UMKEHRFUNKTION & x^r (r ∈ Q)
  // =========================================================================
  {
    id: 'c1-16-inverse-rational-deriv',
    courseId: 'calc1',
    moduleId: 'c1-m2-derivatives',
    order: 7,
    title: 'Ableitung der Umkehrfunktion & xʳ (r ∈ ℚ)',
    subtitle: 'Warum gespiegelte Tangenten Kehrwert-Steigungen haben — und die Potenzregel für alle rationalen Exponenten',
    estimatedMinutes: 5,
    concepts: ['Umkehrfunktionsregel (f⁻¹)′', 'Potenzregel für r ∈ ℚ \\ {0}'],
    keywords: ['Umkehrfunktion', 'Potenzregel', 'rationale Exponenten', 'Spiegelung', 'MA-1+'],
    matheSternBlocks: ['MA-1+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'c116-prob',
        type: 'problem',
        badge: 'MA-1+ · Spiegel-Geometrie',
        title: 'Was passiert mit der Tangente beim Spiegeln an y = x?',
        story:
          'Bewege $x_0$ auf der Parabel $f(x) = x^2$: Spiegelt man die Kurve an $y=x$, entsteht $f^{-1}(x) = \\sqrt{x}$. Dabei vertauschen sich $\\Delta x$ und $\\Delta y$ — aus Steigung $m$ wird exakt der Kehrwert $\\dfrac{1}{m}$!',
        question:
          'Wie beweisen wir die Umkehrfunktionsregel exakt — und wie leiten wir daraus die Potenzregel $(x^r)\' = r\\cdot x^{r-1}$ für **alle** $r = \\dfrac{p}{q} \\in \\mathbb{Q}$ her?',
        animation: {
          scene: 'mae-inverse-tangent-mirror',
          controls: [
            { id: 'x0', label: 'Stelle x₀', min: 0.4, max: 1.7, step: 0.1, defaultValue: 1.2 },
          ],
        },
      },
      {
        id: 'c116-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Ableitung der Umkehrfunktion',
        explanation:
          'Ist $f$ streng monoton und differenzierbar mit $f\'(x_0) \\neq 0$, dann ist $f^{-1}$ an $y_0 = f(x_0)$ differenzierbar und es gilt:',
        formulaLatex: '(f^{-1})\'(y_0) = \\dfrac{1}{f\'(x_0)} = \\dfrac{1}{f\'\\big(f^{-1}(y_0)\\big)}',
      },
      {
        id: 'c116-deriv',
        type: 'derivation',
        title: 'Herleitung der Potenzregel für r = p/q ∈ ℚ',
        goalLatex: '\\left(x^{\\frac{p}{q}}\\right)\' = \\dfrac{p}{q}\\cdot x^{\\frac{p}{q}-1} \\quad (x > 0)',
        intro: 'Im Mathe*-LK wird die Potenzregel nicht nur für $n \\in \\mathbb{N}$, sondern streng für alle $r \\in \\mathbb{Q}\\setminus\\{0\\}$ bewiesen!',
        steps: [
          {
            id: 'c116-s1',
            title: '1. Stammbruch x^(1/q) als Umkehrfunktion von g(t) = t^q',
            formulaLatex: 'g(t) = t^q \\implies g\'(t) = q\\cdot t^{q-1}, \\qquad g^{-1}(x) = x^{\\frac{1}{q}}',
            ruleTag: 'Umkehrfunktion',
            whyDetail: 'Für $t > 0$ ist $g(t) = t^q$ streng monoton wachsend mit $g\'(t) > 0$.',
            highlightAction: 'neutral',
          },
          {
            id: 'c116-s2',
            title: '2. Umkehrfunktionsregel einsetzen',
            formulaLatex: '\\left(x^{\\frac{1}{q}}\\right)\' = \\dfrac{1}{q\\cdot \\left(x^{\\frac{1}{q}}\\right)^{q-1}} = \\dfrac{1}{q}\\cdot x^{-\\frac{q-1}{q}} = \\dfrac{1}{q}\\cdot x^{\\frac{1}{q}-1}',
            ruleTag: 'Kehrwert',
            whyDetail: 'Nach den Potenzgesetzen ist $\\left(x^{1/q}\\right)^{q-1} = x^{1 - 1/q}$, und im Nenner wechselt das Vorzeichen im Exponenten.',
            highlightAction: 'substitute',
          },
          {
            id: 'c116-s3',
            title: '3. Kettenregel für r = p/q',
            formulaLatex: '\\left(x^{\\frac{p}{q}}\\right)\' = \\left(\\left(x^{\\frac{1}{q}}\\right)^p\\right)\' = p\\cdot\\left(x^{\\frac{1}{q}}\\right)^{p-1}\\cdot \\dfrac{1}{q}x^{\\frac{1}{q}-1} = \\dfrac{p}{q}\\cdot x^{\\frac{p}{q}-1}',
            ruleTag: 'Kettenregel',
            whyDetail: 'Die Exponenten addieren sich zu $\\frac{p-1}{q} + \\frac{1}{q} - 1 = \\frac{p}{q} - 1$. Bewiesen für alle $r \\in \\mathbb{Q}\\setminus\\{0\\}$!',
            highlightAction: 'cancel',
          },
        ],
      },
      {
        id: 'c116-res',
        type: 'resolution',
        title: 'Auflösung: Spiegelung + Kettenregel erobern ganz ℚ',
        recapProblem: 'Warum ist $\\sqrt{x}$ bei $x = 0$ zwar stetig, aber nicht differenzierbar?',
        solutionStepsLatex: [
          'f\'(0) = 2\\cdot 0 = 0 \\implies (f^{-1})\'(0) = \\dfrac{1}{0} \\text{ (senkrechte Tangente!)}',
        ],
        finalAnswer: 'Überall wo $f\'(x_0) = 0$ eine waagerechte Tangente hat, besitzt $f^{-1}$ eine senkrechte Tangente — dort ist $f^{-1}$ nicht differenzierbar!',
        takeaway: 'Die Bedingung $f\'(x_0) \\neq 0$ ist geometrisch sofort klar: Waagerecht gespiegelt wird senkrecht!',
        animation: {
          scene: 'mae-inverse-tangent-mirror',
          controls: [
            { id: 'x0', label: 'x₀', min: 0.4, max: 1.7, step: 0.1, defaultValue: 0.5 },
          ],
        },
      },
      {
        id: 'c116-ex1',
        type: 'exercise',
        category: 'calculation',
        title: 'Umkehrfunktion ohne Auflösen ableiten',
        prompt: 'Für $f(x) = x^3 + x$ gilt $f(1) = 2$. Wie groß ist $(f^{-1})\'(2)$ — ganz ohne $f^{-1}$ auszurechnen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'quarter', latex: '(f^{-1})\'(2) = \\dfrac{1}{f\'(1)} = \\dfrac{1}{4}' },
            { id: 'thirteen', latex: '(f^{-1})\'(2) = \\dfrac{1}{f\'(2)} = \\dfrac{1}{13}' },
            { id: 'four', latex: '(f^{-1})\'(2) = 4' },
          ],
          correctOptionId: 'quarter',
        },
        hint: 'Achte darauf, den **Urbildwert** $x_0 = f^{-1}(2) = 1$ in $f\'$ einzusetzen — nicht $2$!',
        solutionExplanation: 'Perfekt! $f\'(x) = 3x^2 + 1 \\implies f\'(1) = 4 \\implies (f^{-1})\'(2) = \\dfrac{1}{4}$.',
      },
      {
        id: 'c116-sum',
        type: 'summary',
        title: 'Merksatz: Umkehrfunktion & rationale Potenzen',
        keyTakeaways: [
          '$(f^{-1})\'(y_0) = \\dfrac{1}{f\'(x_0)}$ mit $x_0 = f^{-1}(y_0)$ — vorausgesetzt $f\'(x_0) \\neq 0$.',
          'Die Potenzregel $(x^r)\' = r\\cdot x^{r-1}$ gilt für alle $r \\in \\mathbb{Q}\\setminus\\{0\\}$ (und später sogar $r \\in \\mathbb{R}$).',
        ],
        keyFormulasLatex: [
          { label: 'Umkehrregel', latex: '(f^{-1})\'(y_0) = \\dfrac{1}{f\'(f^{-1}(y_0))}' },
        ],
        pitfallWarning: 'Häufigster Fehler: $y_0$ direkt in $f\'$ einsetzen statt $x_0 = f^{-1}(y_0)$!',
      },
    ],
  },

  // =========================================================================
  // 17. FUNKTIONSSCHAREN, ORTSKURVEN & ABSOLUTE EXTREMA
  // =========================================================================
  {
    id: 'c1-17-curve-sketching-families',
    courseId: 'calc1',
    moduleId: 'c1-m3-applications',
    order: 2,
    title: 'Funktionsscharen, Ortskurven & absolute Extrema',
    subtitle: 'Vorzeichenwechselkriterium, wandernde Extrempunkte auf Ortskurven und Randextrema auf [a, b]',
    estimatedMinutes: 5,
    concepts: ['Funktionsscharen & Ortskurven', 'Absolute vs. relative Extrema'],
    keywords: ['Funktionsschar', 'Ortskurve', 'Vorzeichenwechselkriterium', 'Randextrema', 'MA-1+'],
    matheSternBlocks: ['MA-1+'],
    hasRigorousProof: false,
    cards: [
      {
        id: 'c117-prob',
        type: 'problem',
        badge: 'MA-1+ · Abitur-Klassiker',
        title: 'Auf welcher Spur wandern alle Tiefpunkte der Schar?',
        story:
          'Ziehe am Parameter-Slider $a$ der Parabelschar $f_a(x) = x^2 - 2ax + 2a$: Jede Parabel hat einen anderen Tiefpunkt — doch alle Tiefpunkte liegen exakt auf der orangen gestrichelten **Ortskurve**!',
        question:
          'Wie eliminiert man den Parameter $a$ systematisch, um die Gleichung der Ortskurve zu finden — und warum übersieht $f\'(x)=0$ manchmal das globale Maximum?',
        animation: {
          scene: 'mae-family-locus-curve',
          controls: [
            { id: 'a', label: 'Scharparameter a', min: -0.6, max: 2.6, step: 0.1, defaultValue: 1.0 },
          ],
        },
      },
      {
        id: 'c117-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Ortskurve in 3 Schritten & Randwert-Check',
        explanation:
          'Für eine **Ortskurve** aller charakteristischen Punkte $P_a(x_a \\mid y_a)$: (1) $x_a$ nach dem Parameter $a$ auflösen, (2) in $y_a$ einsetzen. Und für **absolute Extrema** auf $[u,v]$ gilt: Immer **alle** Kandidaten vergleichen — innere Stellen mit $f\'(x)=0$, Knickstellen *und* die Intervallränder $f(u), f(v)$!',
        formulaLatex: 'T_a(a \\mid 2a - a^2) \\;\\xrightarrow{a = x}\\; y_{\\text{Ort}}(x) = 2x - x^2',
      },
      {
        id: 'c117-deriv',
        type: 'derivation',
        title: 'Herleitung der Ortskurve & VZW-Kriterium',
        goalLatex: 'f_a(x) = x^2 - 2ax + 2a \\implies \\text{Ortskurve der Tiefpunkte: } y = 2x - x^2',
        intro: 'Wir behandeln $a$ beim Ableiten nach $x$ strikt wie eine feste Konstante.',
        steps: [
          {
            id: 'c117-s1',
            title: '1. Ableitung nach x (a bleibt konstant)',
            formulaLatex: 'f_a\'(x) = 2x - 2a = 0 \\iff x_E = a',
            ruleTag: 'Notwendig',
            whyDetail: 'Die Nullstelle von $f_a\'$ hängt vom Parameter $a$ ab: $x_E(a) = a$.',
            highlightAction: 'neutral',
          },
          {
            id: 'c117-s2',
            title: '2. Hinreichendes Kriterium (VZW / f″)',
            formulaLatex: 'f_a\'\'(x) = 2 > 0 \\implies \\text{Tiefpunkt bei } x_E = a',
            ruleTag: 'Hinreichend',
            whyDetail: 'Da $f_a\'$ bei $x=a$ von $-$ nach $+$ wechselt (und $f_a\'\'=2>0$), liegt stets ein Tiefpunkt vor.',
            highlightAction: 'neutral',
          },
          {
            id: 'c117-s3',
            title: '3. y-Koordinate & Parameter eliminieren',
            formulaLatex: 'y_E = f_a(a) = a^2 - 2a^2 + 2a = 2a - a^2 \\;\\overset{a=x}{\\implies}\\; y = 2x - x^2',
            ruleTag: 'Ortskurve',
            whyDetail: 'Durch Einsetzen von $a = x$ verschwindet der Parameter vollständig — übrig bleibt die nach unten geöffnete Parabel $y = 2x - x^2$!',
            highlightAction: 'substitute',
          },
        ],
      },
      {
        id: 'c117-res',
        type: 'resolution',
        title: 'Auflösung: Parameter auflösen, einsetzen, fertig!',
        recapProblem: 'Wo liegt das höchste Tiefpunkt-Minimum aller Scharparabeln?',
        solutionStepsLatex: [
          'y_{\\text{Ort}}\'(x) = 2 - 2x = 0 \\implies x = 1,\\; y = 1',
        ],
        finalAnswer: 'Die Ortskurve $y = 2x - x^2$ hat ihr Maximum bei $(1 \\mid 1)$ — für $a = 1$ liegt der Tiefpunkt am höchsten.',
        takeaway: 'Denke beim absoluten Extremum auf $[u,v]$ immer an den Randwertvergleich $f(u), f(v)$!',
        animation: {
          scene: 'mae-family-locus-curve',
          controls: [
            { id: 'a', label: 'Parameter a', min: -0.6, max: 2.6, step: 0.1, defaultValue: 1.0 },
          ],
        },
      },
      {
        id: 'c117-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall-Check: Warum reicht f″(x₀) = 0 nicht für einen Wendepunkt?',
        prompt: 'Für $f(x) = x^4$ gilt $f\'(0) = 0$ und $f\'\'(0) = 0$. Was liegt bei $x = 0$ wirklich vor?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'min', text: 'Ein **Tiefpunkt** (VZW von $f\'$ von $-$ nach $+$, kein VZW bei $f\'\'$!)' },
            { id: 'wp', text: 'Ein Wendepunkt, weil $f\'\'(0) = 0$ ist.' },
            { id: 'saddle', text: 'Ein Sattelpunkt.' },
          ],
          correctOptionId: 'min',
        },
        hint: 'Prüfe das **Vorzeichenwechselkriterium (VZW)** von $f\'(x) = 4x^3$ um $x = 0$!',
        solutionExplanation: 'Genau! $f\'\'(0) = 0$ ist kein Urteil — erst der Vorzeichenwechsel von $f\'(x) = 4x^3$ von $-$ nach $+$ beweist den Tiefpunkt!',
      },
      {
        id: 'c117-sum',
        type: 'summary',
        title: 'Merksatz: Scharen & Extrema',
        keyTakeaways: [
          'Ortskurve: $x_E(a)$ nach $a$ umstellen und in $y_E(a)$ einsetzen.',
          'Vorzeichenwechselkriterium von $f\'$ funktioniert auch dort, wo $f\'\'(x_0) = 0$ versagt (z. B. $x^4$).',
          'Absolute Extrema auf $[u,v]$: Innere Extremstellen, Nicht-Diff-Stellen UND Ränder $f(u), f(v)$ vergleichen!',
        ],
        keyFormulasLatex: [
          { label: 'Kandidaten', latex: '\\max_{[u,v]} f = \\max\\big\\{f(u),\\, f(v),\\, f(x_i) \\text{ mit } f\'(x_i)=0\\big\\}' },
        ],
        pitfallWarning: 'Bei gebrochen-rationalen Funktionen auf Unstetigkeits-/Polstellen im Intervall achten — an einer Polstelle existiert kein absolutes Extremum!',
      },
    ],
  },

  // =========================================================================
  // 18. RIEMANN-INTEGRIERBARKEIT, DIRICHLET & +C-SATZ
  // =========================================================================
  {
    id: 'c1-18-riemann-rigor-antideriv',
    courseId: 'calc1',
    moduleId: 'c1-m4-integrals',
    order: 2,
    title: 'Riemann-Strenge, Dirichlet & der +C-Satz',
    subtitle: 'Nicht-integrierbare Funktionen (Dirichlet) und warum F₁ − F₂ = C nur auf Intervallen gilt!',
    estimatedMinutes: 5,
    concepts: ['Dirichlet-Funktion (nicht Riemann-integrierbar)', 'Satz über die Differenz zweier Stammfunktionen'],
    keywords: ['Riemann-Integrierbarkeit', 'Dirichlet-Funktion', 'Stammfunktion', 'Konstante C', 'MA-1+'],
    matheSternBlocks: ['MA-1+'],
    hasRigorousProof: true,
    cards: [
      {
        id: 'c118-prob',
        type: 'problem',
        badge: 'MA-1+ · Die +C-Falle',
        title: 'Darf man auf ℝ \\ {0} links und rechts verschiedene Konstanten wählen?',
        story:
          'Verschiebe $C_1$ (links) und $C_2$ (rechts) unabhängig voneinander! Obwohl $C_1 \\neq C_2$ ist, bleibt die Ableitung $F\'(x) = \\dfrac{1}{x}$ an **jeder** Stelle von $\\mathbb{R}\\setminus\\{0\\}$ exakt gleich!',
        question:
          'Warum gilt der Satz „Zwei Stammfunktionen unterscheiden sich nur um eine Konstante $C$“ **nur auf zusammenhängenden Intervallen** — und wann existiert das Riemann-Integral überhaupt?',
        animation: {
          scene: 'mae-dirichlet-antideriv-c',
          controls: [
            { id: 'c1', label: 'Konstante C₁ (x < 0)', min: -1.5, max: 1.5, step: 0.1, defaultValue: 0 },
            { id: 'c2', label: 'Konstante C₂ (x > 0)', min: -1.5, max: 1.5, step: 0.1, defaultValue: 1.2 },
          ],
        },
      },
      {
        id: 'c118-c1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die Dirichlet-Funktion: Ein Monster ohne Riemann-Integral',
        explanation:
          'Eine beschränkte Funktion auf $[a,b]$ ist Riemann-integrierbar, wenn Ober- und Untersummen gegen denselben Wert streben. Die **Dirichlet-Funktion** $D(x) = 1$ für $x \\in \\mathbb{Q}$ und $D(x) = 0$ für $x \\notin \\mathbb{Q}$ zerstört das komplett:',
        formulaLatex: '\\text{Untersumme } U(Z) = 0 \\neq 1 = O(Z) \\text{ (Obersumme für JEDE Zerlegung } Z\\text{!)}',
        sideCards: [
          {
            id: 'c118-exist',
            tabLabel: 'Wann sicher?',
            kind: 'reminder',
            title: 'Welche Funktionen sind garantiert integrierbar?',
            body: 'Auf einem kompakten Intervall $[a,b]$ sind **alle stetigen** Funktionen (Beweis über gleichmäßige Stetigkeit!) sowie **alle monotonen** Funktionen (Teleskopsumme für $O(Z)-U(Z)$) stets Riemann-integrierbar!',
          },
        ],
      },
      {
        id: 'c118-deriv',
        type: 'derivation',
        title: 'Beweis: Differenz zweier Stammfunktionen auf einem Intervall I',
        goalLatex: 'F_1\'(x) = F_2\'(x) \\;\\forall x \\in I \\implies \\exists\\, C \\in \\mathbb{R}:\\; F_1(x) - F_2(x) = C',
        intro: 'Der Mittelwertsatz (MWS) liefert den Beweis in 3 Zeilen — und entlarvt sofort, warum $I$ ein Intervall sein muss!',
        steps: [
          {
            id: 'c118-s1',
            title: 'Differenzfunktion H(x) bilden',
            formulaLatex: 'H(x) := F_1(x) - F_2(x) \\implies H\'(x) = F_1\'(x) - F_2\'(x) = 0 \\;\\forall x \\in I',
            ruleTag: 'Linearität',
            whyDetail: 'Da $F_1$ und $F_2$ dieselbe Ableitung $f$ besitzen, hat ihre Differenz überall die Ableitung $0$.',
            highlightAction: 'cancel',
          },
          {
            id: 'c118-s2',
            title: 'Mittelwertsatz zwischen zwei Punkten a, x ∈ I',
            formulaLatex: '\\dfrac{H(x) - H(a)}{x - a} = H\'(\\xi) = 0 \\quad \\text{für ein } \\xi \\in (a, x) \\subseteq I',
            ruleTag: 'MWS!',
            whyDetail: 'Hier ist die entscheidende Stelle: Nur weil $I$ ein **Intervall** ist, liegt die komplette Strecke $[a,x]$ (und damit $\\xi$) in $I$!',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Warum scheitert dieser MWS-Schritt auf $D = \\mathbb{R}\\setminus\\{0\\}$ zwischen $a = -1$ und $x = +1$?',
              options: [
                { id: 'hole', labelText: 'Weil die Lücke $0$ dazwischen liegt — $H$ ist auf $[-1, 1]$ nicht definiert!' },
                { id: 'deriv', labelText: 'Weil $\\ln|x|$ nicht differenzierbar ist.' },
              ],
              correctOptionId: 'hole',
              explanation: 'Exakt! Der MWS braucht ein lückenloses Intervall $[a,x]$ — über die Definitionslücke $x=0$ hinweg darf er nicht springen!',
            },
          },
          {
            id: 'c118-s3',
            title: 'Folgerung: H(x) ist konstant gleich H(a)',
            formulaLatex: 'H(x) - H(a) = 0 \\implies F_1(x) - F_2(x) = H(a) =: C',
            ruleTag: 'Fazit',
            whyDetail: 'Auf jedem zusammenhängenden Intervall unterscheiden sich zwei Stammfunktionen tatsächlich nur um eine einzige Konstante $C$.',
            highlightAction: 'neutral',
          },
        ],
      },
      {
        id: 'c118-res',
        type: 'resolution',
        title: 'Auflösung: Intervall = 1 Konstante, 2 Teilintervalle = 2 Konstanten',
        recapProblem: 'Was ist die allgemeinste Stammfunktion von $\\frac{1}{x}$ auf $\\mathbb{R}\\setminus\\{0\\}$?',
        solutionStepsLatex: [
          'F(x) = \\begin{cases} \\ln(-x) + C_1, & x < 0 \\\\ \\ln(x) + C_2, & x > 0 \\end{cases}',
        ],
        finalAnswer: 'Auf $\\mathbb{R}\\setminus\\{0\\}$ gibt es zwei unabhängige Konstanten $C_1, C_2$ — weil der Definitionsbereich aus zwei getrennten Intervallen besteht!',
        takeaway: 'Die Kurzschreibweise $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ meint genau genommen „$+C$ pro zusammenhängendem Intervall“.',
        animation: {
          scene: 'mae-dirichlet-antideriv-c',
          controls: [
            { id: 'c1', label: 'C₁', min: -1.5, max: 1.5, step: 0.1, defaultValue: -0.6 },
            { id: 'c2', label: 'C₂', min: -1.5, max: 1.5, step: 0.1, defaultValue: 0.9 },
          ],
        },
      },
      {
        id: 'c118-ex1',
        type: 'exercise',
        category: 'edge-case',
        title: 'Beweis-Builder: Warum ist die Dirichlet-Funktion nicht Riemann-integrierbar?',
        prompt: 'Setze den kurzen Beweis zusammen, dass $D(x)$ auf $[0,1]$ kein Riemann-Integral besitzt!',
        interaction: {
          kind: 'proof-builder',
          claimLatex: 'D(x) = \\mathbf{1}_{\\mathbb{Q}}(x) \\text{ ist auf } [0,1] \\text{ nicht Riemann-integrierbar}',
          steps: [
            { id: 'dense', label: 'Dichtheit', content: 'In jedem Teilintervall $[x_{k-1}, x_k]$ liegen sowohl rationale als auch irrationale Zahlen.' },
            { id: 'supinf', label: 'Sup & Inf', content: 'Daher gilt auf jedem Teilintervall $\\sup D = 1$ und $\\inf D = 0$.' },
            { id: 'sums', label: 'Summen', content: 'Für jede Zerlegung $Z$ folgt $O(Z) = \\sum 1\\cdot\\Delta x_k = 1$, aber $U(Z) = \\sum 0\\cdot\\Delta x_k = 0$.' },
            { id: 'neq', label: 'Fazit', content: 'Da $\\inf_Z O(Z) = 1 \\neq 0 = \\sup_Z U(Z)$, existiert das Riemann-Integral nicht!' },
            {
              id: 'trap',
              label: 'Falle',
              content: 'Weil $D(x)$ unbeschränkt gegen $+\\infty$ geht, kann man kein Integral bilden.',
              wrongReason: 'Falsch! $D(x)$ ist sogar perfekt beschränkt ($0 \\le D(x) \\le 1$) — sie scheitert an der totalen Unstetigkeit, nicht an Unbeschränktheit!',
            },
          ],
          correctOrder: ['dense', 'supinf', 'sums', 'neq'],
        },
        hint: 'Nutze die Dichtheit von $\\mathbb{Q}$ und $\\mathbb{R}\\setminus\\mathbb{Q}$ in jedem noch so kleinen Teilintervall!',
        solutionExplanation: 'Perfekt! Die Dirichlet-Funktion ist der Parade-Gegenbeweis aus MA-1+.',
      },
      {
        id: 'c118-sum',
        type: 'summary',
        title: 'Merksatz: Riemann-Strenge & +C-Satz',
        keyTakeaways: [
          'Stetige und monotone Funktionen auf $[a,b]$ sind stets Riemann-integrierbar.',
          'Die Dirichlet-Funktion ist beschränkt, aber nicht Riemann-integrierbar ($U(Z)=0 \\neq 1=O(Z)$).',
          'Der $+C$-Satz folgt aus dem Mittelwertsatz und gilt streng nur auf zusammenhängenden Intervallen!',
        ],
        keyFormulasLatex: [
          { label: 'Integrierbar', latex: '\\sup_Z U(Z) = \\inf_Z O(Z)' },
        ],
        pitfallWarning: 'Nicht jede beschränkte Funktion ist Riemann-integrierbar — Beschränktheit ist nur notwendig, nicht hinreichend!',
      },
    ],
  },
];
