import type { Lesson } from '@/types/lesson';

export const LESSON_C1_DERIVATIVE_LIMIT: Lesson = {
  id: 'c1-02-derivative-limit',
  courseId: 'calc1',
  moduleId: 'c1-m2-derivatives',
  order: 1,
  title: 'Ableitung als Grenzwert',
  subtitle: 'Vom Tacho-Paradoxon über die Sekante zur exakten Ableitung',
  estimatedMinutes: 6,
  concepts: ['Differenzenquotient (Sekante)', 'Ableitung f′(x₀) als Grenzwert'],
  keywords: ['Ableitung', 'Differenzenquotient', 'Tangente', 'Sekante', 'Momentangeschwindigkeit', 'h-Methode'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Kinematik',
      title: 'Was zeigt der Tacho bei t = 2 s?',
      story:
        'Ein Auto beschleunigt nach dem Gesetz $s(t) = t^2$ (Meter nach $t$ Sekunden). Für eine Geschwindigkeit $\\dfrac{\\Delta s}{\\Delta t}$ braucht man eigentlich zwei Zeitpunkte.',
      question:
        'Wie definieren und berechnen wir die exakte Momentangeschwindigkeit in einem einzigen Augenblick $t = 2\\,\\text{s}$ – ohne durch $0$ zu teilen?',
      animation: {
        scene: 'car-speedometer',
        params: { resolved: false },
        controls: [
          { id: 't', label: 'Zeitpunkt t', min: 0.2, max: 3.0, step: 0.05, defaultValue: 2.0, unit: 's' },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Differenzenquotient (Sekantensteigung)',
      explanation:
        'Über ein kleines Intervall [x₀, x₀ + h] messen wir die mittlere Änderungsrate. Geometrisch ist das die Steigung der Sekante durch P und Q.',
      formulaLatex: 'm_{\\text{Sek}} = \\frac{f(x_0 + h) - f(x_0)}{h}',
      prerequisites: ['h ≠ 0 (sonst Division durch Null)'],
      tokenLinks: [
        {
          id: 'dy',
          latex: 'f(x_0+h)-f(x_0)',
          color: 'amber',
          meaning: 'Höhenunterschied Δy zwischen den Punkten P und Q im Steigungsdreieck.',
          highlightKey: 'dy',
        },
        {
          id: 'dx',
          latex: 'h',
          color: 'blue',
          meaning: 'Horizontale Schrittweite Δx = h. Ziehe den Slider auf 0!',
          highlightKey: 'dx',
        },
        {
          id: 'slope',
          latex: 'm_{\\text{Sek}}',
          color: 'emerald',
          meaning: 'Die Steigung der gelben Sekante – wird für h → 0 zur grünen Tangente.',
          highlightKey: 'slope',
        },
      ],
      animation: {
        scene: 'secant-to-tangent',
        controls: [
          { id: 'h', label: 'Abstand h', min: 0.01, max: 1.5, step: 0.01, defaultValue: 1.0 },
        ],
      },
    },
    {
      id: 'c2',
      type: 'concept',
      conceptIndex: 2,
      title: 'Die Ableitung als Grenzwert',
      explanation:
        'Lassen wir h gegen 0 streben (ohne h = 0 einzusetzen!), dreht sich die Sekante in die Tangente. Ihr Grenzwert heißt Ableitung f′(x₀).',
      formulaLatex: "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}",
      prerequisites: ['Der Grenzwert muss existieren und endlich sein (links- und rechtsseitig gleich)'],
      tokenLinks: [
        {
          id: 'p',
          latex: 'x_0',
          color: 'emerald',
          meaning: 'Der feste Berührpunkt P(x₀ | f(x₀)), an dem wir die Steigung bestimmen.',
          highlightKey: 'point',
        },
        {
          id: 'h',
          latex: 'h \\to 0',
          color: 'blue',
          meaning: 'h nähert sich beliebig dicht an 0 an, bleibt aber während des Grenzprozesses stets ≠ 0.',
          highlightKey: 'dx',
        },
      ],
      animation: {
        scene: 'secant-to-tangent',
        controls: [
          { id: 'h', label: 'h → 0', min: 0.01, max: 1.2, step: 0.01, defaultValue: 0.15 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung von (t²)′ = 2t',
      goalLatex: "s(t) = t^2 \\;\\Longrightarrow\\; s'(t) = 2t",
      intro: 'Wir werten den Grenzwert des Differenzenquotienten Schritt für Schritt aus.',
      sideCards: [
        {
          id: 'sc-secant',
          tabLabel: 'Sekanten-Grafik',
          kind: 'visual',
          title: 'Sekante → Tangente parallel ansehen',
          body: 'Während du die algebraische Herleitung durchgehst, kannst du hier jederzeit h gegen 0 ziehen und sehen, wie die Steigung auf 2x₀ zuläuft.',
          animation: {
            scene: 'secant-to-tangent',
            controls: [
              { id: 'h', label: 'Abstand h', min: 0.01, max: 1.4, step: 0.01, defaultValue: 0.6 },
            ],
          },
        },
        {
          id: 'sc-binom',
          tabLabel: 'Binom-Hilfe',
          kind: 'reminder',
          title: '1. Binomische Formel',
          formulaLatex: '(a + b)^2 = a^2 + 2ab + b^2',
          body: 'Der mittlere Mischterm 2ab liefert später den entscheidenden Term 2th – vergiss ihn niemals beim Ausmultiplizieren!',
        },
      ],
      steps: [
        {
          id: 's1',
          title: 'In die Definition einsetzen',
          formulaLatex: "s'(t) = \\lim_{h \\to 0} \\frac{(t + h)^2 - t^2}{h}",
          ruleTag: 'Definition',
          highlightAction: 'neutral',
          whyDetail:
            'Wir setzen $s(t+h) = (t+h)^2$ und $s(t) = t^2$ in die Ableitungsdefinition ein. Direktes Einsetzen von $h = 0$ liefert $\\dfrac{0}{0}$ – wir müssen den Bruch zuerst algebraisch umformen.',
        },
        {
          id: 's2',
          title: 'Zähler ausmultiplizieren',
          formulaLatex: '= \\lim_{h \\to 0} \\frac{t^2 + 2th + h^2 - t^2}{h}',
          ruleTag: '1. Binomische Formel',
          highlightAction: 'expand',
          whyDetail:
            'Mit (t + h)² = t² + 2th + h² lösen wir die Klammer vollständig auf, damit sich die konstanten Terme ohne h gegenseitig aufheben können.',
        },
        {
          id: 's3',
          title: 'Gegenterme t² und -t² streichen',
          formulaLatex: '= \\lim_{h \\to 0} \\frac{2th + h^2}{h}',
          ruleTag: 'Zusammenfassen',
          highlightAction: 'cancel',
          whyDetail:
            't² - t² = 0. Jeder verbleibende Summand im Zähler enthält jetzt mindestens einen Faktor h.',
        },
        {
          id: 's4',
          title: 'Faktor h im Zähler ausklammern',
          formulaLatex: '= \\lim_{h \\to 0} \\frac{h(2t + h)}{h}',
          ruleTag: 'Ausklammern',
          highlightAction: 'factor',
          checkpoint: {
            prompt: 'Warum dürfen wir im nächsten Schritt das h aus Zähler und Nenner kürzen?',
            options: [
              { id: 'a', labelText: 'Weil beim Grenzwert h → 0 stets h ≠ 0 gilt' },
              { id: 'b', labelText: 'Weil man 0/0 immer zu 1 kürzen darf' },
              { id: 'c', labelText: 'Nur wenn t > 0 ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Der Grenzwert betrachtet Werte beliebig nah bei 0, aber niemals h = 0 selbst!',
          },
          whyDetail:
            'Durch das Ausklammern von h machen wir den gemeinsamen Faktor sichtbar, der die 0/0-Singularität verursacht.',
        },
        {
          id: 's5',
          title: 'Durch h kürzen (erlaubt, da h ≠ 0)',
          formulaLatex: '= \\lim_{h \\to 0} (2t + h)',
          ruleTag: 'Kürzen (h ≠ 0)',
          highlightAction: 'cancel',
          whyDetail:
            'Im Grenzwertprozess $h \\to 0$ ist $h$ per Definition ungleich Null. Daher ist $\\dfrac{h}{h} = 1$ exakt erlaubt und die Division durch Null verschwindet vollständig.',
        },
        {
          id: 's6',
          title: 'Grenzwert h → 0 ausführen',
          formulaLatex: '= 2t + 0 = 2t',
          ruleTag: 'Stetigkeit',
          highlightAction: 'limit',
          whyDetail:
            'Der Ausdruck 2t + h ist in h stetig. Lassen wir h → 0 laufen, verschwindet der Summand h und es bleibt exakt 2t.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Der Tacho zeigt exakt 4,0 m/s!',
      recapProblem: 'Ursprüngliche Frage: Wie schnell ist das Auto mit s(t) = t² exakt bei t = 2 s?',
      solutionStepsLatex: [
        "v(t) = s'(t) = 2t",
        'v(2) = 2 \\cdot 2 = 4\\,\\text{m/s}',
      ],
      finalAnswer: 'Bei t = 2 s beträgt die Momentangeschwindigkeit exakt 4,0 m/s.',
      takeaway:
        'Bewege den Zeit-Slider oben: Dank der hergeleiteten Formel v(t) = 2t kennen wir die Geschwindigkeit für jeden beliebigen Zeitpunkt t.',
      animation: {
        scene: 'car-speedometer',
        params: { resolved: true },
        controls: [
          { id: 't', label: 'Zeitpunkt t', min: 0.2, max: 3.0, step: 0.05, defaultValue: 2.0, unit: 's' },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'visual',
      title: 'Tangente einstellen',
      prompt:
        'Ziehe den Abstand h so nah an 0, dass die Sekante zur Tangente bei x₀ = 1 wird (h ≤ 0,05).',
      animation: {
        scene: 'secant-to-tangent',
        controls: [{ id: 'h', label: 'h', min: 0.01, max: 1.4, step: 0.01, defaultValue: 1.0 }],
      },
      interaction: {
        kind: 'slider',
        min: 0.01,
        max: 1.4,
        step: 0.01,
        initialValue: 1.0,
        targetValue: 0.01,
        tolerance: 0.05,
      },
      hint: 'Schiebe den Regler ganz nach links Richtung 0,01.',
      solutionExplanation:
        'Für h → 0 nähert sich die Sekantensteigung (2 + h) exakt der Tangentensteigung f′(1) = 2.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'calculation',
      title: 'Ableitung per Term-Chips zusammensetzen',
      prompt: 'Setze die Ableitung von f(x) = x² + 3x mit den Bausteinen zusammen:',
      promptLatex: "f(x) = x^2 + 3x \\;\\Longrightarrow\\; f'(x) = \\;?",
      interaction: {
        kind: 'term-chips',
        chips: ['2x', '+', '3', 'x^2', '-', '3x'],
        correctSequence: ['2x', '+', '3'],
      },
      hint: 'Wir wissen (x²)′ = 2x und eine Gerade 3x hat überall die konstante Steigung 3.',
      solutionExplanation:
        'Die Ableitung ist linear: (x² + 3x)′ = (x²)′ + (3x)′ = 2x + 3.',
    },
    {
      id: 'e3',
      type: 'exercise',
      category: 'edge-case',
      title: 'Randfall: Knick bei f(x) = |x|',
      prompt:
        'Schau dir die links- und rechtsseitige Sekante bei f(x) = |x| an der Stelle x₀ = 0 an. Ist |x| bei x = 0 differenzierbar?',
      animation: {
        scene: 'abs-value-corner',
        controls: [{ id: 'h', label: 'Abstand h', min: 0.1, max: 1.5, step: 0.05, defaultValue: 0.8 }],
      },
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Ja, die Ableitung ist 0.' },
          { id: 'b', text: 'Nein, linksseitiger (-1) und rechtsseitiger (+1) Grenzwert stimmen nicht überein.' },
        ],
        correctOptionId: 'b',
      },
      hint: 'Vergleiche die rote Steigung links von 0 mit der grünen Steigung rechts von 0.',
      solutionExplanation:
        'Obwohl |x| bei x = 0 stetig ist, gibt es dort einen Knick: Links- und Rechtsgrenzwert des Differenzenquotienten sind -1 ≠ +1. Stetigkeit allein garantiert also keine Differenzierbarkeit!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Ableitung als Grenzwert gemeistert',
      keyFormulasLatex: [
        { label: 'Definition der Ableitung', latex: "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0+h)-f(x_0)}{h}" },
        { label: 'Hergeleitetes Beispiel', latex: "(t^2)' = 2t" },
      ],
      keyTakeaways: [
        'Die Ableitung ist der Grenzwert der Sekantensteigungen für h → 0.',
        'Das Kürzen von h ist nur erlaubt, weil im Grenzwert stets h ≠ 0 gilt.',
      ],
      pitfallWarning:
        'Stetigkeit bedeutet nicht automatisch Differenzierbarkeit! Ein scharfer Knick wie bei f(x) = |x| bei x = 0 hat keine eindeutige Tangente.',
    },
  ],
};
