import type { Lesson } from '@/types/lesson';

/**
 * Welle 2A – Techniken 1 (3 Lektionen):
 * 1. Heaviside Cover-Up-Methode
 * 2. Umkehrfunktions-Integral (Laisant-Formel)
 * 3. Hyperbolische & Euler-Substitution
 */

export const LESSON_TECH_HEAVISIDE: Lesson = {
  id: 'tech-heaviside-coverup',
  courseId: 'tech1',
  moduleId: 'tech-m1-basics',
  order: 6,
  title: 'Heaviside Cover-Up-Methode',
  subtitle: 'Partialbruch-Koeffizienten im Kopf ablesen – ganz ohne Gleichungssystem!',
  estimatedMinutes: 5,
  concepts: [
    'Zuhalte-Methode (Cover-Up) für einfache Linearfaktoren',
    'Grenzwert-Begründung: $\\lim_{x \\to r_k} (x - r_k) \\cdot R(x) = A_k$',
  ],
  keywords: ['Heaviside', 'Cover-Up', 'Partialbruchzerlegung', 'Zuhaltemethode', 'MIT Integration Bee'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 1',
      title: 'Wie zerlegst du $\\dfrac{5x + 1}{(x - 1)(x + 2)(x - 3)}$ in 10 Sekunden ohne LGS?',
      story:
        'Bei drei Linearfaktoren im Nenner dauert der klassische Koeffizientenvergleich mit einem $3\\times 3$-Gleichungssystem mehrere Minuten. Oliver Heaviside zeigte einen genialen 1-Finger-Trick: **Halte den gewünschten Faktor im Nenner zu** und setze seine Nullstelle ein!',
      question:
        'Warum liefert einfaches Zuhalten und Einsetzen sofort die exakten Zähler $A, B, C$?',
      animation: {
        scene: 'antiderivative-family',
        controls: [{ id: 'c', label: 'Konstante C', min: -2, max: 2, step: 0.2, defaultValue: 0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Heaviside-Zuhaltemethode',
      explanation:
        'Hat der Nenner paarweise verschiedene reelle Nullstellen $r_1, r_2, \\dots, r_n$, multiplizieren wir die gesamte Zerlegung mit $(x - r_k)$ und lassen $x \\to r_k$ laufen. Alle anderen Terme erhalten den Faktor $(r_k - r_k) = 0$ und verschwinden komplett – übrig bleibt exakt $A_k$!',
      formulaLatex:
        '\\dfrac{P(x)}{(x - r_1)(x - r_2)\\cdots(x - r_n)} = \\sum_{k=1}^{n} \\dfrac{A_k}{x - r_k} \\;\\Longrightarrow\\; A_k = \\left.\\dfrac{P(x)}{\\prod_{j \\neq k}(x - r_j)}\\right|_{x = r_k}',
      prerequisites: ['Echt gebrochenrational ($\\deg P < \\deg Q$)', 'Einfache Nullstellen $r_k$'],
      patternSignature: {
        clues: [
          'Rationale Funktion mit **einfachen** (nicht doppelten!) Linearfaktoren im Nenner',
          'Zählergrad ist streng kleiner als Nennergrad ($\\deg P < \\deg Q$)',
        ],
        firstMoveLatex: 'A_k = \\text{Faktor } (x - r_k) \\text{ im Nenner zuhalten und } x = r_k \\text{ einsetzen}',
        warning:
          'Bei **mehrfachen** Nullstellen wie $(x - 1)^2$ liefert Cover-Up direkt nur den Koeffizienten der **höchsten** Potenz $\\dfrac{A}{(x-1)^2}$, nicht den von $\\dfrac{B}{x-1}$!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Blitz-Zerlegung von $\\dfrac{5x + 1}{(x - 1)(x + 2)(x - 3)}$',
      goalLatex:
        '\\dfrac{5x + 1}{(x - 1)(x + 2)(x - 3)} = -\\dfrac{1}{x - 1} - \\dfrac{3}{5(x + 2)} + \\dfrac{8}{5(x - 3)}',
      intro: 'Wir lesen $A, B, C$ einzeln in je einer Zeile ab.',
      steps: [
        {
          id: 's1',
          title: 'Ansatz mit drei einfachen Linearfaktoren',
          formulaLatex:
            '\\dfrac{5x + 1}{(x - 1)(x + 2)(x - 3)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 2} + \\dfrac{C}{x - 3}',
          ruleTag: 'Ansatz',
          whyDetail:
            'Der Zähler hat Grad $1$, der Nenner Grad $3$ mit drei verschiedenen Nullstellen $1, -2, 3$. Also ist Cover-Up für alle drei Koeffizienten zulässig.',
        },
        {
          id: 's2',
          title: '$A$ finden: $(x - 1)$ zuhalten und $x = 1$ einsetzen',
          formulaLatex:
            'A = \\dfrac{5(1) + 1}{(1 + 2)(1 - 3)} = \\dfrac{6}{3 \\cdot (-2)} = -1',
          ruleTag: 'Cover-Up bei $x=1$',
          whyDetail:
            'Multiplizieren wir die Gleichung mit $(x - 1)$, steht rechts $A + (x-1)\\bigl(\\frac{B}{x+2} + \\frac{C}{x-3}\\bigr)$. Bei $x = 1$ fällt alles außer $A$ weg!',
        },
        {
          id: 's3',
          title: '$B$ finden: $(x + 2)$ zuhalten und $x = -2$ einsetzen',
          formulaLatex:
            'B = \\dfrac{5(-2) + 1}{(-2 - 1)(-2 - 3)} = \\dfrac{-9}{(-3)\\cdot(-5)} = -\\dfrac{9}{15} = -\\dfrac{3}{5}',
          ruleTag: 'Cover-Up bei $x=-2$',
          whyDetail:
            'Einsetzen von $x = -2$ in den Restbruch liefert sofort $-\\dfrac{9}{15} = -\\dfrac{3}{5}$ ohne jede Matrix oder Gleichung.',
          checkpoint: {
            prompt: 'Welchen Wert liefert Cover-Up für $C$ bei $x = 3$ (Faktor $(x - 3)$ zuhalten)?',
            options: [
              { id: 'a', labelLatex: 'C = \\dfrac{5(3)+1}{(3-1)(3+2)} = \\dfrac{16}{10} = \\dfrac{8}{5}' },
              { id: 'b', labelLatex: 'C = \\dfrac{16}{5}' },
              { id: 'c', labelLatex: 'C = -\\dfrac{8}{5}' },
            ],
            correctOptionId: 'a',
            explanation: 'Zähler: $5\\cdot 3 + 1 = 16$, Nenner: $(3 - 1)(3 + 2) = 2 \\cdot 5 = 10$, gekürzt $\\dfrac{8}{5}$.',
          },
        },
        {
          id: 's4',
          title: 'Direkt gliedweise integrieren',
          formulaLatex:
            '\\int \\dfrac{5x + 1}{(x-1)(x+2)(x-3)}\\,dx = -\\ln|x - 1| - \\dfrac{3}{5}\\ln|x + 2| + \\dfrac{8}{5}\\ln|x - 3| + C',
          ruleTag: 'Grundintegrale',
          whyDetail:
            'Jeder einfache Partialbruch $\\dfrac{A_k}{x - r_k}$ integriert sofort zu $A_k \\ln|x - r_k|$. Fertig in unter 30 Sekunden!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: '3×3-Gleichungssystem komplett gespart',
      recapProblem: 'Gesucht war die Zerlegung von $\\dfrac{5x + 1}{(x - 1)(x + 2)(x - 3)}$.',
      solutionStepsLatex: [
        'A = -1, \\quad B = -\\dfrac{3}{5}, \\quad C = \\dfrac{8}{5}',
        '\\int = -\\ln|x-1| - \\dfrac{3}{5}\\ln|x+2| + \\dfrac{8}{5}\\ln|x-3| + C',
      ],
      finalAnswer: 'Heaviside Cover-Up macht aus 5 Minuten Algebra 3 Kopfrechnungen.',
      takeaway: 'Faktor zuhalten $\\to$ Nullstelle einsetzen $\\to$ fertig!',
      animation: {
        scene: 'antiderivative-family',
        controls: [{ id: 'c', label: 'Konstante C', min: -2, max: 2, step: 0.2, defaultValue: 0.6 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Cover-Up im Kopf',
      prompt: 'Bestimme $A$ in $\\dfrac{1}{(x - 2)(x + 3)} = \\dfrac{A}{x - 2} + \\dfrac{B}{x + 3}$.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'A = \\dfrac{1}{5}' },
          { id: 'b', latex: 'A = -\\dfrac{1}{5}' },
          { id: 'c', latex: 'A = \\dfrac{1}{6}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Halte $(x - 2)$ zu und setze $x = 2$ in $\\dfrac{1}{x + 3}$ ein.',
      solutionExplanation: '$A = \\dfrac{1}{2 + 3} = \\dfrac{1}{5}$ (und analog $B = \\dfrac{1}{-3 - 2} = -\\dfrac{1}{5}$).',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Wann scheitert naives Cover-Up?',
      prompt: 'Warum darfst du bei $\\dfrac{x^2 + 1}{(x - 1)(x + 1)}$ NICHT sofort Cover-Up für $\\dfrac{A}{x-1} + \\dfrac{B}{x+1}$ anwenden?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil Zählergrad ($2$) nicht streng kleiner als Nennergrad ($2$) ist – zuerst Polynomdivision nötig!' },
          { id: 'b', text: 'Weil $x^2 + 1$ keine reellen Nullstellen hat' },
          { id: 'c', text: 'Weil $(x-1)(x+1) = x^2 - 1$ gerade ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Vergleiche den Grad von $x^2 + 1$ mit dem Grad von $(x - 1)(x + 1) = x^2 - 1$.',
      solutionExplanation:
        'Zuerst schreiben wir $\\dfrac{x^2 + 1}{x^2 - 1} = 1 + \\dfrac{2}{(x-1)(x+1)}$. Auf den echt gebrochenen Rest $\\dfrac{2}{(x-1)(x+1)}$ klappt Cover-Up sofort ($A = 1, B = -1$)!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Heaviside Cover-Up',
      keyTakeaways: [
        'Voraussetzung: echt gebrochenrational ($\\deg P < \\deg Q$) und einfache Linearfaktoren.',
        'Faktor $(x - r_k)$ zuhalten und $x = r_k$ einsetzen liefert $A_k$ sofort.',
      ],
      keyFormulasLatex: [
        { label: 'Cover-Up', latex: 'A_k = \\lim_{x \\to r_k} (x - r_k)\\,R(x)' },
      ],
      pitfallWarning:
        'Vergiss niemals die Polynomdivision, wenn $\\deg P \\ge \\deg Q$ ist – sonst fehlt der ganze Polynom-Anteil!',
    },
  ],
};

export const LESSON_TECH_LAISANT_INVERSE: Lesson = {
  id: 'tech-laisant-inverse',
  courseId: 'tech1',
  moduleId: 'tech-m1-basics',
  order: 7,
  title: 'Umkehrfunktions-Integral (Laisant)',
  subtitle: 'Wie man $\\int f^{-1}(x)\\,dx$ geometrisch als Rechteck minus Fläche unter $f$ löst',
  estimatedMinutes: 6,
  concepts: [
    'Geometrische Komplementärfläche: $\\int_0^{f(a)} f^{-1}(y)\\,dy = a\\,f(a) - \\int_0^a f(x)\\,dx$',
    'Laisant-Formel: $\\int f^{-1}(x)\\,dx = x\\,f^{-1}(x) - F\\bigl(f^{-1}(x)\\bigr) + C$',
  ],
  keywords: ['Laisant', 'Umkehrfunktion', 'Inverse', 'Geometrie', 'arctan', 'arcsin', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 1',
      title: 'Wie integriert man $f^{-1}(x)$ (z. B. $\\ln x$, $\\arcsin x$, $\\arctan x$) ohne Tricks zu raten?',
      story:
        'Statt für jede Umkehrfunktion ($\\ln x$, $\\arcsin x$, $\\arctan x$, $\\sqrt{x}$) eine neue Technik auswendig zu lernen, gibt es **eine einzige geometrische Formel** von Charles-Ange Laisant: Die Fläche unter $f^{-1}$ ergänzt die Fläche unter $f$ exakt zu einem Rechteck!',
      question:
        'Bewege den Slider für $a$: Wie hängen die orange Fläche ($\\int f^{-1}$) und die blaue Fläche ($\\int f$) mit dem Rechteck $a \\cdot f(a)$ zusammen?',
      animation: {
        scene: 'laisant-inverse-area',
        controls: [{ id: 'a', label: 'Grenze a', min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Laisant-Formel für Umkehrfunktionen',
      explanation:
        'Ist $F$ eine bekannte Stammfunktion von $f$ (also $F\' = f$), dann liefert die Substitution $x = f(u)$ kombiniert mit partieller Integration sofort die Stammfunktion von $f^{-1}(x)$ – komplett ohne Raten!',
      formulaLatex:
        '\\int f^{-1}(x)\\,dx = x\\,f^{-1}(x) - F\\!\\bigl(f^{-1}(x)\\bigr) + C, \\qquad \\text{wobei } F\' = f',
      prerequisites: ['Umkehrfunktion $f(f^{-1}(x)) = x$', 'Stammfunktion $F$ von $f$ bekannt'],
      patternSignature: {
        clues: [
          'Integrand ist eine Umkehrfunktion wie $\\ln(x)$, $\\arcsin(x)$, $\\arctan(x)$, $\\operatorname{arsinh}(x)$ oder ein bestimmtes Integral mit inverser Funktion',
          'Die ursprüngliche Funktion $f$ (wie $e^x$, $\\sin x$, $\\tan x$) ist viel leichter zu integrieren als $f^{-1}$',
        ],
        firstMoveLatex: 'u = f^{-1}(x) \\iff x = f(u) \\implies \\int f^{-1}(x)\\,dx = x\\,f^{-1}(x) - F\\bigl(f^{-1}(x)\\bigr)',
        warning:
          'Achte bei bestimmten Integralen $\\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b\\,f(b) - a\\,f(a) - \\int_a^b f(x)\\,dx$ genau auf die **beiden** Rechtecke am oberen und unteren Rand!',
      },
      animation: {
        scene: 'laisant-inverse-area',
        controls: [{ id: 'a', label: 'Grenze a', min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.7 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung der Laisant-Formel & Anwendung auf $\\int \\arcsin(x)\\,dx$',
      goalLatex:
        '\\int \\arcsin(x)\\,dx = x\\arcsin(x) + \\sqrt{1 - x^2} + C',
      intro: 'Wir beweisen die Formel in zwei Zeilen durch Ableiten (oder Substitution) und wenden sie direkt an.',
      steps: [
        {
          id: 's1',
          title: 'Substitution $u = f^{-1}(x)$, also $x = f(u)$',
          formulaLatex:
            'x = f(u) \\implies dx = f\'(u)\\,du \\implies \\int f^{-1}(x)\\,dx = \\int u\\,f\'(u)\\,du',
          ruleTag: 'Substitution',
          whyDetail:
            'Indem wir $u = f^{-1}(x)$ setzen, verschwindet die lästige Umkehrfunktion sofort aus dem Integranden.',
        },
        {
          id: 's2',
          title: 'Einmal partiell integrieren',
          formulaLatex:
            '\\int u\\,f\'(u)\\,du = u\\,f(u) - \\int f(u)\\,du = u\\,f(u) - F(u) + C',
          ruleTag: 'Partiell',
          whyDetail:
            'Wir wählen $D = u$ und $I = f\'(u)$, denn die Stammfunktion von $f\'(u)$ ist einfach $f(u)$ und die von $f(u)$ ist $F(u)$.',
        },
        {
          id: 's3',
          title: 'Rücksubstitution $u = f^{-1}(x)$ und $f(u) = x$',
          formulaLatex:
            '= x\\,f^{-1}(x) - F\\!\\bigl(f^{-1}(x)\\bigr) + C',
          ruleTag: 'Laisant-Formel',
          whyDetail:
            'Weil $f(f^{-1}(x)) = x$ gilt, vereinfacht sich $u\\,f(u)$ direkt zu $x\\,f^{-1}(x)$. Das ist die allgemeine Laisant-Formel!',
          checkpoint: {
            prompt: 'Für $f^{-1}(x) = \\arcsin(x)$ ist $f(u) = \\sin(u)$. Was ist dann $F(u) = \\int \\sin(u)\\,du$?',
            options: [
              { id: 'a', labelLatex: 'F(u) = -\\cos(u)' },
              { id: 'b', labelLatex: 'F(u) = +\\cos(u)' },
            ],
            correctOptionId: 'a',
            explanation: 'Weil $(-\\cos u)\' = +\\sin u$ gilt, ist $F(u) = -\\cos(u)$.',
          },
        },
        {
          id: 's4',
          title: 'Für $\\arcsin(x)$ einsetzen und $\\cos(\\arcsin x) = \\sqrt{1 - x^2}$ nutzen',
          formulaLatex:
            '\\int \\arcsin(x)\\,dx = x\\arcsin(x) - \\bigl(-\\cos(\\arcsin x)\\bigr) + C = x\\arcsin(x) + \\sqrt{1 - x^2} + C',
          ruleTag: 'Pythagoras',
          whyDetail:
            'Auf $[-1, 1]$ liegt $\\arcsin(x) \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, wo $\\cos \\ge 0$ ist. Daher gilt $\\cos(\\arcsin x) = +\\sqrt{1 - \\sin^2(\\arcsin x)} = \\sqrt{1 - x^2}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Eine Formel für $\\ln$, $\\arcsin$, $\\arctan$ & Co.',
      recapProblem: 'Gesucht war eine universelle Methode für $\\int f^{-1}(x)\\,dx$.',
      solutionStepsLatex: [
        '\\int \\ln(x)\\,dx = x\\ln x - e^{\\ln x} + C = x\\ln x - x + C',
        '\\int \\arcsin(x)\\,dx = x\\arcsin x + \\sqrt{1 - x^2} + C',
      ],
      finalAnswer: 'Mit der Laisant-Formel leitest du jedes Umkehrfunktions-Integral in 2 Zeilen her.',
      takeaway: 'Denke geometrisch: Fläche unter $f^{-1}$ = Rechteck minus Fläche unter $f$!',
      animation: {
        scene: 'laisant-inverse-area',
        controls: [{ id: 'a', label: 'Grenze a', min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Bestimmtes Integral ohne Umkehrfunktion auszurechnen!',
      prompt: 'Sei $f(x) = x^3 + x$ (also $f(0) = 0$ und $f(1) = 2$). Welchen exakten Wert hat $\\int_0^2 f^{-1}(y)\\,dy$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{5}{4}' },
          { id: 'b', latex: '\\dfrac{3}{4}' },
          { id: 'c', latex: '2' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Du brauchst $f^{-1}$ gar nicht explizit! Rechne Rechteck $1\\cdot 2$ minus $\\int_0^1 (x^3 + x)\\,dx$.',
      solutionExplanation:
        '$\\int_0^1 (x^3+x)\\,dx = \\dfrac{1}{4} + \\dfrac{1}{2} = \\dfrac{3}{4}$. Rechteckfläche $1 \\cdot 2 = 2$, also $\\int_0^2 f^{-1}(y)\\,dy = 2 - \\dfrac{3}{4} = \\dfrac{5}{4}$!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Wann existiert die Umkehrfunktion?',
      prompt: 'Warum gilt die Laisant-Formel für $f(x) = x^2$ nur auf $[0, \\infty)$ und NICHT auf $[-1, 1]$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $f(x) = x^2$ auf $[-1, 1]$ nicht streng monoton (nicht injektiv) ist und daher keine eindeutige Umkehrfunktion besitzt' },
          { id: 'b', text: 'Weil $x^2$ bei $x = 0$ nicht integrierbar ist' },
          { id: 'c', text: 'Weil $f(0) = 0$ ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Was ist die Grundvoraussetzung dafür, dass $f^{-1}$ überhaupt existiert?',
      solutionExplanation:
        'Eine Funktion hat auf einem Intervall nur dann eine eindeutige Umkehrfunktion $f^{-1}$, wenn sie dort streng monoton (bijektiv) ist.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Laisant-Formel',
      keyTakeaways: [
        'Geometrisch: $\\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy + \\int_a^b f(x)\\,dx = b\\,f(b) - a\\,f(a)$.',
        'Du kannst sogar Integrale über Umkehrfunktionen lösen, die sich gar nicht nach $x$ auflösen lassen (wie $f(x) = x^3 + x$)!',
      ],
      keyFormulasLatex: [
        { label: 'Laisant', latex: '\\int f^{-1}(x)\\,dx = x\\,f^{-1}(x) - F\\!\\bigl(f^{-1}(x)\\bigr) + C' },
      ],
      pitfallWarning:
        'Prüfe bei bestimmten Integralen immer, dass $f$ auf $[a, b]$ streng monoton ist und die Grenzen $f(a), f(b)$ exakt passen!',
    },
  ],
};

export const LESSON_TECH_HYPERBOLIC_EULER: Lesson = {
  id: 'tech-hyperbolic-euler-sub',
  courseId: 'tech1',
  moduleId: 'tech-m2-smart-subs',
  order: 4,
  title: 'Hyperbolische & Euler-Substitution',
  subtitle: 'Warum $x = a\\sinh(t)$ bei $\\sqrt{x^2 + a^2}$ den gefürchteten $\\sec^3\\theta$-Krampf komplett umgeht',
  estimatedMinutes: 6,
  concepts: [
    'Hyperbolische Identität $\\cosh^2(t) - \\sinh^2(t) = 1$',
    'Alternative ohne Trig/Hyperbel: Eulers 1. Substitution $t = x + \\sqrt{x^2 + a^2}$',
  ],
  keywords: ['Hyperbolisch', 'sinh', 'cosh', 'Euler-Substitution', 'Wurzelintegral', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 1',
      title: 'Wie löst man $\\int \\dfrac{1}{\\sqrt{x^2 + a^2}}\\,dx$ in zwei Zeilen ohne $\\int \\sec\\theta\\,d\\theta$?',
      story:
        'Mit der klassischen Trig-Substitution $x = a\\tan\\theta$ landet man bei $\\int \\sec\\theta\\,d\\theta$, wofür man einen seltsamen Erweiterungstrick auswendig lernen muss. Mit **hyperbolischem Sinus** $x = a\\sinh(t)$ kürzt sich der ganze Integrand einfach zu **$1$**!',
      question:
        'Warum verschwindet bei $x = a\\sinh(t)$ die Wurzel UND der Nenner in einem einzigen Schritt?',
      animation: {
        scene: 'trig-sub-semicircle',
        controls: [{ id: 'theta', label: 'Parameter t', min: -1.2, max: 1.2, step: 0.05, defaultValue: 0.6 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Hyperbolische Substitution $x = a\\sinh(t)$',
      explanation:
        'Wegen $\\cosh^2(t) - \\sinh^2(t) = 1$ gilt $1 + \\sinh^2(t) = \\cosh^2(t)$ – und weil $\\cosh(t) \\ge 1 > 0$ für ALLE reellen $t$ positiv ist, braucht man nicht einmal Betragsstriche beim Wurzelziehen!',
      formulaLatex:
        'x = a\\sinh(t) \\implies \\sqrt{x^2 + a^2} = a\\cosh(t), \\qquad dx = a\\cosh(t)\\,dt',
      prerequisites: ['$\\cosh^2 t - \\sinh^2 t = 1$', '$(\\sinh t)\' = \\cosh t$'],
      patternSignature: {
        clues: [
          'Wurzel der Form $\\sqrt{x^2 + a^2}$ (nutze $x = a\\sinh t$) oder $\\sqrt{x^2 - a^2}$ (nutze $x = a\\cosh t$)',
          'Alternativ funktioniert Eulers 1. Substitution $t = x + \\sqrt{x^2 + a^2}$ rein algebraisch!',
        ],
        firstMoveLatex: 'x = a\\sinh(t) \\;\\Longrightarrow\\; \\dfrac{dx}{\\sqrt{x^2 + a^2}} = \\dfrac{a\\cosh t\\,dt}{a\\cosh t} = dt',
        warning:
          'Bei $x = a\\cosh(t)$ für $\\sqrt{x^2 - a^2}$ gilt $\\cosh(t) \\ge 1$ (deckt also $x \\ge a$ ab; für $x \\le -a$ wähle $x = -a\\cosh t$)!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Zwei Wege zu $\\int \\dfrac{1}{\\sqrt{x^2 + a^2}}\\,dx$ (Hyperbolisch + Euler-Check)',
      goalLatex:
        '\\int \\dfrac{1}{\\sqrt{x^2 + a^2}}\\,dx = \\operatorname{arsinh}\\!\\left(\\dfrac{x}{a}\\right) + C = \\ln\\!\\left(x + \\sqrt{x^2 + a^2}\\right) + C_1',
      intro: 'Erst der 2-Zeilen-Weg über $\\sinh(t)$, dann die geschlossene Logarithmus-Form.',
      steps: [
        {
          id: 's1',
          title: 'Substitution $x = a\\sinh(t)$ ($a > 0$) einsetzen',
          formulaLatex:
            '\\sqrt{x^2 + a^2} = \\sqrt{a^2\\sinh^2(t) + a^2} = a\\sqrt{\\cosh^2(t)} = a\\cosh(t)',
          ruleTag: 'Hyperbel-Identität',
          whyDetail:
            'Weil $\\cosh(t) = \\dfrac{e^t + e^{-t}}{2} > 0$ überall positiv ist, gilt $\\sqrt{\\cosh^2 t} = \\cosh t$ ohne Fallunterscheidung!',
        },
        {
          id: 's2',
          title: 'Differential $dx = a\\cosh(t)\\,dt$ kürzen',
          formulaLatex:
            '\\int \\dfrac{1}{\\sqrt{x^2 + a^2}}\\,dx = \\int \\dfrac{a\\cosh(t)}{a\\cosh(t)}\\,dt = \\int 1\\,dt = t + C',
          ruleTag: 'Vollständige Kürzung',
          whyDetail:
            'Zähler und Nenner sind identisch! Das Integral reduziert sich auf $\\int 1\\,dt = t + C = \\operatorname{arsinh}\\!\\left(\\dfrac{x}{a}\\right) + C$.',
        },
        {
          id: 's3',
          title: 'Euler-Verbindung: $\\operatorname{arsinh}$ als Logarithmus schreiben',
          formulaLatex:
            'e^t = \\sinh(t) + \\cosh(t) = \\dfrac{x}{a} + \\dfrac{\\sqrt{x^2 + a^2}}{a} \\implies t = \\ln\\!\\left(\\dfrac{x + \\sqrt{x^2 + a^2}}{a}\\right)',
          ruleTag: 'Logarithmus-Form',
          whyDetail:
            'Aus $\\sinh t = \\dfrac{e^t - e^{-t}}{2}$ und $\\cosh t = \\dfrac{e^t + e^{-t}}{2}$ folgt durch Addieren sofort $e^t = \\sinh t + \\cosh t$. Genau das ist auch Eulers 1. Substitution $u = x + \\sqrt{x^2 + a^2}$!',
          checkpoint: {
            prompt: 'Wo verschwindet der Nenner $a$ in $\\ln\\!\\left(\\dfrac{x + \\sqrt{x^2 + a^2}}{a}\\right) + C$?',
            options: [
              { id: 'a', labelText: 'Er wird als $-\\ln(a)$ einfach in die Integrationskonstante $C_1 = C - \\ln(a)$ aufgenommen!' },
              { id: 'b', labelText: 'Er darf nicht weggelassen werden' },
            ],
            correctOptionId: 'a',
            explanation:
              'Wegen $\\ln(u/a) = \\ln u - \\ln a$ ist $-\\ln a$ nur eine additive Konstante und verschmilzt mit $C$ zu $C_1$.',
          },
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom Wurzel-Bruch zu $\\int 1\\,dt$ in zwei Zeilen',
      recapProblem: 'Gesucht war $\\int \\dfrac{1}{\\sqrt{x^2 + a^2}}\\,dx$.',
      solutionStepsLatex: [
        'x = a\\sinh(t) \\implies \\int \\dfrac{a\\cosh t}{a\\cosh t}\\,dt = t + C',
        '= \\operatorname{arsinh}\\!\\left(\\dfrac{x}{a}\\right) + C = \\ln\\!\\left(x + \\sqrt{x^2 + a^2}\\right) + C_1',
      ],
      finalAnswer: 'Hyperbolische Substitutionen sind bei $\\sqrt{x^2 + a^2}$ fast immer kürzer als trigonometrische!',
      takeaway: 'Merke das Paar: $\\sqrt{a^2 - x^2} \\to \\sin$, aber $\\sqrt{x^2 + a^2} \\to \\sinh$!',
      animation: {
        scene: 'trig-sub-semicircle',
        controls: [{ id: 'theta', label: 'Parameter t', min: -1.2, max: 1.2, step: 0.05, defaultValue: 0.9 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Euler-Substitution direkt testen',
      prompt: 'Setzt man $u = x + \\sqrt{x^2 + 1}$, was ist dann $\\dfrac{du}{u}$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{dx}{\\sqrt{x^2 + 1}}' },
          { id: 'b', latex: '\\dfrac{dx}{x^2 + 1}' },
          { id: 'c', latex: '\\sqrt{x^2 + 1}\\,dx' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Leite $u = x + \\sqrt{x^2 + 1}$ ab und bringe $1 + \\dfrac{x}{\\sqrt{x^2+1}}$ auf den Hauptnenner!',
      solutionExplanation:
        '$du = \\left(1 + \\dfrac{x}{\\sqrt{x^2+1}}\\right)dx = \\dfrac{\\sqrt{x^2+1} + x}{\\sqrt{x^2+1}}\\,dx = \\dfrac{u}{\\sqrt{x^2+1}}\\,dx$, also $\\dfrac{du}{u} = \\dfrac{dx}{\\sqrt{x^2+1}}$!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Vorzeichen bei $\\sqrt{x^2 - a^2}$',
      prompt: 'Welche hyperbolische Substitution ersetzt $\\sqrt{x^2 - a^2}$ für $x > a$ sauber ohne komplexe Zahlen?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'x = a\\cosh(t) \\quad (t > 0)' },
          { id: 'b', latex: 'x = a\\sinh(t)' },
          { id: 'c', latex: 'x = a\\tanh(t)' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Für welche Funktion gilt $f(t)^2 - 1 = g(t)^2$ und $f(t) \\ge 1$?',
      solutionExplanation:
        'Wegen $\\cosh^2(t) - 1 = \\sinh^2(t)$ und $\\cosh(t) \\ge 1$ liefert $x = a\\cosh(t)$ sofort $\\sqrt{x^2 - a^2} = a\\sinh(t)$ für $t > 0$.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Hyperbolisch & Euler',
      keyTakeaways: [
        '$\\sqrt{x^2 + a^2} \\Rightarrow x = a\\sinh(t)$ (kein Betrag nötig, da $\\cosh t > 0$).',
        'Eulers 1. Substitution $u = x + \\sqrt{x^2 + a^2}$ liefert denselben Logarithmus rein algebraisch.',
      ],
      keyFormulasLatex: [
        { label: 'Standardintegral', latex: '\\int \\dfrac{dx}{\\sqrt{x^2 + a^2}} = \\ln\\!\\left(x + \\sqrt{x^2 + a^2}\\right) + C' },
      ],
      pitfallWarning:
        'Verwechsle niemals $\\cos^2 + \\sin^2 = 1$ (Plus!) mit $\\cosh^2 - \\sinh^2 = 1$ (Minus!).',
    },
  ],
};

export const TECHNIQUES_WAVE2A_LESSONS: Lesson[] = [
  LESSON_TECH_HEAVISIDE,
  LESSON_TECH_LAISANT_INVERSE,
  LESSON_TECH_HYPERBOLIC_EULER,
];
