import type { Lesson } from '@/types/lesson';

/**
 * Welle 2B – Techniken 2 (4 Lektionen):
 * 1. Gerade/Ungerade & Exponential-Symmetrie (1 + e^x Trick)
 * 2. Queen’s Property & Lobachevsky-Trick (∫ ln(sin x) dx)
 * 3. Glasser’s Master Theorem
 * 4. Schwinger-Parametrisierung
 */

export const LESSON_TECH_EVEN_ODD_EXP: Lesson = {
  id: 'tech-even-odd-exp',
  courseId: 'tech2',
  moduleId: 'tech-m3-symmetry',
  order: 2,
  title: 'Exponential-Symmetrie ($\\dfrac{f(x)}{1 + e^x}$)',
  subtitle: 'Wie der Faktor $\\dfrac{1}{1 + e^x}$ auf symmetrischen Intervallen $[-a, a]$ einfach verschwindet',
  estimatedMinutes: 5,
  concepts: [
    'Gerade/ungerade Zerlegung auf $[-a, a]$',
    'Fermi-Dirac-Symmetrie: $\\dfrac{1}{1 + e^x} + \\dfrac{1}{1 + e^{-x}} = 1$',
  ],
  keywords: ['Symmetrie', '1 + e^x', 'Gerade', 'Ungerade', 'Fermi-Dirac', 'MIT Integration Bee'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 2',
      title: 'Wie löst man $\\int_{-1}^{1} \\dfrac{\\cos(x)}{1 + e^{x^3}}\\,dx$ in drei Sekunden?',
      story:
        'Der Integrand $\\dfrac{\\cos(x)}{1 + e^{x^3}}$ sieht nach einer unmöglichen Falle aus – niemand kennt eine Stammfunktion dafür! Doch sobald du $x \\mapsto -x$ spiegelst, verschwindet der gesamte Nenner $1 + e^{x^3}$ spurlos!',
      question:
        'Welchen exakten Wert hat $\\dfrac{1}{1 + e^u} + \\dfrac{1}{1 + e^{-u}}$ für jede beliebige Zahl $u$?',
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Steilheit n', min: 1, max: 8, step: 1, defaultValue: 2 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Der $\\dfrac{1}{1 + e^{g(x)}}$-Auslöschungs-Trick',
      explanation:
        'Ist $f$ eine **gerade** Funktion ($f(-x) = f(x)$) und $g$ eine **ungerade** Funktion ($g(-x) = -g(x)$, z. B. $g(x) = x$ oder $x^3$), dann halbiert der Faktor $\\dfrac{1}{1 + e^{g(x)}}$ das Integral über $[-a, a]$ exakt auf das rechte Halbintervall $[0, a]$ – der Exponential-Nenner fällt komplett weg!',
      formulaLatex:
        '\\int_{-a}^{a} \\dfrac{f(x)}{1 + e^{g(x)}}\\,dx = \\int_0^a f(x)\\,dx \\qquad (f \\text{ gerade}, \\; g \\text{ ungerade})',
      prerequisites: ['Symmetrische Grenzen $[-a, a]$', 'Identität $\\dfrac{1}{1+e^u} + \\dfrac{1}{1+e^{-u}} = 1$'],
      patternSignature: {
        clues: [
          'Symmetrisches Intervall $[-a, a]$',
          'Im Nenner steht $1 + e^x$, $1 + b^x$ oder $1 + e^{x^3}$ (Exponential einer ungeraden Funktion), im Zähler eine gerade Funktion $f(x)$',
        ],
        firstMoveLatex: 'u = -x \\implies \\dfrac{1}{1 + e^{g(x)}} + \\dfrac{1}{1 + e^{-g(x)}} = 1',
        warning:
          'Achte auf die Parität: $f$ muss **gerade** und $g$ muss **ungerade** sein! Ist $f$ ungerade, wird das Integral nicht einfach $\\int_0^a f$, sondern verlangt eine separate Prüfung.',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Beweis der Exponential-Symmetrie-Formel',
      goalLatex:
        'I = \\int_{-a}^{a} \\dfrac{f(x)}{1 + e^{g(x)}}\\,dx = \\int_0^a f(x)\\,dx',
      intro: 'Vier glasklare Zeilen mit $u = -x$.',
      steps: [
        {
          id: 's1',
          title: 'Spiegelung $u = -x$ anwenden (Spezialfall von King’s Property)',
          formulaLatex:
            'I = \\int_{-a}^{a} \\dfrac{f(-u)}{1 + e^{g(-u)}}\\,du = \\int_{-a}^{a} \\dfrac{f(x)}{1 + e^{-g(x)}}\\,dx',
          ruleTag: 'Parität nutzen',
          whyDetail:
            'Wegen $f(-x) = f(x)$ bleibt der Zähler gleich, während $g(-x) = -g(x)$ das Vorzeichen im Exponenten umdreht.',
        },
        {
          id: 's2',
          title: 'Original $I$ und Spiegelbild $I$ addieren',
          formulaLatex:
            '2I = \\int_{-a}^{a} f(x)\\left(\\dfrac{1}{1 + e^{g(x)}} + \\dfrac{1}{1 + e^{-g(x)}}\\right) dx',
          ruleTag: 'Summe $I + I$',
          whyDetail:
            'Wir klammern das gemeinsame $f(x)$ aus und schauen uns die Summe in der Klammer an.',
          checkpoint: {
            prompt: 'Wie vereinfacht sich $\\dfrac{1}{1 + e^{-u}}$, wenn du mit $e^u$ erweiterst?',
            options: [
              { id: 'a', labelLatex: '\\dfrac{e^u}{e^u + 1}' },
              { id: 'b', labelLatex: '\\dfrac{1}{e^u + 1}' },
            ],
            correctOptionId: 'a',
            explanation: '$\\dfrac{1 \\cdot e^u}{(1 + e^{-u})\\cdot e^u} = \\dfrac{e^u}{e^u + 1}$ – damit ergibt die Summe $\\dfrac{1 + e^u}{1 + e^u} = 1$!',
          },
        },
        {
          id: 's3',
          title: 'Klammer kürzt sich zu $1$, gerades Integral halbieren',
          formulaLatex:
            '2I = \\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx \\implies I = \\int_0^a f(x)\\,dx',
          ruleTag: 'Gerade Funktion',
          whyDetail:
            'Weil $f$ gerade ist, ist die Fläche über $[-a, a]$ genau doppelt so groß wie über $[0, a]$. Teilen durch $2$ liefert die Zauberformel!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Auflösung des Einstiegsintegrals',
      recapProblem: 'Gesucht war $\\int_{-1}^{1} \\dfrac{\\cos(x)}{1 + e^{x^3}}\\,dx$.',
      solutionStepsLatex: [
        'f(x) = \\cos(x) \\text{ (gerade)}, \\quad g(x) = x^3 \\text{ (ungerade)}',
        'I = \\int_0^1 \\cos(x)\\,dx = \\Big[\\sin(x)\\Big]_0^1 = \\sin(1)',
      ],
      finalAnswer: 'Der furchterregende Faktor $\\dfrac{1}{1 + e^{x^3}}$ löst sich in Luft auf – das Ergebnis ist einfach $\\sin(1)$!',
      takeaway: 'Symmetrisches $[-a, a]$ + Nenner $1 + b^{g(x)}$? Sofort $x \\mapsto -x$ spiegeln!',
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Steilheit n', min: 1, max: 8, step: 1, defaultValue: 4 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Blitz-Auswertung',
      prompt: 'Berechne $\\int_{-2}^{2} \\dfrac{x^2}{1 + 2026^x}\\,dx$.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{8}{3}' },
          { id: 'b', latex: '\\dfrac{16}{3}' },
          { id: 'c', latex: '0' },
        ],
        correctOptionId: 'a',
      },
      hint: '$2026^x = e^{x\\ln 2026}$ hat einen ungeraden Exponenten, und $x^2$ ist gerade!',
      solutionExplanation:
        'Der Faktor $\\dfrac{1}{1 + 2026^x}$ fällt weg: $I = \\int_0^2 x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_0^2 = \\dfrac{8}{3}$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Achtung bei geradem Exponenten!',
      prompt: 'Funktioniert derselbe Trick für $\\int_{-1}^{1} \\dfrac{x^2}{1 + e^{x^2}}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Nein! Weil $g(x) = x^2$ **gerade** ist, gilt $g(-x) = +g(x)$ – der Nenner ändert sich beim Spiegeln nicht' },
          { id: 'b', text: 'Ja, das Ergebnis ist $\\dfrac{1}{3}$' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $x \\mapsto -x$ in $1 + e^{x^2}$ ein: Entsteht $1 + e^{-x^2}$?',
      solutionExplanation:
        'Da $(-x)^2 = +x^2$ ist, entsteht KEIN Minus im Exponenten – die Summe $\\dfrac{1}{1+e^{x^2}} + \\dfrac{1}{1+e^{x^2}}$ ergibt nicht $1$!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Exponential-Symmetrie',
      keyTakeaways: [
        '$\\dfrac{1}{1 + b^u} + \\dfrac{1}{1 + b^{-u}} = 1$ für jede Basis $b > 0$.',
        'Für gerades $f$ und ungerades $g$ gilt $\\int_{-a}^a \\dfrac{f(x)}{1+b^{g(x)}}\\,dx = \\int_0^a f(x)\\,dx$.',
      ],
      keyFormulasLatex: [
        { label: 'Auslöschungs-Regel', latex: '\\int_{-a}^{a} \\dfrac{f(x)}{1 + e^{g(x)}}\\,dx = \\int_0^a f(x)\\,dx' },
      ],
      pitfallWarning:
        'Prüfe immer BEIDES: Intervall symmetrisch $[-a, a]$ UND Exponent $g(x)$ ungerade!',
    },
  ],
};

