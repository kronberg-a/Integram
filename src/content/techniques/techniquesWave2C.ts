import type { Lesson } from '@/types/lesson';

/**
 * Welle 2C – Techniken 3 (3 Lektionen):
 * 1. Gamma- & Beta-Funktion (Γ(n), B(p,q) & Reflexionsformel)
 * 2. Laplace-Transformation als Integrations-Werkzeug
 * 3. Stückweise & nicht-glatte Integrale (|f(x)| & Gaußklammer ⌊x⌋)
 */

export const LESSON_TECH_GAMMA_BETA: Lesson = {
  id: 'tech-gamma-beta',
  courseId: 'tech3',
  moduleId: 'tech-m6-series-special',
  order: 2,
  title: 'Gamma- & Beta-Funktion ($\\Gamma$, $\\mathrm{B}$)',
  subtitle: 'Die Super-Abkürzung für Potenz-Exponential- und Sinus/Kosinus-Integrale: $\\mathrm{B}(p,q) = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$',
  estimatedMinutes: 7,
  concepts: [
    'Eulers Gamma-Funktion $\\Gamma(z) = \\int_0^{\\infty} t^{z-1} e^{-t}\\,dt$ mit $\\Gamma(n+1) = n!$ und $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}$',
    'Beta-Funktion $\\mathrm{B}(p, q) = \\int_0^1 x^{p-1}(1-x)^{q-1}\\,dx = 2\\int_0^{\\frac{\\pi}{2}} \\sin^{2p-1}\\theta\\cos^{2q-1}\\theta\\,d\\theta = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$',
  ],
  keywords: ['Gamma-Funktion', 'Beta-Funktion', 'Fakultät', 'Euler', 'Reflexionsformel', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 3',
      title: 'Wie berechnest du $\\int_0^1 x^4 (1 - x)^3\\,dx$ oder $\\int_0^{\\frac{\\pi}{2}} \\sin^5(x)\\cos^3(x)\\,dx$ in 10 Sekunden?',
      story:
        'Statt $(1 - x)^3$ auszumultiplizieren oder mühsam Potenzen von $\\sin x$ und $\\cos x$ zu reduzieren, haben *Math-Scribbles*-Profis zwei Joker im Ärmel: die **Gamma-Funktion $\\Gamma(z)$** und die **Beta-Funktion $\\mathrm{B}(p, q)$**.',
      question:
        'Wie verwandelt $\\mathrm{B}(p, q) = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$ ein schweres Integral in einen einzigen Fakultäts-Bruch?',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Gamma- & Beta-Funktion als Werkzeugkasten',
      explanation:
        'Die Gamma-Funktion erweitert die Fakultät auf alle positiven reellen Zahlen ($\\Gamma(n) = (n-1)!$, $\\Gamma(\\frac{1}{2}) = \\sqrt{\\pi}$). Die Beta-Funktion verbindet Integrale auf $[0, 1]$, trigonometrische Potenz-Integrale auf $[0, \\frac{\\pi}{2}]$ und uneigentliche Integrale $\\int_0^{\\infty} \\dfrac{t^{p-1}}{(1+t)^{p+q}}\\,dt$ über einen einzigen Bruch aus Gamma-Werten!',
      formulaLatex:
        '\\mathrm{B}(p, q) = \\int_0^1 x^{p-1}(1 - x)^{q-1}\\,dx = \\dfrac{\\Gamma(p)\\,\\Gamma(q)}{\\Gamma(p + q)} \\qquad (p, q > 0)',
      prerequisites: ['Partielle Integration für $\\Gamma(z+1) = z\\Gamma(z)$', 'Gauß-Integral für $\\Gamma(\\frac{1}{2}) = \\sqrt{\\pi}$'],
      patternSignature: {
        clues: [
          'Integral der Form $\\int_0^1 x^a (1 - x)^b\\,dx$ (oft auch nach Substitution $u = x^k$)',
          'Oder $\\int_0^{\\frac{\\pi}{2}} \\sin^m(\\theta)\\cos^n(\\theta)\\,d\\theta = \\dfrac{1}{2}\\mathrm{B}\\!\\left(\\dfrac{m+1}{2}, \\dfrac{n+1}{2}\\right)$',
          'Oder $\\int_0^{\\infty} x^a e^{-bx^c}\\,dx$ (per $t = bx^c$ direkt auf $\\Gamma$ zurückführen!)',
        ],
        firstMoveLatex: '\\int_0^1 x^{p-1}(1-x)^{q-1}\\,dx = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)} = \\dfrac{(p-1)!\\,(q-1)!}{(p+q-1)!}',
        warning:
          'Achte auf die **$-1$-Verschiebung** im Exponenten: Bei $x^4 (1-x)^3$ ist $p = 4 + 1 = 5$ und $q = 3 + 1 = 4$ (nicht $p=4, q=3$)!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung von $\\Gamma(z+1) = z\\Gamma(z)$ & Lösung von $\\int_0^1 x^4(1-x)^3\\,dx$',
      goalLatex:
        '\\int_0^1 x^4 (1 - x)^3\\,dx = \\mathrm{B}(5, 4) = \\dfrac{4!\\,3!}{8!} = \\dfrac{1}{280}',
      intro: 'Wir zeigen zuerst die Funktionalgleichung der Gamma-Funktion und wenden dann die Beta-Formel an.',
      steps: [
        {
          id: 's1',
          title: 'Funktionalgleichung $\\Gamma(z+1) = z\\Gamma(z)$ partiell herleiten',
          formulaLatex:
            '\\Gamma(z + 1) = \\int_0^{\\infty} t^z e^{-t}\\,dt = \\Big[-t^z e^{-t}\\Big]_0^{\\infty} + z\\int_0^{\\infty} t^{z-1} e^{-t}\\,dt = z\\,\\Gamma(z)',
          ruleTag: 'Partielle Integration',
          whyDetail:
            'Für $z > 0$ verschwindet $t^z e^{-t}$ sowohl bei $t = 0$ als auch für $t \\to \\infty$. Zusammen mit $\\Gamma(1) = \\int_0^\\infty e^{-t}\\,dt = 1$ folgt per Induktion $\\Gamma(n+1) = n!$.',
        },
        {
          id: 's2',
          title: 'Parameter $p$ und $q$ für $\\int_0^1 x^4(1-x)^3\\,dx$ ablesen',
          formulaLatex:
            'p - 1 = 4 \\implies p = 5, \\qquad q - 1 = 3 \\implies q = 4',
          ruleTag: 'Exponenten-Shift',
          whyDetail:
            'Immer $+1$ auf beide Exponenten addieren! Damit ist unser Integral exakt $\\mathrm{B}(5, 4)$.',
          checkpoint: {
            prompt: 'Welcher Wert steht im Nenner von $\\mathrm{B}(5, 4) = \\dfrac{\\Gamma(5)\\Gamma(4)}{\\Gamma(5 + 4)}$?',
            options: [
              { id: 'a', labelLatex: '\\Gamma(9) = 8!' },
              { id: 'b', labelLatex: '\\Gamma(9) = 9!' },
              { id: 'c', labelLatex: '\\Gamma(8) = 7!' },
            ],
            correctOptionId: 'a',
            explanation: 'Es gilt $\\Gamma(n) = (n - 1)!$, also ist $\\Gamma(9) = 8!$.',
          },
        },
        {
          id: 's3',
          title: 'Fakultäten kürzen',
          formulaLatex:
            '\\mathrm{B}(5, 4) = \\dfrac{4!\\cdot 3!}{8!} = \\dfrac{6}{8 \\cdot 7 \\cdot 6 \\cdot 5} = \\dfrac{1}{280}',
          ruleTag: 'Kürzen',
          whyDetail:
            'Wir kürzen $4!$ gegen $8! = 8\\cdot 7\\cdot 6\\cdot 5\\cdot 4!$ und danach $3! = 6$ gegen die $6$ im Nenner. Übrig bleibt $\\dfrac{1}{8\\cdot 7\\cdot 5} = \\dfrac{1}{280}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom Polynom-Monster zum 1-Zeilen-Bruch',
      recapProblem: 'Gesucht war $\\int_0^1 x^4 (1 - x)^3\\,dx$ und $\\int_0^{\\frac{\\pi}{2}} \\sin^5(x)\\cos^3(x)\\,dx$.',
      solutionStepsLatex: [
        '\\int_0^1 x^4 (1 - x)^3\\,dx = \\mathrm{B}(5, 4) = \\dfrac{4!\\,3!}{8!} = \\dfrac{1}{280}',
        '\\int_0^{\\frac{\\pi}{2}} \\sin^5 x\\cos^3 x\\,dx = \\dfrac{1}{2}\\mathrm{B}(3, 2) = \\dfrac{1}{2}\\cdot\\dfrac{2!\\,1!}{4!} = \\dfrac{1}{24}',
      ],
      finalAnswer: 'Bonus-Juwel (Eulers Reflexionsformel): $\\Gamma(z)\\Gamma(1-z) = \\dfrac{\\pi}{\\sin(\\pi z)}$ für $0 < z < 1$!',
      takeaway: 'Siehst du $\\int_0^1 x^a(1-x)^b\\,dx$ oder $\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx$? Sofort Beta-Funktion!',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.3 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Beta-Blitzrechnung',
      prompt: 'Was ergibt $\\int_0^{\\frac{\\pi}{2}} \\sin^3(x)\\cos^3(x)\\,dx = \\dfrac{1}{2}\\mathrm{B}(2, 2)$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{1}{12}' },
          { id: 'b', latex: '\\dfrac{1}{6}' },
          { id: 'c', latex: '\\dfrac{1}{24}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Berechne $\\dfrac{1}{2} \\cdot \\dfrac{\\Gamma(2)\\Gamma(2)}{\\Gamma(4)} = \\dfrac{1}{2} \\cdot \\dfrac{1!\\cdot 1!}{3!}$.',
      solutionExplanation: '$\\dfrac{1}{2} \\cdot \\dfrac{1}{6} = \\dfrac{1}{12}$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Polstellen der Gamma-Funktion',
      prompt: 'Für welche Werte von $p$ und $q$ konvergiert das Beta-Integral $\\int_0^1 x^{p-1}(1-x)^{q-1}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Genau für $p > 0$ und $q > 0$' },
          { id: 'b', text: 'Nur für ganze Zahlen $p, q \\ge 1$' },
          { id: 'c', text: 'Für alle reellen $p, q$' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe das $p$-Kriterium bei $x = 0$ ($x^{p-1}$) und bei $x = 1$ ($(1-x)^{q-1}$).',
      solutionExplanation:
        'Am Rand $x = 0$ konvergiert $\\int_0^{\\varepsilon} x^{p-1}\\,dx$ genau für $p - 1 > -1 \\iff p > 0$, und analog am Rand $x = 1$ genau für $q > 0$!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Gamma & Beta',
      keyTakeaways: [
        '$\\Gamma(n) = (n - 1)!$, $\\Gamma(z+1) = z\\Gamma(z)$, $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}$.',
        '$\\mathrm{B}(p, q) = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$ löst Potenz- und Trig-Integrale auf $[0, 1]$ bzw. $[0, \\frac{\\pi}{2}]$ sofort.',
      ],
      keyFormulasLatex: [
        { label: 'Beta-Trig', latex: '\\int_0^{\\frac{\\pi}{2}} \\sin^{2p-1}\\theta\\cos^{2q-1}\\theta\\,d\\theta = \\dfrac{\\Gamma(p)\\Gamma(q)}{2\\Gamma(p+q)}' },
        { label: 'Reflexion', latex: '\\Gamma(z)\\Gamma(1 - z) = \\dfrac{\\pi}{\\sin(\\pi z)}' },
      ],
      pitfallWarning:
        'Denke immer an das $+1$ beim Ablesen von $p, q$ und an das $-1$ bei $\\Gamma(n) = (n - 1)!$.',
    },
  ],
};

export const LESSON_TECH_LAPLACE_INTEGRAL: Lesson = {
  id: 'tech-laplace-integral',
  courseId: 'tech3',
  moduleId: 'tech-m6-series-special',
  order: 3,
  title: 'Laplace-Trick für Integrale',
  subtitle: 'Wie die Dualität $\\int_0^\\infty f(t)\\,g(t)\\,dt = \\int_0^\\infty \\mathcal{L}\\{f\\}(s)\\,\\mathcal{L}^{-1}\\{g\\}(s)\\,ds$ Integrale zerschlägt',
  estimatedMinutes: 6,
  concepts: [
    'Laplace-Transformierte $\\mathcal{L}\\{f\\}(s) = \\int_0^{\\infty} f(t)\\,e^{-st}\\,dt$',
    'Laplace-Dualität: $\\int_0^{\\infty} f(t)\\,\\mathcal{L}\\{h\\}(t)\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,h(s)\\,ds$',
  ],
  keywords: ['Laplace', 'Transformation', 'Dualität', 'Fubini', 'Uneigentliches Integral', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 3',
      title: 'Wie knacken Ingenieure & *Math Scribbles* Integrale wie $\\int_0^{\\infty} \\dfrac{\\sin(t)}{t}\\,dt$ oder $\\int_0^{\\infty} \\dfrac{1 - \\cos t}{t^2}\\,dt$?',
      story:
        'Die **Laplace-Transformation** ist nicht nur für Differentialgleichungen da: Kombiniert mit dem Satz von Fubini liefert sie eine geniale **Dualitäts-Formel**, mit der du den einen Faktor im Integranden laplace-transformierst und den anderen *rücktransformierst*!',
      question:
        'Wie verwandelt diese Dualität das komplizierte Produkt $f(t)\\cdot \\dfrac{1}{t}$ in ein simples rationales Integral?',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Dämpfung s', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.2 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Laplace-Dualitäts-Regel',
      explanation:
        'Schreibt man $g(t) = \\mathcal{L}\\{h\\}(t) = \\int_0^{\\infty} h(s) e^{-ts}\\,ds$ und tauscht die Integrationsreihenfolge von $t$ und $s$, wandert der Faktor $e^{-ts}$ einfach von $h$ zu $f$ hinüber! So entsteht $\\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,h(s)\\,ds$.',
      formulaLatex:
        '\\int_0^{\\infty} f(t)\\,\\mathcal{L}\\{h\\}(t)\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,h(s)\\,ds',
      prerequisites: ['Standard-Laplace-Paare: $\\mathcal{L}\\{1\\} = \\dfrac{1}{s}$, $\\mathcal{L}\\{t\\} = \\dfrac{1}{s^2}$, $\\mathcal{L}\\{\\sin t\\} = \\dfrac{1}{s^2+1}$'],
      patternSignature: {
        clues: [
          'Integral von $0$ bis $\\infty$ über ein Produkt aus einer Trig-/Exp-Funktion $f(t)$ und einer Potenz $\\dfrac{1}{t}$ oder $\\dfrac{1}{t^2}$',
          'Spezialfall $h(s) = 1 \\implies \\mathcal{L}\\{1\\}(t) = \\dfrac{1}{t}$ liefert $\\int_0^{\\infty} \\dfrac{f(t)}{t}\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,ds$!',
        ],
        firstMoveLatex: '\\int_0^{\\infty} \\dfrac{f(t)}{t}\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,ds',
        warning:
          'Die Dualitätsformel ist ein Fubini-Tausch – sie gilt nur, wenn die Integrale konvergieren (bei $t = 0$ muss $\\dfrac{f(t)}{t}$ endlich bleiben, also $f(0) = 0$)!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lösung von $\\int_0^{\\infty} \\dfrac{1 - \\cos(t)}{t^2}\\,dt$ via Laplace-Dualität',
      goalLatex:
        '\\int_0^{\\infty} \\dfrac{1 - \\cos(t)}{t^2}\\,dt = \\dfrac{\\pi}{2}',
      intro: 'Wir nutzen $\\mathcal{L}\\{s\\}(t) = \\dfrac{1}{t^2}$ und schlagen das Integral in drei Zeilen.',
      steps: [
        {
          id: 's1',
          title: '$\\dfrac{1}{t^2}$ als Laplace-Transformierte von $h(s) = s$ erkennen',
          formulaLatex:
            '\\mathcal{L}\\{s\\}(t) = \\int_0^{\\infty} s\\,e^{-ts}\\,ds = \\dfrac{1}{t^2}',
          ruleTag: 'Laplace-Paar',
          whyDetail:
            'Aus $\\mathcal{L}\\{s^n\\}(t) = \\dfrac{n!}{t^{n+1}}$ folgt für $n = 1$ sofort $\\mathcal{L}\\{s\\}(t) = \\dfrac{1}{t^2}$.',
        },
        {
          id: 's2',
          title: 'Laplace-Transformierte von $f(t) = 1 - \\cos(t)$ einsetzen',
          formulaLatex:
            '\\mathcal{L}\\{1 - \\cos t\\}(s) = \\dfrac{1}{s} - \\dfrac{s}{s^2 + 1} = \\dfrac{(s^2 + 1) - s^2}{s(s^2 + 1)} = \\dfrac{1}{s(s^2 + 1)}',
          ruleTag: 'Standard-Tabelle',
          whyDetail:
            'Wir ziehen die beiden bekannten Transformierten $\\mathcal{L}\\{1\\} = \\dfrac{1}{s}$ und $\\mathcal{L}\\{\\cos t\\} = \\dfrac{s}{s^2+1}$ auf einen gemeinsamen Bruch.',
          checkpoint: {
            prompt: 'Was passiert, wenn du jetzt $\\mathcal{L}\\{f\\}(s)$ mit $h(s) = s$ multiplizierst?',
            options: [
              { id: 'a', labelLatex: '\\dfrac{1}{s(s^2 + 1)} \\cdot s = \\dfrac{1}{s^2 + 1}' },
              { id: 'b', labelLatex: '\\dfrac{s^2}{s^2 + 1}' },
            ],
            correctOptionId: 'a',
            explanation: 'Das $s$ kürzt sich perfekt heraus – übrig bleibt das elementare Integral $\\int_0^\\infty \\dfrac{1}{s^2+1}\\,ds$!',
          },
        },
        {
          id: 's3',
          title: 'Dualitäts-Integral auswerten',
          formulaLatex:
            '\\int_0^{\\infty} \\dfrac{1 - \\cos t}{t^2}\\,dt = \\int_0^{\\infty} \\dfrac{1}{s^2 + 1}\\,ds = \\Big[\\arctan(s)\\Big]_0^{\\infty} = \\dfrac{\\pi}{2}',
          ruleTag: 'Arctan-Abschluss',
          whyDetail:
            'Ohne ein einziges Mal partiell zu integrieren, fällt der exakte Wert $\\dfrac{\\pi}{2}$ heraus!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Elegante Dualität statt schwerer Rechnung',
      recapProblem: 'Gesucht war $\\int_0^{\\infty} \\dfrac{1 - \\cos(t)}{t^2}\\,dt$.',
      solutionStepsLatex: [
        '\\int_0^{\\infty} \\dfrac{1 - \\cos t}{t^2}\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{1 - \\cos t\\}(s) \\cdot s\\,ds',
        '= \\int_0^{\\infty} \\dfrac{1}{s^2 + 1}\\,ds = \\dfrac{\\pi}{2}',
      ],
      finalAnswer: 'Mit nur 4 Standard-Laplace-Paaren knackst du Dutzende uneigentliche Integrale aus der Physik und aus Integration Bees.',
      takeaway: 'Merke das Power-Gesetz: $\\int_0^{\\infty} \\dfrac{f(t)}{t}\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,ds$!',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Dämpfung s', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.8 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Laplace-Abkürzung für $\\int_0^\\infty \\frac{\\sin(at)}{t}\\,dt$',
      prompt: 'Nutze $\\mathcal{L}\\{\\sin(at)\\}(s) = \\dfrac{a}{s^2 + a^2}$ ($a > 0$), um $\\int_0^{\\infty} \\dfrac{\\sin(at)}{t}\\,dt$ zu berechnen.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{\\pi}{2}' },
          { id: 'b', latex: 'a\\cdot\\dfrac{\\pi}{2}' },
          { id: 'c', latex: '\\dfrac{\\pi}{2a}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Berechne $\\int_0^{\\infty} \\dfrac{a}{s^2 + a^2}\\,ds = \\left[\\arctan\\!\\left(\\dfrac{s}{a}\\right)\\right]_0^{\\infty}$.',
      solutionExplanation: 'Der Faktor $a$ kürzt sich bei der Substitution $u = s/a$ heraus – für JEDES $a > 0$ ist der Wert $\\dfrac{\\pi}{2}$!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Divergenz bei $f(0) \\neq 0$',
      prompt: 'Warum liefert $\\int_0^{\\infty} \\dfrac{\\cos(t)}{t}\\,dt$ KEINEN endlichen Wert, obwohl $\\mathcal{L}\\{\\cos t\\}(s) = \\dfrac{s}{s^2+1}$ existiert?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $\\cos(0) = 1 \\neq 0$ ist, divergiert $\\dfrac{\\cos t}{t} \\approx \\dfrac{1}{t}$ bei $t = 0$ (und auch $\\int_0^\\infty \\dfrac{s}{s^2+1}\\,ds = \\infty$)' },
          { id: 'b', text: 'Weil $\\cos(t)$ negativ werden kann' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe $\\int_0^{\\infty} \\dfrac{s}{s^2+1}\\,ds = \\left[\\dfrac{1}{2}\\ln(s^2+1)\\right]_0^{\\infty}$.',
      solutionExplanation: 'Beide Seiten divergieren logarithmisch gegen $\\infty$ – die Dualitätsregel entlarvt die Divergenz sofort!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Laplace-Trick',
      keyTakeaways: [
        'Dualität: $\\int_0^{\\infty} f(t)\\,\\mathcal{L}\\{h\\}(t)\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,h(s)\\,ds$.',
        'Spezialfall $\\mathcal{L}\\{1\\} = \\dfrac{1}{t}$: $\\int_0^{\\infty} \\dfrac{f(t)}{t}\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,ds$.',
      ],
      keyFormulasLatex: [
        { label: 'Laplace-Regel', latex: '\\int_0^{\\infty} \\dfrac{f(t)}{t}\\,dt = \\int_0^{\\infty} \\mathcal{L}\\{f\\}(s)\\,ds' },
      ],
      pitfallWarning:
        'Prüfe immer das Verhalten an $t = 0$: Für $\\int_0^{\\infty} \\dfrac{f(t)}{t}\\,dt$ muss $f(0) = 0$ gelten!',
    },
  ],
};

export const LESSON_TECH_PIECEWISE_FLOOR: Lesson = {
  id: 'tech-piecewise-floor',
  courseId: 'tech3',
  moduleId: 'tech-m5-param-limits',
  order: 3,
  title: 'Stückweise Integrale ($|f(x)|$ & $\\lfloor x \\rfloor$)',
  subtitle: 'Wie man Beträge, Sprungfunktionen und die Gaußklammer $\\lfloor x \\rfloor$ sauber in Summen zerlegt',
  estimatedMinutes: 6,
  concepts: [
    'Nullstellen-Aufspaltung für Beträge $|f(x)|$',
    'Gaußklammer-Zerlegung: $\\int_0^n \\lfloor x \\rfloor\\,dx = \\sum_{k=0}^{n-1} k = \\dfrac{n(n-1)}{2}$',
  ],
  keywords: ['Gaußklammer', 'Floor', 'Betrag', 'Stückweise', 'Summe', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 3',
      title: 'Wie integriert man $\\int_0^4 x \\cdot \\lfloor x \\rfloor\\,dx$, wenn $\\lfloor x \\rfloor$ überall Sprünge hat?',
      story:
        'In Wettbewerben (und bei *Math Scribbles*) tauchen regelmäßig Integrale mit der **Abrundungsfunktion $\\lfloor x \\rfloor$** (Gaußklammer) oder mit Beträgen $|f(x)|$ auf. Der Schlüssel ist einfach: **Auf jedem Intervall $[k, k+1)$ ist $\\lfloor x \\rfloor = k$ eine stinknormale Konstante!**',
      question:
        'Wie verwandelt das Aufspalten an den Sprungstellen jedes Gaußklammer-Integral in eine einfache endliche Summe?',
      animation: {
        scene: 'riemann-sum',
        controls: [{ id: 'n', label: 'Stufen n', min: 2, max: 12, step: 1, defaultValue: 4 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Intervall-Zerlegung an Sprung- und Knickstellen',
      explanation:
        'Eine endliche Zahl von Sprungstellen ändert das Riemann-Integral nicht. Deshalb zerlegen wir $[0, n]$ in die Einheitsintervalle $[k, k+1]$ (für $k = 0, 1, \\dots, n-1$), ersetzen $\\lfloor x \\rfloor$ dort durch die feste ganze Zahl $k$ und summieren am Ende!',
      formulaLatex:
        '\\int_0^n f(x)\\,\\lfloor x \\rfloor\\,dx = \\sum_{k=0}^{n-1} k \\int_k^{k+1} f(x)\\,dx',
      prerequisites: ['Additivität des Integrals $\\int_a^c = \\int_a^b + \\int_b^c$', 'Gaußsche Summenformel'],
      patternSignature: {
        clues: [
          'Integrand enthält die Gaußklammer $\\lfloor x \\rfloor$, den Nachkomma-Anteil $\\{x\\} = x - \\lfloor x \\rfloor$ oder Beträge $|f(x)|$',
          'Bei Beträgen $|f(x)|$: zuerst alle Vorzeichenwechsel ($f(x) = 0$) bestimmen und auf jedem Teilintervall das Vorzeichen festlegen',
        ],
        firstMoveLatex: '\\int_0^n = \\sum_{k=0}^{n-1} \\int_k^{k+1}, \\qquad \\text{dort gilt } \\lfloor x \\rfloor = k \\text{ (konstant!)}',
        warning:
          'Wenn die Obergrenze $b$ **keine ganze Zahl** ist (z. B. $b = 3{,}5$), musst du das letzte Reststück $\\int_3^{3{,}5} 3\\,f(x)\\,dx$ separat addieren!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Berechnung von $\\int_0^4 x \\cdot \\lfloor x \\rfloor\\,dx$',
      goalLatex:
        '\\int_0^4 x \\cdot \\lfloor x \\rfloor\\,dx = 17',
      intro: 'Wir zerlegen $[0, 4]$ in die 4 Einheitsintervalle und ziehen $k$ aus jedem Teilintegral heraus.',
      steps: [
        {
          id: 's1',
          title: 'In 4 Einheitsintervalle $[k, k+1]$ aufspalten',
          formulaLatex:
            '\\int_0^4 x\\,\\lfloor x \\rfloor\\,dx = \\sum_{k=0}^{3} k \\int_k^{k+1} x\\,dx',
          ruleTag: 'Intervall-Zerlegung',
          whyDetail:
            'Auf $[0, 1)$ ist $\\lfloor x \\rfloor = 0$, auf $[1, 2)$ ist $\\lfloor x \\rfloor = 1$, auf $[2, 3)$ ist es $2$ und auf $[3, 4)$ ist es $3$. Die einzelnen Randpunkte haben Breite $0$ und tragen nichts zur Fläche bei.',
        },
        {
          id: 's2',
          title: 'Das Teilintegral $\\int_k^{k+1} x\\,dx$ allgemein ausrechnen',
          formulaLatex:
            '\\int_k^{k+1} x\\,dx = \\left[\\dfrac{x^2}{2}\\right]_k^{k+1} = \\dfrac{(k+1)^2 - k^2}{2} = \\dfrac{2k + 1}{2}',
          ruleTag: 'Hauptsatz',
          whyDetail:
            'Wegen $(k+1)^2 - k^2 = (k^2 + 2k + 1) - k^2 = 2k + 1$ ist die Fläche auf $[k, k+1]$ exakt $k + \\dfrac{1}{2}$.',
          checkpoint: {
            prompt: 'Welchen Beitrag liefert das Teilintervall $[2, 3]$ (also $k = 2$)?',
            options: [
              { id: 'a', labelLatex: '2 \\cdot \\dfrac{2(2) + 1}{2} = 5' },
              { id: 'b', labelLatex: '2 \\cdot \\dfrac{3}{2} = 3' },
              { id: 'c', labelLatex: '3 \\cdot \\dfrac{5}{2} = \\dfrac{15}{2}' },
            ],
            correctOptionId: 'a',
            explanation: 'Für $k = 2$ ist $k \\cdot \\dfrac{2k+1}{2} = 2 \\cdot \\dfrac{5}{2} = 5$.',
          },
        },
        {
          id: 's3',
          title: 'Alle 4 Beiträge summieren',
          formulaLatex:
            '0 \\cdot \\dfrac{1}{2} + 1 \\cdot \\dfrac{3}{2} + 2 \\cdot \\dfrac{5}{2} + 3 \\cdot \\dfrac{7}{2} = 0 + \\dfrac{3}{2} + \\dfrac{10}{2} + \\dfrac{21}{2} = \\dfrac{34}{2} = 17',
          ruleTag: 'Summe',
          whyDetail:
            'Ohne einen einzigen Trick im Nebel erhalten wir exakt $17$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom Sprung-Integral zur sauberen Summe',
      recapProblem: 'Gesucht war $\\int_0^4 x \\cdot \\lfloor x \\rfloor\\,dx$.',
      solutionStepsLatex: [
        '\\sum_{k=0}^{3} k \\cdot \\dfrac{2k + 1}{2} = \\dfrac{0 + 3 + 10 + 21}{2} = 17',
      ],
      finalAnswer: 'Das Integral ergibt exakt $17$.',
      takeaway: 'Bei $\\lfloor x \\rfloor$, $\\{x\\}$ oder $|f(x)|$: niemals raten – immer an Sprung- und Nullstellen aufspalten!',
      animation: {
        scene: 'riemann-sum',
        controls: [{ id: 'n', label: 'Stufen n', min: 2, max: 12, step: 1, defaultValue: 6 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Nachkomma-Anteil $\\{x\\} = x - \\lfloor x \\rfloor$',
      prompt: 'Berechne $\\int_0^5 \\{x\\}\\,dx$, wobei $\\{x\\} = x - \\lfloor x \\rfloor$ die Sägezahn-Funktion ist.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{5}{2}' },
          { id: 'b', latex: '5' },
          { id: 'c', latex: '\\dfrac{25}{2}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Auf jedem der $5$ Einheitsintervalle ist $\\{x\\}$ ein identisches Dreieck mit Grundseite $1$ und Höhe $1$!',
      solutionExplanation:
        'Jedes Dreieck hat die Fläche $\\dfrac{1}{2}$, also ergibt die Summe über $5$ Intervalle $5 \\cdot \\dfrac{1}{2} = \\dfrac{5}{2}$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Betrags-Falle',
      prompt: 'Warum ergibt $\\int_{-2}^{2} |x|\\,dx = 4$ und NICHT $0$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $|x| = -x$ auf $[-2, 0]$ und $|x| = +x$ auf $[0, 2]$ gilt – beide Flächen sind positiv ($2 + 2 = 4$)' },
          { id: 'b', text: 'Weil $|x|$ ungerade ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Spalte an der Knickstelle $x = 0$ auf!',
      solutionExplanation:
        'Die Stammfunktion $\\dfrac{x^2}{2}$ gilt nur für $x \\ge 0$; für $x < 0$ ist $|x| = -x$, also $\\int_{-2}^0 (-x)\\,dx = +2$.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Stückweise Integrale',
      keyTakeaways: [
        'Gaußklammer $\\lfloor x \\rfloor$: an allen ganzen Zahlen $k$ aufspalten, dort ist $\\lfloor x \\rfloor = k$ konstant.',
        'Betrag $|f(x)|$: an allen Nullstellen von $f$ aufspalten und das jeweilige Vorzeichen setzen.',
      ],
      keyFormulasLatex: [
        { label: 'Treppen-Summe', latex: '\\int_0^n \\lfloor x \\rfloor\\,dx = \\dfrac{n(n - 1)}{2}' },
      ],
      pitfallWarning:
        'Bei $\\lfloor x^2 \\rfloor$ liegen die Sprünge NICHT bei $1, 2, 3$, sondern bei $x = \\sqrt{1}, \\sqrt{2}, \\sqrt{3}, \\dots$!',
    },
  ],
};

export const TECHNIQUES_WAVE2C_LESSONS: Lesson[] = [
  LESSON_TECH_GAMMA_BETA,
  LESSON_TECH_LAPLACE_INTEGRAL,
  LESSON_TECH_PIECEWISE_FLOOR,
];
