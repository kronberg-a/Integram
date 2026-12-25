import type { Lesson } from '@/types/lesson';

/**
 * Welle 1B – Integrationstechniken (Sektion 3, 4 & 5):
 * 5. King’s Property (Intervall-Spiegelung a + b - x)
 * 6. Nested Integrals (1D → 2D & Fubini-Tausch)
 * 7. Frullani-Integral
 * 8. Reihenentwicklung im Integranden
 */

export const LESSON_TECH_KINGS_PROPERTY: Lesson = {
  id: 'tech-kings-property',
  courseId: 'tech2',
  moduleId: 'tech-m3-symmetry',
  order: 1,
  title: 'King’s Property ($x \\mapsto a + b - x$)',
  subtitle: 'Der berühmteste Symmetrie-Trick der Integration Bees: Monster-Integrale kollabieren zu einer Konstanten',
  estimatedMinutes: 6,
  concepts: [
    'Intervall-Spiegelung $\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$',
    'Addieren von Original und Spiegelbild: $2I = \\int_a^b \\bigl(f(x) + f(a+b-x)\\bigr)\\,dx$',
  ],
  keywords: ['King’s Property', 'Symmetrie', 'Spiegelung', 'MIT Integration Bee', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 3',
      title: 'Wie berechnet man $\\int_0^{\\frac{\\pi}{2}} \\dfrac{\\sin^{2026}(x)}{\\sin^{2026}(x) + \\cos^{2026}(x)}\\,dx$ im Kopf?',
      story:
        'Eine Stammfunktion für $\\dfrac{\\sin^{2026}(x)}{\\sin^{2026}(x) + \\cos^{2026}(x)}$ gibt es nicht. Trotzdem lösen geübte *Math-Scribbles*-Zuschauer dieses Integral in **5 Sekunden** – indem sie die Kurve an der Mitte des Intervalls spiegeln und beide Kopien addieren!',
      question:
        'Bewege den Slider für den Exponenten $n$: Warum bleibt die Fläche unter der Kurve für JEDES $n$ exakt gleich groß?',
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Exponent n', min: 1, max: 8, step: 1, defaultValue: 2 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'King’s Property (Die Spiegelungsregel)',
      explanation:
        'Spiegelt man eine Funktion auf $[a, b]$ an der Intervallmitte $\\dfrac{a+b}{2}$ durch $u = a + b - x$, ändert sich die Fläche unter dem Graphen nicht. Addiert man das Original $I$ und das gespiegelte Integral $I$, entsteht $2I$ – und oft kürzen sich Zähler und Nenner plötzlich komplett zu $1$!',
      formulaLatex:
        '\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx \\;\\Longrightarrow\\; I = \\dfrac{1}{2}\\int_a^b \\bigl(f(x) + f(a+b-x)\\bigr)\\,dx',
      prerequisites: ['Substitutionsregel', 'Komplementärwinkel $\\sin\\!\\left(\\dfrac{\\pi}{2}-x\\right) = \\cos x$'],
      patternSignature: {
        clues: [
          'Bestimmtes Integral auf $[0, \\frac{\\pi}{2}]$, $[0, \\pi]$ oder $[a, b]$',
          'Der Nenner bleibt unter $x \\mapsto a + b - x$ **unverändert**, während sich der Zähler zum komplementären Term verwandelt',
        ],
        firstMoveLatex: 'u = a + b - x \\implies I + I = \\int_a^b \\bigl(f(x) + f(a + b - x)\\bigr)\\,dx',
        warning:
          'King’s Property funktioniert **nur bei bestimmten Integralen** (mit festen Grenzen $a, b$) – es liefert keine unbestimmte Stammfunktion!',
      },
      tokenLinks: [
        { id: 'orig', latex: 'f(x)', color: 'blue', meaning: 'Originalkurve (blau)', highlightKey: 'original' },
        { id: 'mir', latex: 'f(a+b-x)', color: 'amber', meaning: 'Gespiegelte Kurve (orange)', highlightKey: 'mirror' },
      ],
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Exponent n', min: 1, max: 8, step: 1, defaultValue: 3 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Beweis von King’s Property & Lösung des Monster-Integrals',
      goalLatex:
        'I = \\int_0^{\\frac{\\pi}{2}} \\dfrac{\\sin^n(x)}{\\sin^n(x) + \\cos^n(x)}\\,dx = \\dfrac{\\pi}{4}',
      intro: 'Wir beweisen zuerst die Spiegelungsregel lückenlos und wenden sie dann an.',
      steps: [
        {
          id: 's1',
          title: 'Substitution $u = a + b - x$ durchführen',
          formulaLatex:
            'u = a + b - x \\implies du = -dx, \\quad x = a \\Rightarrow u = b, \\quad x = b \\Rightarrow u = a',
          ruleTag: 'Substitution',
          whyDetail:
            'Beim Spiegeln tauschen obere und untere Grenze ihre Plätze, und das Differential bekommt ein Minuszeichen ($dx = -du$).',
        },
        {
          id: 's2',
          title: 'Minuszeichen zum Zurücktauschen der Grenzen nutzen',
          formulaLatex:
            '\\int_a^b f(x)\\,dx = \\int_b^a f(a+b-u)(-du) = \\int_a^b f(a+b-u)\\,du = \\int_a^b f(a+b-x)\\,dx',
          ruleTag: 'Grenzentausch',
          whyDetail:
            'Wegen $-\\int_b^a = +\\int_a^b$ heben sich das Minuszeichen und der Grenzentausch exakt auf. Da die Integrationsvariable nur ein Platzhalter ist, benennen wir $u$ wieder in $x$ um.',
        },
        {
          id: 's3',
          title: 'Auf $I$ mit $a = 0, b = \\dfrac{\\pi}{2}$ anwenden',
          formulaLatex:
            'I = \\int_0^{\\frac{\\pi}{2}} \\dfrac{\\sin^n\\!\\left(\\frac{\\pi}{2}-x\\right)}{\\sin^n\\!\\left(\\frac{\\pi}{2}-x\\right) + \\cos^n\\!\\left(\\frac{\\pi}{2}-x\\right)}\\,dx = \\int_0^{\\frac{\\pi}{2}} \\dfrac{\\cos^n(x)}{\\cos^n(x) + \\sin^n(x)}\\,dx',
          ruleTag: 'Komplementärwinkel',
          whyDetail:
            'Wegen $\\sin\\!\\left(\\dfrac{\\pi}{2}-x\\right) = \\cos(x)$ und $\\cos\\!\\left(\\dfrac{\\pi}{2}-x\\right) = \\sin(x)$ bleibt der Nenner identisch, aber im Zähler steht jetzt $\\cos^n(x)$!',
          checkpoint: {
            prompt: 'Was passiert, wenn du das Original $I$ und das gespiegelte $I$ unter einem Integral addierst?',
            options: [
              { id: 'a', labelLatex: '2I = \\int_0^{\\frac{\\pi}{2}} 1\\,dx = \\dfrac{\\pi}{2}' },
              { id: 'b', labelLatex: '2I = \\int_0^{\\frac{\\pi}{2}} 2\\,dx = \\pi' },
            ],
            correctOptionId: 'a',
            explanation:
              'Die Zähler addieren sich zu $\\sin^n(x) + \\cos^n(x)$, was sich gegen den identischen Nenner exakt zu $1$ kürzt!',
          },
        },
        {
          id: 's4',
          title: 'Durch $2$ teilen',
          formulaLatex:
            '2I = \\int_0^{\\frac{\\pi}{2}} \\dfrac{\\sin^n(x) + \\cos^n(x)}{\\sin^n(x) + \\cos^n(x)}\\,dx = \\int_0^{\\frac{\\pi}{2}} 1\\,dx = \\dfrac{\\pi}{2} \\implies I = \\dfrac{\\pi}{4}',
          ruleTag: 'Abschluss',
          whyDetail:
            'Unabhängig davon, ob $n = 2$, $n = \\sqrt{5}$ oder $n = 2026$ ist: Die Summe aus Original und Spiegelbild füllt immer exakt das Rechteck der Höhe $1$ und Breite $\\dfrac{\\pi}{2}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Das 2026-Exponenten-Integral in 5 Sekunden',
      recapProblem: 'Gesucht war $\\int_0^{\\frac{\\pi}{2}} \\dfrac{\\sin^{2026}(x)}{\\sin^{2026}(x) + \\cos^{2026}(x)}\\,dx$.',
      solutionStepsLatex: [
        'I + I = \\int_0^{\\frac{\\pi}{2}} \\dfrac{\\sin^{2026}(x) + \\cos^{2026}(x)}{\\sin^{2026}(x) + \\cos^{2026}(x)}\\,dx = \\dfrac{\\pi}{2}',
        'I = \\dfrac{\\pi}{4}',
      ],
      finalAnswer: 'Für jedes reelle $n$ ergibt das Integral exakt $\\dfrac{\\pi}{4}$.',
      takeaway: 'Sobald ein bestimmtes Integral symmetrisch aussieht, teste als Erstes $x \\mapsto a + b - x$ und addiere $I + I$!',
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Exponent n', min: 1, max: 8, step: 1, defaultValue: 6 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'King’s Property mit Wurzeln',
      prompt: 'Berechne $\\int_1^3 \\dfrac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{4 - x}}\\,dx$ mit King’s Property.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '1' },
          { id: 'b', latex: '2' },
          { id: 'c', latex: '\\dfrac{3}{2}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Hier ist $a + b = 1 + 3 = 4$, also spiegele mit $u = 4 - x$!',
      solutionExplanation:
        'Mit $u = 4 - x$ wird $2I = \\int_1^3 \\dfrac{\\sqrt{x} + \\sqrt{4-x}}{\\sqrt{x} + \\sqrt{4-x}}\\,dx = \\int_1^3 1\\,dx = 2$, also $I = 1$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Grenzen von King’s Property',
      prompt: 'Warum funktioniert derselbe $1$-Kürzungstrick NICHT direkt für $\\int_0^{\\pi} \\dfrac{\\sin x}{\\sin x + \\cos x}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil der Nenner $\\sin x + \\cos x$ bei $x = \\dfrac{3\\pi}{4}$ eine Nullstelle (Polstelle) hat!' },
          { id: 'b', text: 'Weil $a + b = \\pi$ ungerade ist' },
          { id: 'c', text: 'Weil $\\sin(\\pi - x) = -\\sin x$ wäre' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe, ob der Nenner im Intervall $[0, \\pi]$ irgendwo $0$ wird (bei $\\tan x = -1$).',
      solutionExplanation:
        'Bei $x = \\dfrac{3\\pi}{4} \\in [0, \\pi]$ ist $\\sin x + \\cos x = 0$, das Integral divergiert dort! Symmetrie-Tricks dürfen niemals über eine nicht-integrierbare Polstelle hinweg blind angewendet werden.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: King’s Property',
      keyTakeaways: [
        'Spiegelung $u = a + b - x$ lässt den Wert jedes konvergenten bestimmten Integrals unverändert.',
        'Addiere $I + I = \\int_a^b (f(x) + f(a+b-x))\\,dx$ und teile am Ende durch $2$.',
      ],
      keyFormulasLatex: [
        { label: 'King’s Property', latex: '\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx' },
      ],
      pitfallWarning:
        'Prüfe immer zuerst, ob der Integrand auf $[a, b]$ überhaupt konvergent ist (keine versteckte Polstelle im Intervall)!',
    },
  ],
};

export const LESSON_TECH_NESTED_FUBINI: Lesson = {
  id: 'tech-nested-fubini',
  courseId: 'tech2',
  moduleId: 'tech-m4-nested-multi',
  order: 1,
  title: 'Nested Integrals (1D $\\to$ 2D & Fubini)',
  subtitle: 'Ein 1D-Integral absichtlich in ein Doppelintegral verwandeln – und durch Tauschen von $dx$ und $dy$ lösen',
  estimatedMinutes: 7,
  concepts: [
    'Faktor oder Differenz als inneres Integral schreiben (1D $\\to$ 2D)',
    'Satz von Fubini: Integrationsreihenfolge $dy\\,dx \\leftrightarrow dx\\,dy$ tauschen',
  ],
  keywords: ['Nested Integral', 'Fubini', 'Doppelintegral', 'ln(x)', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 4',
      title: 'Wie zerstört ein 2D-Umweg den lästigen Nenner in $\\int_0^1 \\dfrac{x^3 - x}{\\ln x}\\,dx$?',
      story:
        'Es klingt völlig verrückt: Warum sollte man ein schweres 1D-Integral noch komplizierter machen, indem man daraus ein **verschachteltes 2D-Integral (Nested Integral)** baut? Weil man im 2D-Rechteck die Schnittrichtung um $90^\\circ$ drehen darf – und dabei verschwindet $\\ln x$ spurlos!',
      question:
        'Bewege den Fubini-Slider von $0$ (vertikal $dy$) auf $1$ (horizontal $dx$): Was passiert mit dem Integranden?',
      animation: {
        scene: 'nested-fubini-2d',
        controls: [
          { id: 'mode', label: 'Fubini-Tausch (0=dy, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 0 },
          { id: 'b', label: 'Obergrenze b', min: 2, max: 5, step: 1, defaultValue: 3 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die 1D $\\to$ 2D-Umschreibung (Nested Integral)',
      explanation:
        'Für jedes feste $x \\in (0, 1)$ ist $\\dfrac{x^b - x^a}{\\ln x}$ nichts anderes als der Hauptsatz angewendet auf $y \\mapsto x^y$! Denn die Ableitung von $x^y$ nach $y$ ist $x^y \\ln x$, also ist umgekehrt $\\int_a^b x^y\\,dy = \\left[\\dfrac{x^y}{\\ln x}\\right]_a^b = \\dfrac{x^b - x^a}{\\ln x}$.',
      formulaLatex:
        '\\int_0^1 \\dfrac{x^b - x^a}{\\ln x}\\,dx = \\int_0^1 \\!\\left(\\int_a^b x^y\\,dy\\right) dx = \\int_a^b \\!\\left(\\int_0^1 x^y\\,dx\\right) dy',
      prerequisites: ['Hauptsatz der Differential- und Integralrechnung', 'Satz von Fubini / Tonelli'],
      patternSignature: {
        clues: [
          'Ein störender Faktor wie $\\dfrac{1}{\\ln x}$, $\\dfrac{1}{x}$ oder $\\arctan(x)$ lässt sich selbst als bestimmtes Integral in einer zweiten Variable $y$ schreiben',
          'Die Potenzdifferenz $x^b - x^a$ über $\\ln x$ schreit förmlich nach $\\int_a^b x^y\\,dy$',
        ],
        firstMoveLatex: '\\dfrac{x^b - x^a}{\\ln x} = \\int_a^b x^y\\,dy \\;\\xrightarrow{\\text{Fubini}}\\int_a^b \\!\\left(\\int_0^1 x^y\\,dx\\right) dy',
        warning:
          'Das Tauschen von $\\int\\int dy\\,dx$ zu $\\int\\int dx\\,dy$ ist nach **Fubini/Tonelli** nur erlaubt, wenn der Integrand entweder nichtnegativ ($\\ge 0$) oder absolut integrierbar ($\\iint |f| < \\infty$) ist!',
      },
      animation: {
        scene: 'nested-fubini-2d',
        controls: [
          { id: 'mode', label: 'Fubini-Tausch (0=dy, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 1 },
          { id: 'b', label: 'Obergrenze b', min: 2, max: 5, step: 1, defaultValue: 3 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung für $\\int_0^1 \\dfrac{x^b - x^a}{\\ln x}\\,dx$ ($0 \\le a < b$)',
      goalLatex:
        '\\int_0^1 \\dfrac{x^b - x^a}{\\ln x}\\,dx = \\ln\\!\\left(\\dfrac{b + 1}{a + 1}\\right)',
      intro: 'Wir verwandeln das 1D-Integral in ein 2D-Rechtecksintegral und drehen die Reihenfolge.',
      steps: [
        {
          id: 's1',
          title: 'Bruch als inneres Integral in $y$ erkennen',
          formulaLatex:
            '\\int_a^b x^y\\,dy = \\left[\\dfrac{x^y}{\\ln x}\\right]_{y=a}^{y=b} = \\dfrac{x^b - x^a}{\\ln x}',
          ruleTag: 'Hauptsatz in $y$',
          whyDetail:
            'Bei festem $x \\in (0,1)$ ist $x^y = e^{y\\ln x}$ eine gewöhnliche Exponentialfunktion in $y$. Ihre Stammfunktion nach $y$ ist $\\dfrac{x^y}{\\ln x}$.',
        },
        {
          id: 's2',
          title: 'Als Nested Integral über das Rechteck $[0,1]\\times[a,b]$ schreiben',
          formulaLatex:
            'I = \\int_0^1 \\!\\left(\\int_a^b x^y\\,dy\\right) dx',
          ruleTag: '1D $\\to$ 2D',
          whyDetail:
            'Jetzt integrieren wir die einfache Funktion $g(x, y) = x^y$ über das feste Rechteck $R = [0,1] \\times [a,b]$.',
        },
        {
          id: 's3',
          title: 'Fubini / Tonelli prüfen und Reihenfolge tauschen',
          formulaLatex:
            'x^y \\ge 0 \\text{ auf } (0,1)\\times[a,b] \\;\\Longrightarrow\\; I = \\int_a^b \\!\\left(\\int_0^1 x^y\\,dx\\right) dy',
          ruleTag: 'Tonelli-Satz',
          whyDetail:
            'Da $x^y \\ge 0$ überall auf dem Rechteck gilt, garantiert der Satz von Tonelli ohne weitere Rechnung, dass wir $dx$ und $dy$ vertauschen dürfen!',
          checkpoint: {
            prompt: 'Was ergibt jetzt das innere Integral $\\int_0^1 x^y\\,dx$ (bei festem $y \\ge 0$)?',
            options: [
              { id: 'a', labelLatex: '\\dfrac{1}{y + 1}' },
              { id: 'b', labelLatex: '\\dfrac{1}{\\ln y}' },
              { id: 'c', labelLatex: 'y + 1' },
            ],
            correctOptionId: 'a',
            explanation:
              'Nach der Potenzregel in $x$ ist $\\int_0^1 x^y\\,dx = \\left[\\dfrac{x^{y+1}}{y+1}\\right]_0^1 = \\dfrac{1}{y+1}$ – der Logarithmus ist komplett verschwunden!',
          },
        },
        {
          id: 's4',
          title: 'Äußeres Integral in $y$ lösen',
          formulaLatex:
            'I = \\int_a^b \\dfrac{1}{y + 1}\\,dy = \\Big[\\ln(y + 1)\\Big]_a^b = \\ln(b + 1) - \\ln(a + 1) = \\ln\\!\\left(\\dfrac{b + 1}{a + 1}\\right)',
          ruleTag: 'Logarithmusgesetz',
          whyDetail:
            'Die Stammfunktion von $\\dfrac{1}{y+1}$ ist $\\ln(y+1)$ (für $y \\ge 0$ ist $y+1 > 0$). Zum Schluss fassen wir die Differenz per $\\ln u - \\ln v = \\ln(u/v)$ zusammen.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Auflösung für $a = 1, b = 3$',
      recapProblem: 'Gesucht war $\\int_0^1 \\dfrac{x^3 - x}{\\ln x}\\,dx$.',
      solutionStepsLatex: [
        '\\int_0^1 \\dfrac{x^3 - x}{\\ln x}\\,dx = \\int_1^3 \\!\\left(\\int_0^1 x^y\\,dx\\right) dy',
        '= \\int_1^3 \\dfrac{1}{y + 1}\\,dy = \\ln\\!\\left(\\dfrac{4}{2}\\right) = \\ln(2)',
      ],
      finalAnswer: 'Das scheinbar unlösbare Integral ergibt exakt $\\ln(2) \\approx 0{,}693$!',
      takeaway: 'Nested Integrals und Feynman-Technik sind Geschwister: Beide schmuggeln eine zweite Variable $y$ ein – Fubini integriert über $y$, Feynman leitet nach $y$ ab.',
      animation: {
        scene: 'nested-fubini-2d',
        controls: [
          { id: 'mode', label: 'Fubini-Tausch (0=dy, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 1 },
          { id: 'b', label: 'Obergrenze b', min: 2, max: 5, step: 1, defaultValue: 3 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Direkte Anwendung',
      prompt: 'Welchen exakten Wert hat $\\int_0^1 \\dfrac{x^7 - x^3}{\\ln x}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\ln(2)' },
          { id: 'b', latex: '\\ln(4)' },
          { id: 'c', latex: '\\ln\\!\\left(\\dfrac{7}{3}\\right)' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $a = 3$ und $b = 7$ in $\\ln\\!\\left(\\dfrac{b+1}{a+1}\\right)$ ein!',
      solutionExplanation: '$\\ln\\!\\left(\\dfrac{7 + 1}{3 + 1}\\right) = \\ln\\!\\left(\\dfrac{8}{4}\\right) = \\ln(2)$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Wann versagt der Fubini-Tausch?',
      prompt: 'Für $\\int_0^1\\int_0^1 \\dfrac{x^2 - y^2}{(x^2 + y^2)^2}\\,dy\\,dx$ ergibt $dy\\,dx$ den Wert $-\\dfrac{\\pi}{4}$, aber $dx\\,dy$ ergibt $+\\dfrac{\\pi}{4}$! Warum durfte man hier NICHT tauschen?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Der Integrand wechselt das Vorzeichen UND $\\iint |f(x,y)|\\,dx\\,dy = \\infty$ (nicht absolut integrierbar)' },
          { id: 'b', text: 'Weil das Gebiet ein Quadrat statt eines Rechtecks ist' },
          { id: 'c', text: 'Weil der Integrand bei $x = 1$ divergiert' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Erinnere dich an die Voraussetzung des Satzes von Fubini: absolute Integrierbarkeit!',
      solutionExplanation:
        'Am Ursprung $(0,0)$ ist die Singularität zu stark: $\\iint_{[0,1]^2} \\left|\\dfrac{x^2-y^2}{(x^2+y^2)^2}\\right|dx\\,dy = \\infty$. Ohne absolute Integrierbarkeit (oder $f \\ge 0$) ist Fubini nicht anwendbar!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Nested Integrals & Fubini',
      keyTakeaways: [
        'Schreibe störende Faktoren ($\dfrac{1}{\\ln x}$, $\\arctan x$, $\\dfrac{1}{x}$) als inneres bestimmtes Integral in einer Hilfsvariable $y$.',
        'Tausche $dy\\,dx \\leftrightarrow dx\\,dy$ per Fubini/Tonelli – prüfe vorher $f \\ge 0$ oder $\\iint |f| < \\infty$.',
      ],
      keyFormulasLatex: [
        { label: 'Parade-Formel', latex: '\\int_0^1 \\dfrac{x^b - x^a}{\\ln x}\\,dx = \\ln\\!\\left(\\dfrac{b+1}{a+1}\\right)' },
      ],
      pitfallWarning:
        'Tausche niemals blind zwei Integrale bei wechselndem Vorzeichen und Singularitäten – das berühmte Gegenbeispiel $\\dfrac{x^2-y^2}{(x^2+y^2)^2}$ beweist, dass dann falsche Vorzeichen entstehen!',
    },
  ],
};

export const LESSON_TECH_FRULLANI: Lesson = {
  id: 'tech-frullani',
  courseId: 'tech3',
  moduleId: 'tech-m5-param-limits',
  order: 2,
  title: 'Das Frullani-Integral',
  subtitle: 'Uneigentliche Differenz-Integrale $\\int_0^{\\infty} \\dfrac{f(ax) - f(bx)}{x}\\,dx$ in einer Zeile lösen',
  estimatedMinutes: 6,
  concepts: [
    'Skalierungs-Differenz als Nested Integral / Grenz-Verschiebung',
    'Frullani-Formel $\\bigl(f(0) - f(\\infty)\\bigr)\\ln\\!\\left(\\dfrac{b}{a}\\right)$',
  ],
  keywords: ['Frullani', 'Uneigentliches Integral', 'Skalierung', 'MIT Integration Bee', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 5',
      title: 'Wie löst man $\\int_0^{\\infty} \\dfrac{e^{-2x} - e^{-5x}}{x}\\,dx$ ohne eine einzige Stammfunktion?',
      story:
        'Weder $\\dfrac{e^{-2x}}{x}$ noch $\\dfrac{e^{-5x}}{x}$ hat eine elementare Stammfunktion – und einzeln divergieren beide Integrale bei $x = 0$ sogar gegen $\\infty$! Doch ihre **Differenz** konvergiert und liefert einen verblüffend schlichten Logarithmus.',
      question:
        'Warum hängt der Wert dieses Integrals nur von den beiden Randwerten $f(0)$ und $f(\\infty)$ sowie dem Verhältnis $\\dfrac{b}{a}$ ab?',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Parameter p', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Der Satz von Frullani',
      explanation:
        'Ist $f$ auf $[0, \\infty)$ stetig (oder stetig differenzierbar) und existiert der Grenzwert $f(\\infty) = \\lim_{x \\to \\infty} f(x)$, dann hebt sich beim Skalieren $u = ax$ vs. $u = bx$ fast der gesamte Integrationsbereich weg – übrig bleiben nur zwei winzige Randstücke bei $0$ und $\\infty$!',
      formulaLatex:
        '\\int_0^{\\infty} \\dfrac{f(ax) - f(bx)}{x}\\,dx = \\bigl(f(0) - f(\\infty)\\bigr)\\ln\\!\\left(\\dfrac{b}{a}\\right) \\qquad (a, b > 0)',
      prerequisites: ['Uneigentliche Integrale', 'Skalierungs-Substitution $u = ax$'],
      patternSignature: {
        clues: [
          'Uneigentliches Integral von $0$ bis $\\infty$ mit $\\dfrac{1}{x}$ als Faktor',
          'Im Zähler steht die Differenz **derselben** Funktion an zwei skalierten Stellen: $f(ax) - f(bx)$',
        ],
        firstMoveLatex: '\\int_{\\varepsilon}^{R} \\dfrac{f(ax) - f(bx)}{x}\\,dx = \\int_{a\\varepsilon}^{b\\varepsilon} \\dfrac{f(u)}{u}\\,du - \\int_{aR}^{bR} \\dfrac{f(u)}{u}\\,du',
        warning:
          'Beide Grenzwerte $f(0)$ und $f(\\infty)$ müssen endlich existieren (oder im verallgemeinerten Sinne ein Mittelwert sein) – und $a, b$ müssen positiv sein!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Beweis des Frullani-Satzes über abgeschnittene Grenzen',
      goalLatex:
        '\\int_0^{\\infty} \\dfrac{f(ax) - f(bx)}{x}\\,dx = \\bigl(f(0) - f(\\infty)\\bigr)\\ln\\!\\left(\\dfrac{b}{a}\\right)',
      intro: 'Der Beweis ist ein Meisterstück aus Skalierung und Teleskop-Kürzung.',
      steps: [
        {
          id: 's1',
          title: 'Auf endliches Intervall $[\\varepsilon, R]$ abschneiden',
          formulaLatex:
            'I(\\varepsilon, R) = \\int_{\\varepsilon}^{R} \\dfrac{f(ax)}{x}\\,dx - \\int_{\\varepsilon}^{R} \\dfrac{f(bx)}{x}\\,dx',
          ruleTag: 'Abschneiden',
          whyDetail:
            'Auf $[\\varepsilon, R]$ mit $0 < \\varepsilon < R < \\infty$ sind beide Integrale einzeln endlich, sodass wir sie trennen dürfen.',
        },
        {
          id: 's2',
          title: 'Skalieren: $u = ax$ links, $u = bx$ rechts',
          formulaLatex:
            'I(\\varepsilon, R) = \\int_{a\\varepsilon}^{aR} \\dfrac{f(u)}{u}\\,du - \\int_{b\\varepsilon}^{bR} \\dfrac{f(u)}{u}\\,du',
          ruleTag: 'Skalierungs-Invarianz',
          whyDetail:
            'Bei $u = ax$ gilt $\\dfrac{dx}{x} = \\dfrac{du/a}{u/a} = \\dfrac{du}{u}$! Der Faktor $a$ kürzt sich aus dem Differential heraus und wandert nur in die Grenzen.',
        },
        {
          id: 's3',
          title: 'Überlappenden Mittelteil $[b\\varepsilon, aR]$ komplett wegkürzen!',
          formulaLatex:
            'I(\\varepsilon, R) = \\int_{a\\varepsilon}^{b\\varepsilon} \\dfrac{f(u)}{u}\\,du - \\int_{aR}^{bR} \\dfrac{f(u)}{u}\\,du',
          ruleTag: 'Teleskop-Kürzung',
          whyDetail:
            'Für kleines $\\varepsilon$ und großes $R$ überlappen sich $[a\\varepsilon, aR]$ und $[b\\varepsilon, bR]$ fast vollständig. Das riesige gemeinsame Mittelstück hebt sich exakt auf!',
          checkpoint: {
            prompt: 'Welchen Wert hat $\\int_{a\\varepsilon}^{b\\varepsilon} \\dfrac{1}{u}\\,du$ (unabhängig von $\\varepsilon$)?',
            options: [
              { id: 'a', labelLatex: '\\ln\\!\\left(\\dfrac{b}{a}\\right)' },
              { id: 'b', labelLatex: '\\varepsilon\\ln\\!\\left(\\dfrac{b}{a}\\right)' },
              { id: 'c', labelLatex: '0' },
            ],
            correctOptionId: 'a',
            explanation:
              '$\\ln(b\\varepsilon) - \\ln(a\\varepsilon) = \\ln\\!\\left(\\dfrac{b\\varepsilon}{a\\varepsilon}\\right) = \\ln\\!\\left(\\dfrac{b}{a}\\right)$ – das $\\varepsilon$ kürzt sich weg!',
          },
        },
        {
          id: 's4',
          title: 'Grenzübergang $\\varepsilon \\to 0^+$ und $R \\to \\infty$',
          formulaLatex:
            '\\lim_{\\varepsilon \\to 0^+} \\int_{a\\varepsilon}^{b\\varepsilon} \\dfrac{f(u)}{u}\\,du = f(0)\\ln\\!\\left(\\dfrac{b}{a}\\right), \\quad \\lim_{R \\to \\infty} \\int_{aR}^{bR} \\dfrac{f(u)}{u}\\,du = f(\\infty)\\ln\\!\\left(\\dfrac{b}{a}\\right)',
          ruleTag: 'Mittelwertsatz',
          whyDetail:
            'Nach dem Mittelwertsatz der Integralrechnung zieht man $f(\\xi_\\varepsilon) \\to f(0)$ bzw. $f(\\xi_R) \\to f(\\infty)$ vor das Integral. Subtrahiert man beide, steht exakt $\\bigl(f(0) - f(\\infty)\\bigr)\\ln\\!\\left(\\dfrac{b}{a}\\right)$ da!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Einzeiler-Lösung für das Einstiegsintegral',
      recapProblem: 'Gesucht war $\\int_0^{\\infty} \\dfrac{e^{-2x} - e^{-5x}}{x}\\,dx$.',
      solutionStepsLatex: [
        'f(t) = e^{-t} \\implies f(0) = 1, \\quad f(\\infty) = 0, \\quad a = 2, \\; b = 5',
        'I = (1 - 0)\\cdot\\ln\\!\\left(\\dfrac{5}{2}\\right) = \\ln\\!\\left(\\dfrac{5}{2}\\right)',
      ],
      finalAnswer: 'Das Integral ergibt exakt $\\ln\\!\\left(\\dfrac{5}{2}\\right)$ – komplett ohne Stammfunktion!',
      takeaway: 'Siehst du $\\int_0^\\infty \\dfrac{f(ax)-f(bx)}{x}\\,dx$? Sofort $(f(0) - f(\\infty))\\ln\\!\\left(\\dfrac{b}{a}\\right)$ ansetzen!',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Parameter p', min: 0.5, max: 2.5, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Frullani mit $\\arctan$',
      prompt: 'Berechne $\\int_0^{\\infty} \\dfrac{\\arctan(3x) - \\arctan(x)}{x}\\,dx$.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{\\pi}{2}\\ln(3)' },
          { id: 'b', latex: '-\\dfrac{\\pi}{2}\\ln(3)' },
          { id: 'c', latex: '\\pi\\ln(3)' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Achte auf das Vorzeichen! Hier ist $a = 3, b = 1$, $f(0) = 0$ und $f(\\infty) = \\dfrac{\\pi}{2}$.',
      solutionExplanation:
        '$(f(0) - f(\\infty))\\ln\\!\\left(\\dfrac{b}{a}\\right) = \\left(0 - \\dfrac{\\pi}{2}\\right)\\ln\\!\\left(\\dfrac{1}{3}\\right) = \\left(-\\dfrac{\\pi}{2}\\right)(-\\ln 3) = +\\dfrac{\\pi}{2}\\ln(3)$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Vorzeichen-Plausibilitätscheck',
      prompt: 'Warum MUSS $\\int_0^{\\infty} \\dfrac{\\arctan(3x) - \\arctan(x)}{x}\\,dx$ positiv sein?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $\\arctan$ streng monoton wächst, also $\\arctan(3x) > \\arctan(x)$ für alle $x > 0$ gilt' },
          { id: 'b', text: 'Weil $3 > 1$ ist und Frullani immer positiv ist' },
          { id: 'c', text: 'Weil $\\ln(3) > 0$ ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Vergleiche den Zähler $\\arctan(3x) - \\arctan(x)$ für jedes $x > 0$.',
      solutionExplanation:
        'Ein überall positiver Integrand hat ein positives Integral. Dieser Vorzeichen-Check rettet dich bei Frullani zuverlässig vor vertauschtem $\\dfrac{b}{a}$ vs. $\\dfrac{a}{b}$!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Frullani-Integral',
      keyTakeaways: [
        '$\\dfrac{dx}{x}$ ist invariant unter Skalierung $u = ax$.',
        'Bei $\\int_0^\\infty \\dfrac{f(ax)-f(bx)}{x}\\,dx$ kürzt sich das ganze Innere weg; es bleibt $(f(0)-f(\\infty))\\ln(b/a)$.',
      ],
      keyFormulasLatex: [
        { label: 'Frullani-Formel', latex: '\\int_0^{\\infty} \\dfrac{f(ax) - f(bx)}{x}\\,dx = \\bigl(f(0) - f(\\infty)\\bigr)\\ln\\!\\left(\\dfrac{b}{a}\\right)' },
      ],
      pitfallWarning:
        'Verwechsle niemals $\\ln\\!\\left(\\dfrac{b}{a}\\right)$ mit $\\ln\\!\\left(\\dfrac{a}{b}\\right)$ – mache am Ende immer den 2-Sekunden-Vorzeichencheck am Integranden!',
    },
  ],
};

export const LESSON_TECH_SERIES_INTEGRAND: Lesson = {
  id: 'tech-series-integrand',
  courseId: 'tech3',
  moduleId: 'tech-m6-series-special',
  order: 3,
  title: 'Reihenentwicklung im Integranden',
  subtitle: 'Wie man $\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx = -\\dfrac{\\pi^2}{6}$ über die geometrische Reihe knackt',
  estimatedMinutes: 7,
  concepts: [
    'Bruch als geometrische Reihe $\\dfrac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n$ entwickeln',
    'Integral und Summe vertauschen $\\to$ gliedweise integrieren (Basel-Summe!)',
  ],
  keywords: ['Reihenentwicklung', 'Geometrische Reihe', 'Basel-Problem', 'pi^2/6', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 5',
      title: 'Wie versteckt sich die berühmte Basel-Summe $-\\dfrac{\\pi^2}{6}$ in $\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx$?',
      story:
        'Keine elementare Technik (weder Substitution noch partiell) löst $\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx$. Doch sobald wir den Nenner $\\dfrac{1}{1-x}$ in eine **unendliche geometrische Reihe** aufklappen, zerfällt das Monster in lauter winzige Standard-Integrale!',
      question:
        'Erhöhe mit dem Slider die Anzahl der Reihenglieder $N$: Wie nähert sich die Fläche dem exakten Wert $-\\dfrac{\\pi^2}{6} \\approx -1{,}645$?',
      animation: {
        scene: 'series-integrand',
        controls: [{ id: 'n', label: 'Terme N', min: 1, max: 12, step: 1, defaultValue: 4 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Reihe reinziehen & gliedweise integrieren',
      explanation:
        'Auf dem Intervall $(0, 1)$ gilt $|x| < 1$, also dürfen wir $\\dfrac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n$ einsetzen. Da alle Summanden $x^n \\ln x \\le 0$ dasselbe Vorzeichen haben, erlaubt der Satz von der monotonen Konvergenz das Vertauschen von Integral und unendlicher Summe!',
      formulaLatex:
        '\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx = \\int_0^1 \\sum_{n=0}^{\\infty} x^n \\ln x\\,dx = \\sum_{n=0}^{\\infty} \\int_0^1 x^n \\ln x\\,dx',
      prerequisites: ['Geometrische Reihe $\\dfrac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n$', 'Partielle Integration von $x^n \\ln x$'],
      patternSignature: {
        clues: [
          'Integrationsgrenzen $[0, 1]$ (oder $[0, r]$ mit $r < 1$) kombiniert mit Faktoren wie $\\dfrac{1}{1 \\pm x}$, $\\dfrac{1}{1 \\pm x^2}$, $\\ln(1 \\pm x)$ oder $e^{-x}$',
          'Gesucht ist ein exakter Wert mit $\\pi^2$, $\\zeta(2)$, $\\zeta(3)$ oder $\\ln(2)$',
        ],
        firstMoveLatex: '\\dfrac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n \\quad (|x| < 1) \\;\\Longrightarrow\\; \\sum_{n=0}^{\\infty} \\int_0^1 x^n \\ln x\\,dx',
        warning:
          'Integral und unendliche Summe dürfen **nicht immer** vertauscht werden! Sicher erlaubt ist es bei gleichmäßiger Konvergenz, bei gleichem Vorzeichen aller Terme (monotone Konvergenz) oder bei $\\sum \\int |f_n| < \\infty$.',
      },
      animation: {
        scene: 'series-integrand',
        controls: [{ id: 'n', label: 'Terme N', min: 1, max: 12, step: 1, defaultValue: 6 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung von $\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx = -\\dfrac{\\pi^2}{6}$',
      goalLatex:
        '\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx = -\\sum_{k=1}^{\\infty} \\dfrac{1}{k^2} = -\\dfrac{\\pi^2}{6}',
      intro: 'Wir berechnen zuerst das Einzelintegral $\\int_0^1 x^n \\ln x\\,dx$ und summieren dann über alle $n$.',
      steps: [
        {
          id: 's1',
          title: 'Geometrische Reihe einsetzen',
          formulaLatex:
            '\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx = \\int_0^1 \\left(\\sum_{n=0}^{\\infty} x^n\\right) \\ln x\\,dx = \\sum_{n=0}^{\\infty} \\int_0^1 x^n \\ln x\\,dx',
          ruleTag: 'Monotone Konvergenz',
          whyDetail:
            'Für $x \\in (0,1)$ ist $x^n > 0$ und $\\ln x < 0$, also ist jeder Term $x^n \\ln x \\le 0$. Weil alle Terme dasselbe Vorzeichen tragen, ist das Vertauschen von $\\int$ und $\\sum$ mathematisch streng gerechtfertigt.',
        },
        {
          id: 's2',
          title: 'Einzelintegral $\\int_0^1 x^n \\ln x\\,dx$ partiell lösen',
          formulaLatex:
            'u = \\ln x, \\; v\' = x^n \\implies \\left[\\dfrac{x^{n+1}}{n+1}\\ln x\\right]_0^1 - \\int_0^1 \\dfrac{x^{n+1}}{n+1}\\cdot\\dfrac{1}{x}\\,dx',
          ruleTag: 'Partielle Integration',
          whyDetail:
            'Am oberen Rand $x = 1$ ist $\\ln(1) = 0$. Am unteren Rand $x \\to 0^+$ gilt nach L’Hôpital $\\lim_{x\\to 0^+} x^{n+1}\\ln x = 0$ (für $n \\ge 0$). Der gesamte Randterm verschwindet!',
          checkpoint: {
            prompt: 'Welchen exakten Wert liefert das verbleibende Integral $-\\dfrac{1}{n+1}\\int_0^1 x^n\\,dx$?',
            options: [
              { id: 'a', labelLatex: '-\\dfrac{1}{(n + 1)^2}' },
              { id: 'b', labelLatex: '-\\dfrac{1}{n + 1}' },
              { id: 'c', labelLatex: '+\\dfrac{1}{(n + 1)^2}' },
            ],
            correctOptionId: 'a',
            explanation:
              '$\\int_0^1 x^n\\,dx = \\dfrac{1}{n+1}$, multipliziert mit $-\\dfrac{1}{n+1}$ ergibt exakt $-\\dfrac{1}{(n+1)^2}$!',
          },
        },
        {
          id: 's3',
          title: 'Index verschieben ($k = n + 1$)',
          formulaLatex:
            '\\sum_{n=0}^{\\infty} \\left(-\\dfrac{1}{(n + 1)^2}\\right) = -\\sum_{k=1}^{\\infty} \\dfrac{1}{k^2}',
          ruleTag: 'Indexshift',
          whyDetail:
            'Läuft $n$ von $0$ bis $\\infty$, so läuft $k = n + 1$ exakt von $1$ bis $\\infty$.',
        },
        {
          id: 's4',
          title: 'Eulers Basel-Resultat einsetzen',
          formulaLatex:
            '-\\sum_{k=1}^{\\infty} \\dfrac{1}{k^2} = -\\dfrac{\\pi^2}{6}',
          ruleTag: 'Basel-Problem',
          whyDetail:
            'Die berühmte Basel-Reihe $\\sum_{k=1}^{\\infty} \\dfrac{1}{k^2} = \\zeta(2) = \\dfrac{\\pi^2}{6}$ schließt die Rechnung auf einen Schlag ab.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Eine Brücke zwischen Integral und Zahlentheorie',
      recapProblem: 'Gesucht war $\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx$.',
      solutionStepsLatex: [
        '\\int_0^1 \\dfrac{\\ln x}{1 - x}\\,dx = \\sum_{n=0}^{\\infty} \\int_0^1 x^n \\ln x\\,dx = -\\sum_{k=1}^{\\infty} \\dfrac{1}{k^2}',
        '= -\\dfrac{\\pi^2}{6} \\approx -1{,}6449',
      ],
      finalAnswer: 'Das Integral über die einfache Kurve $\\dfrac{\\ln x}{1-x}$ ist exakt $-\\dfrac{\\pi^2}{6}$.',
      takeaway: 'Wenn auf $[0, 1]$ ein Bruch $\\dfrac{1}{1 \\pm x}$ auftaucht, denke sofort an die geometrische Reihe!',
      animation: {
        scene: 'series-integrand',
        controls: [{ id: 'n', label: 'Terme N', min: 1, max: 12, step: 1, defaultValue: 10 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Alternierende Variante',
      prompt: 'Welche Reihe entsteht, wenn im Nenner $1 + x$ statt $1 - x$ steht: $\\int_0^1 \\dfrac{\\ln x}{1 + x}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '-\\sum_{k=1}^{\\infty} \\dfrac{(-1)^{k-1}}{k^2} = -\\dfrac{\\pi^2}{12}' },
          { id: 'b', latex: '+\\sum_{k=1}^{\\infty} \\dfrac{1}{k^2} = \\dfrac{\\pi^2}{6}' },
          { id: 'c', latex: '-\\sum_{k=1}^{\\infty} \\dfrac{1}{k} = -\\infty' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Nutze $\\dfrac{1}{1+x} = \\sum_{n=0}^{\\infty} (-1)^n x^n$ für $|x| < 1$.',
      solutionExplanation:
        'Jeder Term bekommt den Faktor $(-1)^n = (-1)^{k-1}$. Die alternierende Basel-Summe ist genau halb so groß wie $\\dfrac{\\pi^2}{6}$, also $-\\dfrac{\\pi^2}{12}$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Konvergenzradius beachten!',
      prompt: 'Warum darfst du $\\dfrac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n$ für $\\int_0^2 \\dfrac{1}{1 + x^2}\\,dx$ NICHT auf dem ganzen Intervall $[0, 2]$ einsetzen?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil die geometrische Reihe für $x > 1$ divergiert (Konvergenzradius $R = 1$)' },
          { id: 'b', text: 'Weil $\\dfrac{1}{1+x^2}$ bei $x = 1$ nicht stetig ist' },
          { id: 'c', text: 'Weil $x^2$ nur gerade Potenzen hat' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Für welche $x$ konvergiert $\\sum (-1)^n x^{2n}$ überhaupt?',
      solutionExplanation:
        'Die Reihe konvergiert nur für $|x| < 1$. Auf $[1, 2]$ müsste man zuerst $x = \\dfrac{1}{t}$ substituieren, um das Intervall zurück auf $[\\frac{1}{2}, 1]$ zu bringen!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Reihen im Integranden',
      keyTakeaways: [
        'Entwickle $\\dfrac{1}{1 \\pm x}$ oder $\\ln(1 \\pm x)$ auf $[0, 1]$ in eine Potenzreihe und integriere gliedweise.',
        'Liefert elegante Verbindungen zu $\\zeta(2) = \\dfrac{\\pi^2}{6}$, $\\zeta(3)$ und *Sophomore’s Dream* $\\int_0^1 x^{-x}\\,dx = \\sum n^{-n}$.',
      ],
      keyFormulasLatex: [
        { label: 'Einzelintegral', latex: '\\int_0^1 x^n \\ln x\\,dx = -\\dfrac{1}{(n+1)^2}' },
        { label: 'Basel-Integral', latex: '\\int_0^1 \\dfrac{\\ln x}{1-x}\\,dx = -\\dfrac{\\pi^2}{6}' },
      ],
      pitfallWarning:
        'Prüfe immer den Konvergenzradius der Reihe auf dem Integrationsintervall UND die Bedingung für das Vertauschen von $\\int$ und $\\sum$!',
    },
  ],
};

export const TECHNIQUES_WAVE1B_LESSONS: Lesson[] = [
  LESSON_TECH_KINGS_PROPERTY,
  LESSON_TECH_NESTED_FUBINI,
  LESSON_TECH_FRULLANI,
  LESSON_TECH_SERIES_INTEGRAND,
];