export const LESSON_TECH_QUEENS_LOBACHEVSKY: Lesson = {
  id: 'tech-queens-lobachevsky',
  courseId: 'tech2',
  moduleId: 'tech-m3-symmetry',
  order: 3,
  title: 'Queen’s Property & Lobachevsky-Trick',
  subtitle: 'Das legendäre Euler-Logarithmus-Integral $\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)$',
  estimatedMinutes: 7,
  concepts: [
    'Queen’s Property: $\\int_0^{2a} f(x)\\,dx = \\int_0^a \\bigl(f(x) + f(2a - x)\\bigr)\\,dx$',
    'Doppelwinkel-Kollaps: $\\ln(\\sin x) + \\ln(\\cos x) = \\ln(\\sin 2x) - \\ln(2)$',
  ],
  keywords: ['Queen’s Property', 'Lobachevsky', 'ln(sin x)', 'Euler', 'Symmetrie', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 2',
      title: 'Wie berechnet man das weltberühmte Integral $\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx$?',
      story:
        'Leonhard Euler und Nikolai Lobachevsky liebten dieses Integral: $\\ln(\\sin x)$ hat keine elementare Stammfunktion und geht bei $x = 0$ sogar gegen $-\\infty$. Doch durch **King’s + Queen’s Property + Doppelwinkel** erscheint das Integral $I$ plötzlich auf der rechten Seite wieder – und fällt nach $I$ aufgelöst sofort raus!',
      question:
        'Wie führt die Addition von $\\ln(\\sin x)$ und $\\ln(\\cos x)$ zurück zum selben Integral $I$?',
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Symmetrie n', min: 1, max: 8, step: 1, defaultValue: 1 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Queen’s Property (Intervall-Halbierung)',
      explanation:
        'Faltet man ein Integral über $[0, 2a]$ in der Mitte bei $a$ zusammen, entsteht $\\int_0^{2a} f(x)\\,dx = \\int_0^a \\bigl(f(x) + f(2a - x)\\bigr)\\,dx$. Besonders mächtig ist der Spezialfall $f(2a - x) = f(x)$: Dann ist $\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$!',
      formulaLatex:
        '\\int_0^{2a} f(x)\\,dx = \\int_0^a \\bigl(f(x) + f(2a - x)\\bigr)\\,dx',
      prerequisites: ['King’s Property', '$\\sin(2x) = 2\\sin x\\cos x$', '$\\ln(AB) = \\ln A + \\ln B$'],
      patternSignature: {
        clues: [
          'Integrand mit $\\ln(\\sin x)$, $\\ln(\\cos x)$ oder $\\ln(1 + \\cos x)$ auf $[0, \\frac{\\pi}{2}]$ oder $[0, \\pi]$',
          'Die Funktion ist symmetrisch zur Intervallmitte ($f(\\pi - x) = f(x)$), sodass $\\int_0^{\\pi} = 2\\int_0^{\\frac{\\pi}{2}}$ gilt',
        ],
        firstMoveLatex: '2I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x\\cos x)\\,dx = \\int_0^{\\frac{\\pi}{2}} \\ln\\!\\left(\\dfrac{\\sin(2x)}{2}\\right) dx',
        warning:
          'Wenn $f(2a - x) = -f(x)$ gilt (Antisymmetrie zur Mitte), heben sich beide Hälften sogar sofort zu $0$ weg!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Eulers eleganter Beweis für $\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)$',
      goalLatex:
        'I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)',
      intro: 'Ein absolutes Juwel der Analysis – 4 Schritte, keine einzige Stammfunktion.',
      steps: [
        {
          id: 's1',
          title: 'King’s Property auf $[0, \\dfrac{\\pi}{2}]$ anwenden',
          formulaLatex:
            'I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = \\int_0^{\\frac{\\pi}{2}} \\ln(\\cos x)\\,dx',
          ruleTag: 'King’s Property',
          whyDetail:
            'Die Spiegelung $u = \\dfrac{\\pi}{2} - x$ verwandelt $\\sin x$ in $\\cos x$, ohne den Integralwert zu ändern.',
        },
        {
          id: 's2',
          title: 'Addieren und Doppelwinkel $\\sin x\\cos x = \\dfrac{\\sin(2x)}{2}$ einsetzen',
          formulaLatex:
            '2I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x\\cos x)\\,dx = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin(2x))\\,dx - \\int_0^{\\frac{\\pi}{2}} \\ln(2)\\,dx',
          ruleTag: 'Logarithmus & Doppelwinkel',
          whyDetail:
            'Wegen $\\ln(\\sin x) + \\ln(\\cos x) = \\ln(\\sin x\\cos x) = \\ln(\\sin(2x)) - \\ln(2)$ zerfällt $2I$ in ein Sinus-Integral und die Konstante $-\\dfrac{\\pi}{2}\\ln(2)$.',
        },
        {
          id: 's3',
          title: 'Substitution $u = 2x$ und Queen’s Property nutzen!',
          formulaLatex:
            '\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin(2x))\\,dx = \\dfrac{1}{2}\\int_0^{\\pi} \\ln(\\sin u)\\,du = \\dfrac{1}{2}\\cdot 2\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin u)\\,du = I',
          ruleTag: 'Queen’s Property',
          whyDetail:
            'Weil $\\sin(\\pi - u) = \\sin(u)$ symmetrisch zur Mitte $\\dfrac{\\pi}{2}$ ist, liefert Queen’s Property $\\int_0^{\\pi} \\ln(\\sin u)\\,du = 2\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin u)\\,du = 2I$. Der Faktor $\\dfrac{1}{2}$ kürzt sich gegen $2$ – es bleibt genau $I$!',
          checkpoint: {
            prompt: 'Welche Gleichung bleibt jetzt für $I$ stehen?',
            options: [
              { id: 'a', labelLatex: '2I = I - \\dfrac{\\pi}{2}\\ln(2) \\implies I = -\\dfrac{\\pi}{2}\\ln(2)' },
              { id: 'b', labelLatex: '2I = 2I - \\dfrac{\\pi}{2}\\ln(2)' },
            ],
            correctOptionId: 'a',
            explanation: 'Subtrahiert man $I$ auf beiden Seiten von $2I = I - \\dfrac{\\pi}{2}\\ln(2)$, steht sofort $I = -\\dfrac{\\pi}{2}\\ln(2)$ da!',
          },
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Selbstähnlichkeit knackt $\\ln(\\sin x)$',
      recapProblem: 'Gesucht war $\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx$.',
      solutionStepsLatex: [
        '2I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin 2x)\\,dx - \\dfrac{\\pi}{2}\\ln(2) = I - \\dfrac{\\pi}{2}\\ln(2)',
        'I = -\\dfrac{\\pi}{2}\\ln(2)',
      ],
      finalAnswer: 'Das Integral ist negativ (weil $0 < \\sin x < 1 \\implies \\ln(\\sin x) < 0$) und exakt $-\\dfrac{\\pi}{2}\\ln(2)$.',
      takeaway: 'Kombi aus King’s Property + Doppelwinkel + Queen’s Property erzeugt oft eine Selbstgleichung $2I = I + \\text{Konstante}$!',
      animation: {
        scene: 'kings-symmetry',
        controls: [{ id: 'n', label: 'Symmetrie n', min: 1, max: 8, step: 1, defaultValue: 2 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Folge-Integral sofort lösen',
      prompt: 'Was ergibt $\\int_0^{\\frac{\\pi}{2}} \\ln(\\tan x)\\,dx$ mit King’s Property?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '0' },
          { id: 'b', latex: '-\\dfrac{\\pi}{2}\\ln(2)' },
          { id: 'c', latex: '\\dfrac{\\pi}{2}\\ln(2)' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Schreibe $\\ln(\\tan x) = \\ln(\\sin x) - \\ln(\\cos x)$!',
      solutionExplanation:
        'Da $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx$ gilt, ist ihre Differenz exakt $0$!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Konvergenz-Check bei $x = 0$',
      prompt: 'Da $\\lim_{x \\to 0^+} \\ln(\\sin x) = -\\infty$, warum konvergiert das Integral überhaupt (statt $-\\infty$ zu sein)?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $\\ln(x)$ extrem langsam divergiert und $\\int_0^1 \\ln(x)\\,dx = -1$ endlich ist' },
          { id: 'b', text: 'Weil $\\sin(0) = 1$ ist' },
          { id: 'c', text: 'Weil die negative Fläche von einer positiven Fläche aufgehoben wird' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Vergleiche $\\ln(\\sin x)$ in der Nähe von $0$ mit $\\ln(x)$.',
      solutionExplanation:
        'Für kleine $x$ verhält sich $\\ln(\\sin x) \\approx \\ln(x)$, und $\\int_0^{\\varepsilon} \\ln(x)\\,dx = [x\\ln x - x]_0^{\\varepsilon}$ ist endlich. Ohne vorherige Konvergenzprüfung dürfte man $I$ nicht subtrahieren!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Queen’s Property & Lobachevsky',
      keyTakeaways: [
        'Queen’s Property halbiert symmetrische Intervalle: $f(2a-x)=f(x) \\implies \\int_0^{2a} f = 2\\int_0^a f$.',
        'Merke den Klassiker: $\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = \\int_0^{\\frac{\\pi}{2}} \\ln(\\cos x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)$.',
      ],
      keyFormulasLatex: [
        { label: 'Euler-Klassiker', latex: '\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)' },
      ],
      pitfallWarning:
        'Eine Selbstgleichung wie $2I = I + c$ darfst du nur nach $I$ auflösen, wenn du weißt, dass $I$ endlich konvergiert (sonst wäre $\\infty - \\infty$ undefiniert)!',
    },
  ],
};

export const LESSON_TECH_GLASSER_MASTER: Lesson = {
  id: 'tech-glasser-master',
  courseId: 'tech2',
  moduleId: 'tech-m3-symmetry',
  order: 4,
  title: 'Glasser’s Master Theorem',
  subtitle: 'Der *Math-Scribbles*-Zaubertrick: Warum $x \\mapsto x - \\dfrac{a}{x}$ auf $(-\\infty, \\infty)$ die Fläche nicht ändert!',
  estimatedMinutes: 6,
  concepts: [
    'Glasser-Invarianz: $\\int_{-\\infty}^{\\infty} f\\!\\left(x - \\dfrac{a}{x}\\right)dx = \\int_{-\\infty}^{\\infty} f(x)\\,dx$ für $a > 0$',
    'Beweis über Zweiteilung $(-\\infty, 0) \\cup (0, \\infty)$ und Cauchy-Schlömilch-Symmetrie',
  ],
  keywords: ['Glasser', 'Master Theorem', 'x - a/x', 'Cauchy-Schlömilch', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 2',
      title: 'Wie löst man $\\int_{-\\infty}^{\\infty} e^{-(x - \\frac{3}{x})^2}\\,dx$ in zwei Sekunden?',
      story:
        'Einer der beliebtesten *Math-Scribbles*-Tricks überhaupt: M. L. Glasser bewies 1983, dass man in jedem absolut integrierbaren Integral über ganz $\\mathbb{R}$ den Term $x - \\dfrac{a}{x}$ (mit $a > 0$) einfach durch **$x$** ersetzen darf!',
      question:
        'Warum verändert die scheinbar wilde Verzerrung $x \\mapsto x - \\dfrac{a}{x}$ den Wert des Integrals über $(-\\infty, \\infty)$ kein bisschen?',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze ±R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Glasser’s Master Theorem (1983)',
      explanation:
        'Die Abbildung $u(x) = x - \\dfrac{a}{x}$ (mit $a > 0$) bildet sowohl $(-\\infty, 0)$ als auch $(0, \\infty)$ bijektiv auf ganz $(-\\infty, \\infty)$ ab. Summiert man die beiden Ableitungs-Kehrwerte $\\dfrac{dx_1}{du} + \\dfrac{dx_2}{du}$ der beiden Äste, heben sich die Wurzelterme exakt weg – es bleibt genau **$1$**!',
      formulaLatex:
        '\\int_{-\\infty}^{\\infty} f\\!\\left(x - \\dfrac{a}{x}\\right) dx = \\int_{-\\infty}^{\\infty} f(x)\\,dx \\qquad (a > 0)',
      prerequisites: ['Quadratische Lösungsformel', 'Substitution auf $(-\\infty, 0)$ und $(0, \\infty)$'],
      patternSignature: {
        clues: [
          'Uneigentliches Integral über $(-\\infty, \\infty)$ (oder $(0, \\infty)$ bei geradem $f$)',
          'Im Integranden erscheint die Kombination $x - \\dfrac{a}{x}$ oder $x^2 + \\dfrac{a^2}{x^2} = \\left(x - \\dfrac{a}{x}\\right)^2 + 2a$',
        ],
        firstMoveLatex: 'x - \\dfrac{a}{x} \\;\\xrightarrow{\\text{Glasser } (a > 0)}\\; u, \\qquad \\text{Grenzen bleiben } (-\\infty, \\infty)',
        warning:
          'Glasser gilt **nur für $a > 0$** (Minuszeichen in $x - \\dfrac{a}{x}$)! Bei $x + \\dfrac{a}{x}$ gibt es eine Lücke $(-2\\sqrt{a}, 2\\sqrt{a})$ im Wertebereich, sodass der Satz dort FALSCH ist!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Vollständiger Beweis von Glasser’s Master Theorem',
      goalLatex:
        '\\int_{-\\infty}^{\\infty} f\\!\\left(x - \\dfrac{a}{x}\\right) dx = \\int_{-\\infty}^{\\infty} f(u)\\,du',
      intro: 'Wir lösen $u = x - \\dfrac{a}{x}$ nach $x$ auf und addieren beide Äste.',
      steps: [
        {
          id: 's1',
          title: 'Gleichung $u = x - \\dfrac{a}{x}$ nach $x$ auflösen',
          formulaLatex:
            'x^2 - u x - a = 0 \\implies x_{1,2}(u) = \\dfrac{u \\pm \\sqrt{u^2 + 4a}}{2}',
          ruleTag: 'Quadratische Formel',
          whyDetail:
            'Weil $a > 0$ ist, gilt $\\sqrt{u^2 + 4a} > |u|$. Deshalb ist der Plus-Ast $x_1(u) > 0$ (deckt $(0, \\infty)$ ab) und der Minus-Ast $x_2(u) < 0$ (deckt $(-\\infty, 0)$ ab)!',
        },
        {
          id: 's2',
          title: 'Beide Äste nach $u$ ableiten',
          formulaLatex:
            '\\dfrac{dx_1}{du} = \\dfrac{1}{2} + \\dfrac{u}{2\\sqrt{u^2 + 4a}}, \\qquad \\dfrac{dx_2}{du} = \\dfrac{1}{2} - \\dfrac{u}{2\\sqrt{u^2 + 4a}}',
          ruleTag: 'Differentiale',
          whyDetail:
            'Beide Äste wachsen streng monoton mit $u$ (beide Ableitungen sind $> 0$), sodass die Grenzen bei beiden Integralen einfach $(-\\infty, \\infty)$ bleiben.',
          checkpoint: {
            prompt: 'Was ergibt die Summe der beiden Differential-Faktoren $\\dfrac{dx_1}{du} + \\dfrac{dx_2}{du}$?',
            options: [
              { id: 'a', labelLatex: '1' },
              { id: 'b', labelLatex: '2' },
              { id: 'c', labelLatex: '\\dfrac{u}{\\sqrt{u^2 + 4a}}' },
            ],
            correctOptionId: 'a',
            explanation: 'Die Wurzelbrüche heben sich mit $+$ und $-$ exakt weg, und $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$!',
          },
        },
        {
          id: 's3',
          title: 'Beide Teilintegrale zusammenfassen',
          formulaLatex:
            '\\int_{-\\infty}^{0} + \\int_{0}^{\\infty} = \\int_{-\\infty}^{\\infty} f(u)\\!\\left(\\dfrac{dx_2}{du} + \\dfrac{dx_1}{du}\\right) du = \\int_{-\\infty}^{\\infty} f(u)\\,du',
          ruleTag: 'Glasser-Invarianz',
          whyDetail:
            'Ein magisches Resultat mit einem 3-Zeilen-Beweis: Jeder $x - \\dfrac{a}{x}$-Ausdruck kollabiert direkt zu $u$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Sofort-Lösung für das Einstiegsintegral',
      recapProblem: 'Gesucht war $\\int_{-\\infty}^{\\infty} e^{-(x - \\frac{3}{x})^2}\\,dx$.',
      solutionStepsLatex: [
        '\\int_{-\\infty}^{\\infty} e^{-(x - \\frac{3}{x})^2}\\,dx \\;\\xrightarrow{\\text{Glasser } (a=3)}\\; \\int_{-\\infty}^{\\infty} e^{-u^2}\\,du',
        '= \\sqrt{\\pi}',
      ],
      finalAnswer: 'Das scheinbar unmögliche Integral ist exakt $\\sqrt{\\pi}$ – genau wie das gewöhnliche Gauß-Integral!',
      takeaway: 'Auch $\\int_0^{\\infty} e^{-(x^2 + a^2/x^2)}\\,dx$ fällt damit sofort: schreibe $x^2 + \\dfrac{a^2}{x^2} = (x - \\dfrac{a}{x})^2 + 2a$!',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze ±R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.4 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Glasser + Quadratische Ergänzung',
      prompt: 'Berechne $\\int_{-\\infty}^{\\infty} \\dfrac{1}{1 + \\left(x - \\frac{5}{x}\\right)^2}\\,dx$.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\pi' },
          { id: 'b', latex: '\\dfrac{\\pi}{5}' },
          { id: 'c', latex: '5\\pi' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Ersetze $x - \\dfrac{5}{x}$ per Glasser durch $u$!',
      solutionExplanation:
        'Nach Glasser ($a = 5 > 0$) ist das Integral gleich $\\int_{-\\infty}^{\\infty} \\dfrac{du}{1 + u^2} = \\Big[\\arctan u\\Big]_{-\\infty}^{\\infty} = \\dfrac{\\pi}{2} - \\left(-\\dfrac{\\pi}{2}\\right) = \\pi$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Die Plus-Zeichen-Falle',
      prompt: 'Warum gilt Glasser’s Master Theorem NICHT für $\\int_{-\\infty}^{\\infty} e^{-(x + \\frac{1}{x})^2}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $x + \\dfrac{1}{x}$ niemals Werte im Intervall $(-2, 2)$ annimmt – die Abbildung ist nicht surjektiv auf $\\mathbb{R}$' },
          { id: 'b', text: 'Weil $e^{-u^2}$ bei $u = 0$ nicht stetig ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Nach AM-GM gilt $\\left|x + \\dfrac{1}{x}\\right| \\ge 2$ für alle $x \\neq 0$!',
      solutionExplanation:
        'Bei $x + \\dfrac{a}{x}$ fehlt das gesamte mittlere Stück $(-2\\sqrt{a}, 2\\sqrt{a})$ – deshalb ist das Integral strikt kleiner als $\\sqrt{\\pi}$!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Glasser’s Master Theorem',
      keyTakeaways: [
        'Für $a > 0$ darf man $x - \\dfrac{a}{x}$ in $\\int_{-\\infty}^{\\infty} f(x - \\frac{a}{x})\\,dx$ direkt durch $x$ ersetzen.',
        'Für gerade $f$ auf $(0, \\infty)$ erst durch Symmetrie auf $\\dfrac{1}{2}\\int_{-\\infty}^{\\infty}$ umschreiben.',
      ],
      keyFormulasLatex: [
        { label: 'Glasser', latex: '\\int_{-\\infty}^{\\infty} f\\!\\left(x - \\dfrac{a}{x}\\right) dx = \\int_{-\\infty}^{\\infty} f(x)\\,dx \\quad (a > 0)' },
      ],
      pitfallWarning:
        'Funktioniert NUR mit Minuszeichen ($a > 0$), niemals mit $x + \\dfrac{a}{x}$!',
    },
  ],
};

export const LESSON_TECH_SCHWINGER: Lesson = {
  id: 'tech-schwinger-param',
  courseId: 'tech2',
  moduleId: 'tech-m4-nested-multi',
  order: 4,
  title: 'Schwinger-Parametrisierung',
  subtitle: 'Quantenfeldtheorie-Trick: Lästige Nenner $\\dfrac{1}{A}$ als Exponential-Integral $\\int_0^\\infty e^{-At}\\,dt$ umschreiben',
  estimatedMinutes: 6,
  concepts: [
    'Schwinger-Identität: $\\dfrac{1}{A} = \\int_0^{\\infty} e^{-At}\\,dt$ für $A > 0$',
    'Verallgemeinerung: $\\dfrac{1}{A^b} = \\dfrac{1}{\\Gamma(b)}\\int_0^{\\infty} t^{b-1} e^{-At}\\,dt$',
  ],
  keywords: ['Schwinger', 'Parametrisierung', 'Nested Integral', 'Fubini', 'Quantenphysik', 'MIT Integration Bee'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Techniken 2',
      title: 'Wie schiebt man einen fiesen Nenner wie $\\dfrac{1}{x}$ in einen harmlosen Exponenten?',
      story:
        'Nobelpreisträger Julian Schwinger nutzte in der Quantenelektrodynamik einen verblüffend simplen Trick: Jeden positiven Bruch $\\dfrac{1}{A}$ kann man rückwärts als **Exponential-Integral** $\\int_0^{\\infty} e^{-At}\\,dt$ schreiben – und dann per Fubini die Reihenfolge tauschen!',
      question:
        'Wie verwandelt $\\dfrac{1}{x} = \\int_0^{\\infty} e^{-xt}\\,dt$ das berühmte Dirichlet-Integral $\\int_0^{\\infty} \\dfrac{\\sin x}{x}\\,dx$ in ein 2D-Integral?',
      animation: {
        scene: 'nested-fubini-2d',
        controls: [
          { id: 'mode', label: 'Fubini-Tausch (0=dt, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 0 },
          { id: 'b', label: 'Bereich', min: 2, max: 5, step: 1, defaultValue: 3 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Schwinger-Identität',
      explanation:
        'Für jedes $A > 0$ gilt $\\int_0^{\\infty} e^{-At}\\,dt = \\left[-\\dfrac{1}{A}e^{-At}\\right]_0^{\\infty} = \\dfrac{1}{A}$. Damit lässt sich jeder störende Nenner $A$ in ein $e^{-At}$ verwandeln – das sich mit anderen Exponentialfunktionen oder $\\sin(x)$ genial einfach integrieren lässt!',
      formulaLatex:
        '\\dfrac{1}{A} = \\int_0^{\\infty} e^{-At}\\,dt, \\qquad \\dfrac{1}{A^b} = \\dfrac{1}{\\Gamma(b)}\\int_0^{\\infty} t^{b-1} e^{-At}\\,dt \\quad (A, b > 0)',
      prerequisites: ['Uneigentliches Integral $\\int_0^{\\infty} e^{-At}\\,dt$', 'Fubini-Tausch'],
      patternSignature: {
        clues: [
          'Ein störender Faktor $\\dfrac{1}{x}$, $\\dfrac{1}{x^2}$ oder $\\dfrac{1}{(x^2 + a^2)^b}$ steht im Nenner eines Integrals über $(0, \\infty)$',
          'Mit einem zusätzlichen Faktor $e^{-xt}$ wäre das Integral über $x$ sofort elementar lösbar',
        ],
        firstMoveLatex: '\\dfrac{1}{x} = \\int_0^{\\infty} e^{-xt}\\,dt \\;\\xrightarrow{\\text{Fubini}}\\int_0^{\\infty} \\!\\left(\\int_0^{\\infty} \\sin(x)\\,e^{-xt}\\,dx\\right) dt',
        warning:
          'Voraussetzung ist stets **$A > 0$** (sonst divergiert $\\int_0^\\infty e^{-At}\\,dt$)! Und beim Tausch der Integrationsreihenfolge muss man bei oszillierenden Integranden wie $\\sin x$ die Konvergenz sorgfältig prüfen.',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Dirichlet-Integral $\\int_0^{\\infty} \\dfrac{\\sin x}{x}\\,dx = \\dfrac{\\pi}{2}$ via Schwinger',
      goalLatex:
        '\\int_0^{\\infty} \\dfrac{\\sin x}{x}\\,dx = \\dfrac{\\pi}{2}',
      intro: 'Wir schieben $\\dfrac{1}{x}$ in ein $e^{-xt}$-Integral und lassen die Rechnung von selbst laufen.',
      steps: [
        {
          id: 's1',
          title: 'Schwinger-Identität für $A = x > 0$ einsetzen',
          formulaLatex:
            '\\int_0^{\\infty} \\dfrac{\\sin x}{x}\\,dx = \\int_0^{\\infty} \\sin(x)\\!\\left(\\int_0^{\\infty} e^{-xt}\\,dt\\right) dx',
          ruleTag: 'Schwinger-Trick',
          whyDetail:
            'Auf $(0, \\infty)$ ist $x > 0$, sodass $\\dfrac{1}{x} = \\int_0^{\\infty} e^{-xt}\\,dt$ exakt gilt.',
        },
        {
          id: 's2',
          title: 'Integrationsreihenfolge $dt\\,dx \\to dx\\,dt$ tauschen',
          formulaLatex:
            '= \\int_0^{\\infty} \\!\\left(\\int_0^{\\infty} e^{-xt}\\sin(x)\\,dx\\right) dt',
          ruleTag: 'Fubini-Tausch',
          whyDetail:
            'Jetzt integrieren wir zuerst über $x$ – und $\\int_0^{\\infty} e^{-xt}\\sin(x)\\,dx$ ist ein Standard-Integral (via Komplexifizierung oder 2× partiell)!',
          checkpoint: {
            prompt: 'Welchen Wert hat das innere Integral $\\int_0^{\\infty} e^{-xt}\\sin(x)\\,dx$ für $t > 0$?',
            options: [
              { id: 'a', labelLatex: '\\dfrac{1}{1 + t^2}' },
              { id: 'b', labelLatex: '\\dfrac{t}{1 + t^2}' },
              { id: 'c', labelLatex: '\\dfrac{1}{t}' },
            ],
            correctOptionId: 'a',
            explanation:
              'Mit Komplexifizierung: $\\operatorname{Im}\\left[\\dfrac{e^{(-t+i)x}}{-t+i}\\right]_0^\\infty = \\operatorname{Im}\\left(\\dfrac{1}{t - i}\\right) = \\dfrac{1}{1 + t^2}$!',
          },
        },
        {
          id: 's3',
          title: 'Äußeres $\\arctan$-Integral auswerten',
          formulaLatex:
            '= \\int_0^{\\infty} \\dfrac{1}{1 + t^2}\\,dt = \\Big[\\arctan(t)\\Big]_0^{\\infty} = \\dfrac{\\pi}{2} - 0 = \\dfrac{\\pi}{2}',
          ruleTag: 'Arctan-Abschluss',
          whyDetail:
            'Das berühmte Dirichlet-Integral fällt in drei Zeilen ohne ein einziges Mal abzuleiten!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Dirichlet-Integral in 3 Zeilen geknackt',
      recapProblem: 'Gesucht war $\\int_0^{\\infty} \\dfrac{\\sin x}{x}\\,dx$.',
      solutionStepsLatex: [
        '\\dfrac{1}{x} = \\int_0^{\\infty} e^{-xt}\\,dt \\implies \\int_0^{\\infty} \\!\\left(\\int_0^{\\infty} e^{-xt}\\sin x\\,dx\\right) dt',
        '= \\int_0^{\\infty} \\dfrac{1}{1 + t^2}\\,dt = \\dfrac{\\pi}{2}',
      ],
      finalAnswer: 'Schwinger-Parametrisierung ist der ultimative Brückenbauer zwischen 1D-Integralen, Fubini und der Laplace-Transformation.',
      takeaway: 'Stört dich $\\dfrac{1}{A}$ im Nenner? Schreibe $\\int_0^{\\infty} e^{-At}\\,dt$!',
      animation: {
        scene: 'nested-fubini-2d',
        controls: [
          { id: 'mode', label: 'Fubini-Tausch (0=dt, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 1 },
          { id: 'b', label: 'Bereich', min: 2, max: 5, step: 1, defaultValue: 3 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Potenz im Nenner',
      prompt: 'Welches Integral stellt $\\dfrac{1}{A^2}$ (für $A > 0$) nach der Schwinger-Formel dar?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\int_0^{\\infty} t\\,e^{-At}\\,dt' },
          { id: 'b', latex: '\\int_0^{\\infty} t^2\\,e^{-At}\\,dt' },
          { id: 'c', latex: '\\int_0^{\\infty} e^{-A^2 t}\\,dt' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $b = 2$ in $\\dfrac{1}{\\Gamma(b)}\\int_0^\\infty t^{b-1} e^{-At}\\,dt$ ein (mit $\\Gamma(2) = 1! = 1$).',
      solutionExplanation: 'Für $b = 2$ gilt $\\Gamma(2) = 1$ und $t^{2-1} = t$, also $\\dfrac{1}{A^2} = \\int_0^{\\infty} t\\,e^{-At}\\,dt$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Voraussetzung $A > 0$',
      prompt: 'Warum darfst du $\\dfrac{1}{x} = \\int_0^{\\infty} e^{-xt}\\,dt$ NICHT direkt auf dem Intervall $(-1, 1)$ anwenden?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $e^{-xt}$ für $x < 0$ exponentiell gegen $+\\infty$ wächst und das Integral divergiert' },
          { id: 'b', text: 'Weil $t$ negativ sein könnte' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Was passiert mit $e^{-(-1)\\cdot t} = e^{+t}$ für $t \\to \\infty$?',
      solutionExplanation: 'Für $x \\le 0$ konvergiert $\\int_0^{\\infty} e^{-xt}\\,dt$ nicht – Schwinger benötigt strikt $A > 0$ (oder $\\operatorname{Re}(A) > 0$).',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Schwinger-Parametrisierung',
      keyTakeaways: [
        'Verwandelt $\\dfrac{1}{A^b}$ in ein Exponential-Integral $\\dfrac{1}{\\Gamma(b)}\\int_0^{\\infty} t^{b-1} e^{-At}\\,dt$.',
        'Kombiniert mit Fubini ideal für uneigentliche Integrale wie $\\int_0^{\\infty} \\dfrac{\\sin x}{x}\\,dx$.',
      ],
      keyFormulasLatex: [
        { label: 'Schwinger', latex: '\\dfrac{1}{A^b} = \\dfrac{1}{\\Gamma(b)}\\int_0^{\\infty} t^{b-1} e^{-At}\\,dt' },
      ],
      pitfallWarning:
        'Achte immer auf $A > 0$ – bei negativem $A$ explodiert $e^{-At}$ für $t \\to \\infty$!',
    },
  ],
};

export const TECHNIQUES_WAVE2B_LESSONS: Lesson[] = [
  LESSON_TECH_EVEN_ODD_EXP,
  LESSON_TECH_QUEENS_LOBACHEVSKY,
  LESSON_TECH_GLASSER_MASTER,
  LESSON_TECH_SCHWINGER,
];
