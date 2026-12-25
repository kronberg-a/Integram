import type { Lesson } from '@/types/lesson';

/**
 * Welle 3 – Boss-Level Integrationstechniken (5 Lektionen):
 * 1. Chebyshev-Satz für Binomial-Integrale (tech1)
 * 2. DGL-Methode & Integrierender Faktor (tech3)
 * 3. Fourier-Reihen & Parseval-Identität (tech3)
 * 4. Ramanujan’s Master Theorem (tech3)
 * 5. Konturintegration & Residuensatz (tech3)
 */

export const LESSON_TECH_CHEBYSHEV: Lesson = {
  id: 'tech-chebyshev-binomial',
  courseId: 'tech1',
  moduleId: 'tech-m2-smart-subs',
  order: 5,
  title: 'Chebyshev-Satz (Binomial-Integrale)',
  subtitle: 'Wann ist $\\int x^m (a + b x^n)^p\\,dx$ überhaupt elementar lösbar – und welche Substitution klappt garantiert?',
  estimatedMinutes: 6,
  concepts: [
    'Chebyshev-Kriterium: elementar lösbar genau dann, wenn $p$, $\\dfrac{m+1}{n}$ oder $\\dfrac{m+1}{n} + p$ ganzzahlig ist',
    'Exakte Rationalisierungs-Substitution für jeden der 3 Fälle',
  ],
  keywords: ['Chebyshev', 'Binomial-Integral', 'Elementare Stammfunktion', 'Substitution', 'Boss-Level'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Boss-Werkzeug · Techniken 1',
      title: 'Warum ist $\\int x^3 (1 + x^2)^{\\frac{1}{2}}\\,dx$ leicht, aber $\\int (1 + x^3)^{\\frac{1}{2}}\\,dx$ unmöglich?',
      story:
        'Pafnuti Chebyshev bewies 1853 einen erstaunlichen Vollständigkeitssatz: Für jedes Binomial-Integral $\\int x^m(a + bx^n)^p\\,dx$ (mit rationalen $m, n, p$) kannst du in **5 Sekunden prüfen**, ob überhaupt eine elementare Stammfunktion existiert – und bekommst die perfekte Substitution gratis dazu!',
      question:
        'Welche drei Zahlen musst du aus den Exponenten $(m, n, p)$ prüfen?',
      animation: {
        scene: 'substitution-area-match',
        controls: [{ id: 'a', label: 'Grenze b', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die drei Chebyshev-Fälle',
      explanation:
        'Ein Binomial-Integral $\\int x^m(a + bx^n)^p\\,dx$ mit $a, b \\neq 0$ und $m, n, p \\in \\mathbb{Q}$ besitzt **genau dann** eine elementare Stammfunktion, wenn mindestens eine der drei folgenden Bedingungen gilt:',
      formulaLatex:
        '\\text{(1) } p \\in \\mathbb{Z}, \\qquad \\text{(2) } \\dfrac{m + 1}{n} \\in \\mathbb{Z}, \\qquad \\text{(3) } \\dfrac{m + 1}{n} + p \\in \\mathbb{Z}',
      prerequisites: ['Potenzgesetze', 'Rationale Substitution $u^s = \\dots$'],
      patternSignature: {
        clues: [
          'Integrand hat die exakte Binomial-Form $x^m (a + b x^n)^p$ (z. B. $\\int \\dfrac{dx}{x^2\\sqrt[3]{1 + x^3}}$)',
          'Fall (2): $u^s = a + bx^n$ ($s$ = Nenner von $p$); Fall (3): $u^s = a x^{-n} + b$',
        ],
        firstMoveLatex: '\\text{Prüfe } p, \\; \\dfrac{m+1}{n}, \\; \\dfrac{m+1}{n} + p \\in \\mathbb{Z}',
        warning:
          'Wenn **keine** der drei Zahlen ganzzahlig ist (z. B. $\\int \\sqrt{1 + x^3}\\,dx$: $m=0, n=3, p=\\frac{1}{2}$), verschwende keine Zeit – es existiert bewiesenermaßen **keine** elementare Stammfunktion!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Fall 2 in Aktion: $\\int x^3 \\sqrt{1 + x^2}\\,dx$',
      goalLatex:
        '\\int x^3 \\sqrt{1 + x^2}\\,dx = \\dfrac{1}{5}(1 + x^2)^{\\frac{5}{2}} - \\dfrac{1}{3}(1 + x^2)^{\\frac{3}{2}} + C',
      intro: 'Wir prüfen das Chebyshev-Kriterium und führen die garantierte Substitution durch.',
      steps: [
        {
          id: 's1',
          title: 'Exponenten ablesen und Chebyshev prüfen',
          formulaLatex:
            'm = 3, \\; n = 2, \\; p = \\dfrac{1}{2} \\implies \\dfrac{m + 1}{n} = \\dfrac{3 + 1}{2} = 2 \\in \\mathbb{Z}',
          ruleTag: 'Fall 2 erfüllt',
          whyDetail:
            'Da $\\dfrac{m+1}{n} = 2$ eine ganze Zahl ist, garantiert Chebyshev, dass die Substitution $u^2 = 1 + x^2$ die Wurzel komplett rationalisiert!',
        },
        {
          id: 's2',
          title: 'Substitution $u^2 = 1 + x^2$ ansetzen',
          formulaLatex:
            'u^2 = 1 + x^2 \\implies x^2 = u^2 - 1, \\quad 2u\\,du = 2x\\,dx \\iff x\\,dx = u\\,du',
          ruleTag: 'Differential',
          whyDetail:
            'Wir spalten $x^3\\,dx = x^2 \\cdot (x\\,dx)$ auf: $x^2$ wird zu $(u^2 - 1)$ und $x\\,dx$ wird zu $u\\,du$.',
          checkpoint: {
            prompt: 'Welches einfache Polynom-Integral entsteht nach dem Einsetzen von $\\sqrt{1+x^2} = u$?',
            options: [
              { id: 'a', labelLatex: '\\int (u^2 - 1)\\cdot u \\cdot u\\,du = \\int (u^4 - u^2)\\,du' },
              { id: 'b', labelLatex: '\\int (u^2 - 1)\\cdot u\\,du' },
            ],
            correctOptionId: 'a',
            explanation: 'Ein Faktor $u$ kommt aus $\\sqrt{1+x^2}$, der zweite aus $x\\,dx = u\\,du$ – zusammen $u^2(u^2 - 1) = u^4 - u^2$!',
          },
        },
        {
          id: 's3',
          title: 'Integrieren und rücksubstituieren',
          formulaLatex:
            '\\int (u^4 - u^2)\\,du = \\dfrac{u^5}{5} - \\dfrac{u^3}{3} + C = \\dfrac{1}{5}(1 + x^2)^{\\frac{5}{2}} - \\dfrac{1}{3}(1 + x^2)^{\\frac{3}{2}} + C',
          ruleTag: 'Polynom-Integration',
          whyDetail:
            'Mit $u = (1 + x^2)^{1/2}$ setzen wir zurück – komplett ohne Wurzeln oder Trigonometrie.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Sofort-Diagnose für jedes Binomial-Integral',
      recapProblem: 'Wann ist $\\int x^m(a + bx^n)^p\\,dx$ elementar lösbar?',
      solutionStepsLatex: [
        '\\int x^3\\sqrt{1 + x^2}\\,dx: \\; \\dfrac{3+1}{2} = 2 \\in \\mathbb{Z} \\;\\checkmark',
        '\\int \\sqrt{1 + x^3}\\,dx: \\; p=\\dfrac{1}{2}, \\; \\dfrac{1}{3}, \\; \\dfrac{5}{6} \\notin \\mathbb{Z} \\;\\text{(nicht elementar!)}',
      ],
      finalAnswer: 'Chebyshev spart dir Stunden vergeblicher Rechenversuche bei unlösbaren Wurzelintegralen.',
      takeaway: 'Prüfe immer zuerst $p$, $\\dfrac{m+1}{n}$ und $\\dfrac{m+1}{n} + p$!',
      animation: {
        scene: 'substitution-area-match',
        controls: [{ id: 'a', label: 'Grenze b', min: 0.5, max: 2.5, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Chebyshev-Check',
      prompt: 'Welcher Chebyshev-Fall greift bei $\\int \\dfrac{dx}{x^2 (1 + x^3)^{\\frac{1}{3}}} = \\int x^{-2}(1 + x^3)^{-\\frac{1}{3}}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Fall 3: $\\dfrac{m+1}{n} + p = \\dfrac{-1}{3} + \\left(-\\dfrac{1}{3}\\right)$ ist NICHT ganz – also NICHT elementar!' },
          { id: 'b', text: 'Fall 2: $\\dfrac{m+1}{n} = -1 \\in \\mathbb{Z}$' },
          { id: 'c', text: 'Fall 3: $\\dfrac{m+1}{n} + p = -1 \\in \\mathbb{Z}$' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Rechne mit $m = -2, n = 3, p = -\\dfrac{1}{3}$ nach: $\\dfrac{-2+1}{3} = -\\dfrac{1}{3}$ und $-\\dfrac{1}{3} - \\dfrac{1}{3} = -\\dfrac{2}{3}$.',
      solutionExplanation:
        'Keine der drei Zahlen ($-\\frac{1}{3}$, $-\\frac{1}{3}$, $-\\frac{2}{3}$) ist ganzzahlig! Erst bei $p = -\\dfrac{2}{3}$ wäre $-\\dfrac{1}{3} - \\dfrac{2}{3} = -1 \\in \\mathbb{Z}$ (Fall 3)!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Fall 3 erkennen',
      prompt: 'Prüfe $\\int \\dfrac{dx}{x^2 (1 + x^3)^{\\frac{2}{3}}}$ ($m = -2, n = 3, p = -\\dfrac{2}{3}$): Welche Substitution löst Fall 3?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'u^3 = x^{-3} + 1' },
          { id: 'b', latex: 'u^3 = 1 + x^3' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Im Fall 3 zieht man $x^n$ aus der Klammer heraus: $1 + x^3 = x^3(x^{-3} + 1)$!',
      solutionExplanation:
        'Mit $u^3 = x^{-3} + 1$ gilt $3u^2\\,du = -3x^{-4}\\,dx$, was das Integral sofort in $-\\int du = -u + C$ kollabieren lässt!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Chebyshev-Satz',
      keyTakeaways: [
        '$\\int x^m(a + bx^n)^p\\,dx$ ist genau dann elementar, wenn $p$, $\\dfrac{m+1}{n}$ oder $\\dfrac{m+1}{n}+p$ in $\\mathbb{Z}$ liegt.',
        'Fall 2 $\\to u^s = a + bx^n$; Fall 3 $\\to u^s = a x^{-n} + b$ (mit $s =$ Nenner von $p$).',
      ],
      keyFormulasLatex: [
        { label: 'Chebyshev', latex: 'p \\in \\mathbb{Z} \\;\\lor\\; \\dfrac{m+1}{n} \\in \\mathbb{Z} \\;\\lor\\; \\dfrac{m+1}{n} + p \\in \\mathbb{Z}' },
      ],
      pitfallWarning:
        'Vergiss beim Ausmultiplizieren nicht, dass $m$ und $p$ auch negativ sein können (z. B. $\\dfrac{1}{x^2} = x^{-2}$)!',
    },
  ],
};

export const LESSON_TECH_ODE_INTEGRAL: Lesson = {
  id: 'tech-ode-integral',
  courseId: 'tech3',
  moduleId: 'tech-m5-param-limits',
  order: 4,
  title: 'DGL-Methode für Integrale',
  subtitle: 'Wenn $I\'(t)$ wieder das Integral $I(t)$ selbst erzeugt – Paradebeispiel: Fourier-Transformierte der Gaußkurve!',
  estimatedMinutes: 7,
  concepts: [
    'Feynman + Partielle Integration liefert eine Differentialgleichung $I\'(t) = -2t\\,I(t)$',
    'Trennung der Variablen + Anfangswert $I(0) = \\sqrt{\\pi}$ löst das Integral exakt',
  ],
  keywords: ['DGL-Methode', 'Differentialgleichung', 'Feynman', 'Gauß', 'Fourier', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Boss-Werkzeug · Techniken 3',
      title: 'Wie löst man $\\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2tx)\\,dx$, wenn Feynman allein noch nicht reicht?',
      story:
        'Die Fourier-Transformierte der Gaußschen Glockenkurve ist eines der wichtigsten Integrale der gesamten Physik (Quantenmechanik & Signaltheorie). Leitet man $I(t)$ nach $t$ ab und integriert einmal partiell nach $x$, passiert ein Wunder: **Es entsteht eine einfache DGL für $I(t)$!**',
      question:
        'Wie führt die Gleichung $I\'(t) = -2t\\,I(t)$ in zwei Zeilen zur exakten Lösung $\\sqrt{\\pi}\\,e^{-t^2}$?',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze ±R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.2 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Vom Parameter-Integral zur Differentialgleichung',
      explanation:
        'Manchmal lässt sich $I\'(t)$ nach dem Ableiten unter dem Integralzeichen nicht direkt auswerten – stattdessen erzeugt eine partielle Integration nach $x$ genau wieder ein Vielfaches von $I(t)$! Dann haben wir eine gewöhnliche DGL erster Ordnung, die wir per Trennung der Variablen und Anfangswert $I(0)$ knacken.',
      formulaLatex:
        'I(t) = \\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2tx)\\,dx \\;\\Longrightarrow\\; I\'(t) = -2t\\,I(t), \\quad I(0) = \\sqrt{\\pi}',
      prerequisites: ['Leibniz-Regel (Feynman)', 'Partielle Integration', 'DGL $y\' = -2t\\,y$'],
      patternSignature: {
        clues: [
          'Parameter-Integral $I(t)$ mit $e^{-x^2}\\cos(tx)$ oder $e^{-ax^2 - b/x^2}$, bei dem Ableiten nach $t$ einen Faktor $x$ vor $e^{-x^2}$ erzeugt',
          'Der neue Faktor $-2x\\,e^{-x^2}$ ist exakt die Ableitung von $e^{-x^2}$ $\\implies$ perfekt für partielle Integration!',
        ],
        firstMoveLatex: 'I\'(t) \\;\\xrightarrow{\\text{partiell nach } x}\\; I\'(t) + p(t)\\,I(t) = q(t)',
        warning:
          'Du brauchst am Ende zwingend einen **Anfangswert** (meist $I(0)$ oder $\\lim_{t\\to\\infty} I(t) = 0$), um die Integrationskonstante $C$ der DGL eindeutig festzulegen!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung von $\\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2tx)\\,dx = \\sqrt{\\pi}\\,e^{-t^2}$',
      goalLatex:
        'I(t) = \\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2tx)\\,dx = \\sqrt{\\pi}\\,e^{-t^2}',
      intro: 'Feynman + 1× partiell + Trennung der Variablen = pure Eleganz.',
      steps: [
        {
          id: 's1',
          title: 'Unter dem Integralzeichen nach $t$ ableiten',
          formulaLatex:
            'I\'(t) = \\int_{-\\infty}^{\\infty} e^{-x^2}\\bigl(-2x\\sin(2tx)\\bigr)\\,dx = \\int_{-\\infty}^{\\infty} \\underbrace{(-2x\\,e^{-x^2})}_{v\'(x)} \\cdot \\underbrace{\\sin(2tx)}_{u(x)}\\,dx',
          ruleTag: 'Leibniz-Regel',
          whyDetail:
            'Da $|-2x e^{-x^2}\\sin(2tx)| \\le 2|x|e^{-x^2}$ auf $\\mathbb{R}$ integrierbar ist, dürfen wir $\\dfrac{d}{dt}$ streng legitim ins Integral ziehen.',
        },
        {
          id: 's2',
          title: 'Einmal partiell nach $x$ integrieren',
          formulaLatex:
            'I\'(t) = \\Big[e^{-x^2}\\sin(2tx)\\Big]_{-\\infty}^{\\infty} - \\int_{-\\infty}^{\\infty} e^{-x^2}\\cdot 2t\\cos(2tx)\\,dx = -2t\\,I(t)',
          ruleTag: 'Partielle Integration',
          whyDetail:
            'Weil $(e^{-x^2})\' = -2x e^{-x^2}$ ist, ist $v(x) = e^{-x^2}$! Der Randterm verschwindet für $x \\to \\pm\\infty$ wegen $e^{-x^2} \\to 0$. Übrig bleibt exakt $-2t\\,I(t)$!',
          checkpoint: {
            prompt: 'Was ist die allgemeine Lösung der DGL $\\dfrac{I\'(t)}{I(t)} = -2t$?',
            options: [
              { id: 'a', labelLatex: 'I(t) = C\\,e^{-t^2}' },
              { id: 'b', labelLatex: 'I(t) = C\\,e^{-2t}' },
              { id: 'c', labelLatex: 'I(t) = -t^2 + C' },
            ],
            correctOptionId: 'a',
            explanation: 'Integrieren liefert $\\ln|I(t)| = -t^2 + c \\implies I(t) = C\\,e^{-t^2}$.',
          },
        },
        {
          id: 's3',
          title: 'Anfangswert $I(0) = \\sqrt{\\pi}$ einsetzen',
          formulaLatex:
            'I(0) = \\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(0)\\,dx = \\sqrt{\\pi} \\implies C = \\sqrt{\\pi} \\implies I(t) = \\sqrt{\\pi}\\,e^{-t^2}',
          ruleTag: 'Anfangswert',
          whyDetail:
            'Für $t = 0$ reduziert sich $I(0)$ exakt auf das Gauß-Integral $\\sqrt{\\pi}$. Damit ist $C = \\sqrt{\\pi}$ eindeutig bestimmt!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Eine Gaußkurve bleibt unter Fourier-Transformation eine Gaußkurve!',
      recapProblem: 'Gesucht war $\\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2tx)\\,dx$.',
      solutionStepsLatex: [
        'I\'(t) = -2t\\,I(t) \\implies I(t) = C\\,e^{-t^2}',
        'I(0) = \\sqrt{\\pi} \\implies I(t) = \\sqrt{\\pi}\\,e^{-t^2}',
      ],
      finalAnswer: 'Das Integral ergibt exakt $\\sqrt{\\pi}\\,e^{-t^2}$ – ein Grundpfeiler der Quantenmechanik (Unschärferelation)!',
      takeaway: 'Wenn $I\'(t)$ nach partieller Integration wieder $I(t)$ ausspuckt, hast du gewonnen: löse einfach die DGL!',
      animation: {
        scene: 'gaussian-bell-integral',
        controls: [{ id: 'r', label: 'Grenze ±R', min: 0.4, max: 2.8, step: 0.1, defaultValue: 2.4 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Konkreter Wert',
      prompt: 'Welchen exakten Wert hat $\\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2x)\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{\\sqrt{\\pi}}{e}' },
          { id: 'b', latex: '\\sqrt{\\pi}\\,e^{-4}' },
          { id: 'c', latex: '\\sqrt{\\pi}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $t = 1$ (denn $2tx = 2x$) in $\\sqrt{\\pi}\\,e^{-t^2}$ ein!',
      solutionExplanation: 'Mit $t = 1$ erhalten wir $\\sqrt{\\pi}\\,e^{-1^2} = \\dfrac{\\sqrt{\\pi}}{e}$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Sinus statt Kosinus',
      prompt: 'Warum braucht man für $\\int_{-\\infty}^{\\infty} e^{-x^2}\\sin(2tx)\\,dx$ gar keine DGL?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $e^{-x^2}\\sin(2tx)$ eine **ungerade** Funktion auf $(-\\infty, \\infty)$ ist – das Integral ist sofort $0$!' },
          { id: 'b', text: 'Weil $\\sin(2tx)$ nicht integrierbar ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe die Symmetrie bei $x \\mapsto -x$!',
      solutionExplanation: 'Gerade $\\times$ ungerade = ungerade; da das Integral absolut konvergiert, ergibt sich sofort $0$.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: DGL-Methode',
      keyTakeaways: [
        'Kombiniere Leibniz-Regel (Ableiten nach $t$) mit partieller Integration nach $x$, um $I\'(t)$ durch $I(t)$ auszudrücken.',
        'Löse die DGL und bestimme die Konstante $C$ über einen leichten Spezialwert wie $I(0)$.',
      ],
      keyFormulasLatex: [
        { label: 'Gauß-Fourier', latex: '\\int_{-\\infty}^{\\infty} e^{-x^2}\\cos(2tx)\\,dx = \\sqrt{\\pi}\\,e^{-t^2}' },
      ],
      pitfallWarning:
        'Prüfe bei der Leibniz-Regel immer eine integrierbare Majorante (wie $2|x|e^{-x^2}$), damit das Differenzieren unter dem Integral erlaubt ist!',
    },
  ],
};

export const LESSON_TECH_FOURIER_PARSEVAL: Lesson = {
  id: 'tech-fourier-parseval',
  courseId: 'tech3',
  moduleId: 'tech-m6-series-special',
  order: 4,
  title: 'Fourier-Reihen & Parseval („Fourier-ing“)',
  subtitle: 'Wie die Energie-Identität von Parseval in 3 Zeilen $\\sum \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}$ und $\\sum \\dfrac{1}{n^4} = \\dfrac{\\pi^4}{90}$ beweist!',
  estimatedMinutes: 7,
  concepts: [
    'Fourier-Reihe einer $2\\pi$-periodischen Funktion $f(x) = \\dfrac{a_0}{2} + \\sum_{n=1}^{\\infty}(a_n\\cos nx + b_n\\sin nx)$',
    'Parseval-Identität: $\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} |f(x)|^2\\,dx = \\dfrac{a_0^2}{2} + \\sum_{n=1}^{\\infty} (a_n^2 + b_n^2)$',
  ],
  keywords: ['Fourier', 'Parseval', 'Basel-Problem', 'pi^4/90', 'Orthogonalität', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Boss-Werkzeug · Techniken 3',
      title: 'Wie verwandelt man ein simples Integral $\\int_{-\\pi}^{\\pi} x^2\\,dx$ in den exakten Wert von $\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2}$?',
      story:
        'Im *Book of Marvelous Integrals* nennt Miguel diese Methode liebevoll **„Fourier-ing“**: Die Parseval-Identität besagt, dass die gesamte „Energie“ (das Integral über $f(x)^2$) exakt gleich der Summe der quadrierten Fourier-Koeffizienten ist!',
      question:
        'Was passiert, wenn wir Parseval auf die einfachste ungerade Funktion $f(x) = x$ auf $(-\\pi, \\pi)$ anwenden?',
      animation: {
        scene: 'series-integrand',
        controls: [{ id: 'n', label: 'Harmonische N', min: 1, max: 12, step: 1, defaultValue: 5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Parseval-Identität (Pythagoras im Funktionenraum)',
      explanation:
        'Weil die Funktionen $\\cos(nx)$ und $\\sin(nx)$ auf $[-\\pi, \\pi]$ paarweise orthogonal sind ($\\int_{-\\pi}^{\\pi} \\sin(mx)\\sin(nx)\\,dx = 0$ für $m \\neq n$), fallen beim Quadrieren der Fourier-Reihe alle gemischten Terme weg – genau wie beim Satz des Pythagoras!',
      formulaLatex:
        '\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} \\bigl(f(x)\\bigr)^2\\,dx = \\dfrac{a_0^2}{2} + \\sum_{n=1}^{\\infty} \\bigl(a_n^2 + b_n^2\\bigr)',
      prerequisites: ['Fourier-Koeffizienten $a_n, b_n$', 'Orthogonalität von $\\sin(nx), \\cos(nx)$'],
      patternSignature: {
        clues: [
          'Gesucht ist der Wert einer unendlichen Summe wie $\\sum \\dfrac{1}{n^2}$ oder $\\sum \\dfrac{1}{n^4}$ – ODER ein Integral über das Quadrat einer periodischen Reihe',
          'Die Fourier-Koeffizienten von $f(x) = x$ oder $f(x) = x^2$ sind winzige Brüche wie $\\dfrac{2(-1)^{n+1}}{n}$',
        ],
        firstMoveLatex: 'b_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx \\;\\xrightarrow{\\text{Parseval}}\\sum b_n^2 = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)^2\\,dx',
        warning:
          'Vergiss bei der Parseval-Formel niemals den Faktor **$\\dfrac{1}{\\pi}$** links und den Faktor **$\\dfrac{1}{2}$** bei $\\dfrac{a_0^2}{2}$ rechts!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Parseval-Beweis des Basel-Problems über $f(x) = x$',
      goalLatex:
        '\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}',
      intro: 'Wir berechnen die Fourier-Koeffizienten von $f(x) = x$ auf $(-\\pi, \\pi)$ und setzen beide Seiten in Parseval ein.',
      steps: [
        {
          id: 's1',
          title: 'Symmetrie nutzen: $a_0 = 0$ und alle $a_n = 0$',
          formulaLatex:
            'f(x) = x \\text{ ungerade} \\implies a_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} x\\cos(nx)\\,dx = 0',
          ruleTag: 'Parität',
          whyDetail:
            'Da $x\\cos(nx)$ ungerade ist, verschwinden alle Kosinus-Koeffizienten sofort. Wir brauchen nur $b_n$!',
        },
        {
          id: 's2',
          title: 'Sinus-Koeffizient $b_n$ partiell berechnen',
          formulaLatex:
            'b_n = \\dfrac{2}{\\pi}\\int_0^{\\pi} x\\sin(nx)\\,dx = \\dfrac{2}{\\pi}\\left[\\dfrac{-x\\cos(nx)}{n} + \\dfrac{\\sin(nx)}{n^2}\\right]_0^{\\pi} = \\dfrac{2(-1)^{n+1}}{n}',
          ruleTag: 'Partielle Integration',
          whyDetail:
            'Weil $\\sin(n\\pi) = 0$ und $\\cos(n\\pi) = (-1)^n$ gilt, liefert der obere Rand $-\\pi\\dfrac{(-1)^n}{n} = \\pi\\dfrac{(-1)^{n+1}}{n}$. Multipliziert mit $\\dfrac{2}{\\pi}$ kürzt sich $\\pi$ weg!',
          checkpoint: {
            prompt: 'Was ergibt das Quadrat $b_n^2$ eines einzelnen Koeffizienten?',
            options: [
              { id: 'a', labelLatex: 'b_n^2 = \\dfrac{4}{n^2}' },
              { id: 'b', labelLatex: 'b_n^2 = \\dfrac{2}{n^2}' },
              { id: 'c', labelLatex: 'b_n^2 = \\dfrac{4(-1)^n}{n^2}' },
            ],
            correctOptionId: 'a',
            explanation: 'Beim Quadrieren wird $(-1)^{2n+2} = +1$ und $2^2 = 4$, also $b_n^2 = \\dfrac{4}{n^2}$!',
          },
        },
        {
          id: 's3',
          title: 'Linke Seite von Parseval integrieren und gleichsetzen',
          formulaLatex:
            '\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2\\,dx = \\dfrac{1}{\\pi}\\cdot\\dfrac{2\\pi^3}{3} = \\dfrac{2\\pi^2}{3} = \\sum_{n=1}^{\\infty} \\dfrac{4}{n^2} \\implies \\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}',
          ruleTag: 'Parseval-Abschluss',
          whyDetail:
            'Teilt man beide Seiten durch $4$, steht sofort Eulers legendäres Resultat $\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}$ da!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom Integral $\\int x^2\\,dx$ zur Basel-Summe',
      recapProblem: 'Wie liefert Parseval auf $f(x) = x$ den Wert von $\\sum \\dfrac{1}{n^2}$?',
      solutionStepsLatex: [
        '\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2\\,dx = \\dfrac{2\\pi^2}{3} = \\sum_{n=1}^{\\infty} \\dfrac{4}{n^2}',
        '\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}',
      ],
      finalAnswer: 'Mit $f(x) = x^2$ liefert exakt dieselbe Methode sogar $\\sum_{n=1}^{\\infty} \\dfrac{1}{n^4} = \\dfrac{\\pi^4}{90}$!',
      takeaway: 'Parseval ist ein bidirektionales Portal zwischen Integralen und unendlichen Reihen.',
      animation: {
        scene: 'series-integrand',
        controls: [{ id: 'n', label: 'Harmonische N', min: 1, max: 12, step: 1, defaultValue: 9 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Parseval-Verständnis',
      prompt: 'Hat eine $2\\pi$-periodische Funktion die Fourier-Reihe $f(x) = 3\\cos(x) + 4\\sin(2x)$, welchen Wert hat $\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)^2\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '3^2 + 4^2 = 25' },
          { id: 'b', latex: '3 + 4 = 7' },
          { id: 'c', latex: '25\\pi' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Hier ist $a_1 = 3$ und $b_2 = 4$; alle anderen Koeffizienten sind $0$.',
      solutionExplanation: 'Nach Parseval gilt $\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)^2\\,dx = a_1^2 + b_2^2 = 9 + 16 = 25$ (also $\\int_{-\\pi}^{\\pi} f^2 = 25\\pi$).',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Wann gilt Parseval?',
      prompt: 'Welche Bedingung muss $f$ auf $[-\\pi, \\pi]$ erfüllen, damit die Parseval-Identität gilt?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: '$f$ muss quadratintegrierbar sein ($\\int_{-\\pi}^{\\pi} |f(x)|^2\\,dx < \\infty$) – Sprungstellen sind völlig okay!' },
          { id: 'b', text: '$f$ muss überall unendlich oft differenzierbar sein' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Denke an $f(x) = x$ (periodisch fortgesetzt hat sie bei $\\pm\\pi$ Sprungstellen!).',
      solutionExplanation: 'Parseval gilt im gesamten Hilbertraum $L^2([-\\pi, \\pi])$ – selbst Funktionen mit Sprüngen wie die Sägezahn- oder Rechteckwelle erfüllen sie exakt!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Fourier & Parseval',
      keyTakeaways: [
        'Parseval ist der Satz des Pythagoras für Fourier-Reihen: $\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} |f|^2 = \\dfrac{a_0^2}{2} + \\sum(a_n^2 + b_n^2)$.',
        'Angewandt auf $f(x) = x$ beweist sie $\\zeta(2) = \\dfrac{\\pi^2}{6}$; auf $f(x) = x^2$ beweist sie $\\zeta(4) = \\dfrac{\\pi^4}{90}$.',
      ],
      keyFormulasLatex: [
        { label: 'Parseval', latex: '\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} |f(x)|^2\\,dx = \\dfrac{a_0^2}{2} + \\sum_{n=1}^{\\infty} (a_n^2 + b_n^2)' },
      ],
      pitfallWarning:
        'Achte immer auf die Normierung ($[-\\pi, \\pi]$ vs. $[-L, L]$) – sonst schleicht sich ein Faktor $L$ oder $2$ ein!',
    },
  ],
};

export const LESSON_TECH_RAMANUJAN_MASTER: Lesson = {
  id: 'tech-ramanujan-master',
  courseId: 'tech3',
  moduleId: 'tech-m6-series-special',
  order: 5,
  title: 'Ramanujan’s Master Theorem',
  subtitle: 'Der ultimative *Math-Scribbles*-Boss-Trick: Mellin-Integrale direkt aus Taylor-Koeffizienten ablesen!',
  estimatedMinutes: 7,
  concepts: [
    'Taylor-Reihe in der Form $f(x) = \\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k$',
    'Ramanujan-Formel: $\\int_0^{\\infty} x^{s-1} f(x)\\,dx = \\Gamma(s)\\,\\varphi(-s)$',
  ],
  keywords: ['Ramanujan', 'Master Theorem', 'Mellin', 'Gamma', 'Taylor', 'Boss-Level', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Final Boss · Techniken 3',
      title: 'Wie liest man $\\int_0^{\\infty} \\dfrac{x^{s-1}}{(1 + x)^a}\\,dx$ direkt aus einer Taylor-Reihe ab?',
      story:
        'Srinivasa Ramanujan schrieb 1913 in seinen berühmten Briefen nach Cambridge eine Formel auf, die fast wie Zauberei wirkt: Kennt man die Taylor-Koeffizienten $\\varphi(k)$ einer Funktion $f(x)$, dann liefert das bloße Einsetzen von **$k = -s$** den exakten Wert des gesamten uneigentlichen Integrals $\\int_0^{\\infty} x^{s-1} f(x)\\,dx$!',
      question:
        'Wie liest man $\\varphi(k)$ korrekt ab, ohne das Vorzeichen $(-1)^k$ oder den Faktor $k!$ zu vergessen?',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Exponent s', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Ramanujan’s Master Theorem (1913)',
      explanation:
        'Lässt sich $f(x)$ um $x = 0$ in der alternierenden exponentiellen Form $f(x) = \\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k$ entwickeln (und wächst $\\varphi$ in der komplexen Ebene nicht zu schnell, Hardy-Bedingung), dann gilt für das Mellin-Integral über $(0, \\infty)$:',
      formulaLatex:
        'f(x) = \\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k \\;\\Longrightarrow\\; \\int_0^{\\infty} x^{s-1} f(x)\\,dx = \\Gamma(s)\\,\\varphi(-s)',
      prerequisites: ['Taylor-Reihen', 'Gamma-Funktion $\\Gamma(s)$'],
      patternSignature: {
        clues: [
          'Uneigentliches Integral von $0$ bis $\\infty$ der Form $\\int_0^{\\infty} x^{s-1} f(x)\\,dx$ (Mellin-Transformierte)',
          '$f(x)$ hat eine bekannte Taylor-Reihe mit alternierenden Vorzeichen $(-x)^k$ (z. B. $e^{-x}$, $(1+x)^{-a}$, $\\dfrac{1}{1+x}$)',
        ],
        firstMoveLatex: 'f(x) = \\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k \\;\\text{ ablesen} \\;\\Longrightarrow\\; \\Gamma(s)\\,\\varphi(-s)',
        warning:
          'Die Funktion $\\varphi(k)$ muss analytisch und von begrenztem Wachstum sein (Hardys Satz). Bei stark oszillierenden Reihen wie $\\sin(k\\pi)$ kann die Formel falsche Werte liefern!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Anwendung & Herleitungsidee an $\\int_0^{\\infty} \\dfrac{x^{s-1}}{(1 + x)^a}\\,dx$ ($0 < s < a$)',
      goalLatex:
        '\\int_0^{\\infty} \\dfrac{x^{s-1}}{(1 + x)^a}\\,dx = \\dfrac{\\Gamma(s)\\,\\Gamma(a - s)}{\\Gamma(a)}',
      intro: 'Wir schreiben $(1 + x)^{-a}$ als verallgemeinerte Binomialreihe und lesen $\\varphi(k)$ ab.',
      steps: [
        {
          id: 's1',
          title: 'Binomialreihe für $f(x) = (1 + x)^{-a}$ aufstellen',
          formulaLatex:
            '(1 + x)^{-a} = \\sum_{k=0}^{\\infty} \\binom{-a}{k} x^k = \\sum_{k=0}^{\\infty} \\dfrac{a(a+1)\\cdots(a+k-1)}{k!}(-x)^k',
          ruleTag: 'Binomialreihe',
          whyDetail:
            'Wegen $\\binom{-a}{k} = (-1)^k \\dfrac{a(a+1)\\cdots(a+k-1)}{k!}$ taucht das benötigte $(-x)^k$ und $k!$ exakt auf!',
        },
        {
          id: 's2',
          title: '$\\varphi(k)$ durch die Gamma-Funktion ausdrücken',
          formulaLatex:
            'a(a+1)\\cdots(a+k-1) = \\dfrac{\\Gamma(a + k)}{\\Gamma(a)} \\;\\Longrightarrow\\; \\varphi(k) = \\dfrac{\\Gamma(a + k)}{\\Gamma(a)}',
          ruleTag: 'Gamma-Darstellung',
          whyDetail:
            'Durch Umschreiben des Produkts als $\\dfrac{\\Gamma(a+k)}{\\Gamma(a)}$ ist $\\varphi$ nicht nur für ganze $k$, sondern für beliebige reelle/komplexe Argumente $-s$ definiert!',
          checkpoint: {
            prompt: 'Was erhältst du, wenn du jetzt $k = -s$ in $\\varphi(k) = \\dfrac{\\Gamma(a + k)}{\\Gamma(a)}$ einsetzt?',
            options: [
              { id: 'a', labelLatex: '\\varphi(-s) = \\dfrac{\\Gamma(a - s)}{\\Gamma(a)}' },
              { id: 'b', labelLatex: '\\varphi(-s) = \\dfrac{\\Gamma(a + s)}{\\Gamma(a)}' },
            ],
            correctOptionId: 'a',
            explanation: 'Einfaches Ersetzen von $k$ durch $-s$ ergibt sofort $\\dfrac{\\Gamma(a - s)}{\\Gamma(a)}$!',
          },
        },
        {
          id: 's3',
          title: 'Mit $\\Gamma(s)$ multiplizieren – fertig!',
          formulaLatex:
            '\\int_0^{\\infty} \\dfrac{x^{s-1}}{(1 + x)^a}\\,dx = \\Gamma(s)\\,\\varphi(-s) = \\dfrac{\\Gamma(s)\\,\\Gamma(a - s)}{\\Gamma(a)}',
          ruleTag: 'Ramanujan-Master',
          whyDetail:
            'Für $a = 1$ liefert das sogar als Spezialfall $\\int_0^{\\infty} \\dfrac{x^{s-1}}{1 + x}\\,dx = \\Gamma(s)\\Gamma(1-s) = \\dfrac{\\pi}{\\sin(\\pi s)}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Eine einzige Formel vereint Gamma, Beta & Reflexionsformel',
      recapProblem: 'Gesucht war $\\int_0^{\\infty} \\dfrac{x^{s-1}}{(1 + x)^a}\\,dx$.',
      solutionStepsLatex: [
        '\\varphi(k) = \\dfrac{\\Gamma(a + k)}{\\Gamma(a)} \\implies \\varphi(-s) = \\dfrac{\\Gamma(a - s)}{\\Gamma(a)}',
        '\\int_0^{\\infty} \\dfrac{x^{s-1}}{(1 + x)^a}\\,dx = \\dfrac{\\Gamma(s)\\,\\Gamma(a - s)}{\\Gamma(a)}',
      ],
      finalAnswer: 'Mit Ramanujan’s Master Theorem liest du Dutzende uneigentliche Integrale direkt aus der Taylor-Reihe ab!',
      takeaway: 'Immer auf die Normalform $\\sum \\dfrac{\\varphi(k)}{k!}(-x)^k$ achten: sowohl $k!$ als auch $(-1)^k$ gehören ins Schema!',
      animation: {
        scene: 'improper-integral-p',
        controls: [{ id: 'p', label: 'Exponent s', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.8 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Sanity-Check an $e^{-x}$',
      prompt: 'Für $f(x) = e^{-x} = \\sum_{k=0}^{\\infty} \\dfrac{1}{k!}(-x)^k$ ist $\\varphi(k) = 1$. Was liefert Ramanujan’s Master Theorem für $\\int_0^{\\infty} x^{s-1} e^{-x}\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\Gamma(s) \\cdot 1 = \\Gamma(s)' },
          { id: 'b', latex: '\\Gamma(s + 1)' },
          { id: 'c', latex: '\\dfrac{1}{\\Gamma(s)}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $\\varphi(-s) = 1$ in $\\Gamma(s)\\,\\varphi(-s)$ ein!',
      solutionExplanation: 'Perfekter Konsistenz-Check: $\\Gamma(s)\\cdot 1 = \\Gamma(s)$ ist genau die Definition der Gamma-Funktion!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Die fehlende $k!$-Falle',
      prompt: 'Für $f(x) = \\dfrac{1}{1 + x} = \\sum_{k=0}^{\\infty} (-x)^k$ steht KEIN $k!$ im Nenner. Was ist also $\\varphi(k)$ in $\\sum \\dfrac{\\varphi(k)}{k!}(-x)^k$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\varphi(k) = k! = \\Gamma(k + 1)' },
          { id: 'b', latex: '\\varphi(k) = 1' },
          { id: 'c', latex: '\\varphi(k) = \\dfrac{1}{k!}' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Du musst mit $\\dfrac{k!}{k!}$ erweitern, damit $k!$ im Nenner steht!',
      solutionExplanation:
        'Wegen $(-x)^k = \\dfrac{k!}{k!}(-x)^k$ ist $\\varphi(k) = \\Gamma(k+1)$, also $\\varphi(-s) = \\Gamma(1-s)$ – und $\\Gamma(s)\\Gamma(1-s) = \\dfrac{\\pi}{\\sin(\\pi s)}$!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Ramanujan’s Master Theorem',
      keyTakeaways: [
        'Bringe $f(x)$ auf $\\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k$ und ersetze $k$ durch $-s$.',
        'Dann gilt $\\int_0^{\\infty} x^{s-1} f(x)\\,dx = \\Gamma(s)\\,\\varphi(-s)$.',
      ],
      keyFormulasLatex: [
        { label: 'Ramanujan', latex: '\\int_0^{\\infty} x^{s-1}\\left(\\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k\\right) dx = \\Gamma(s)\\,\\varphi(-s)' },
      ],
      pitfallWarning:
        'Vergiss niemals das fehlende $k!$ im Nenner zu kompensieren (durch $\\varphi(k) = c_k \\cdot \\Gamma(k+1)$) und prüfe Konvergenz!',
    },
  ],
};

export const LESSON_TECH_CONTOUR_RESIDUE: Lesson = {
  id: 'tech-contour-residue',
  courseId: 'tech3',
  moduleId: 'tech-m6-series-special',
  order: 6,
  title: 'Konturintegration & Residuensatz',
  subtitle: 'Reelle Integrale wie $\\int_{-\\infty}^{\\infty} \\dfrac{dx}{x^4 + 1} = \\dfrac{\\pi}{\\sqrt{2}}$ über einen Ausflug in die komplexe Ebene $\\mathbb{C}$ lösen',
  estimatedMinutes: 7,
  concepts: [
    'Cauchys Residuensatz: $\\oint_{\\gamma} f(z)\\,dz = 2\\pi i \\sum \\operatorname{Res}(f, z_k)$',
    'Halbkreis-Kontur in der oberen Halbebene: Bogenintegral verschwindet für $R \\to \\infty$',
  ],
  keywords: ['Konturintegration', 'Residuensatz', 'Komplexe Analysis', 'Halbkreis', 'Pole', 'Boss-Level'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Final Boss · Techniken 3',
      title: 'Wie knacken Mathematiker $\\int_{-\\infty}^{\\infty} \\dfrac{1}{x^4 + 1}\\,dx$ allein durch Abzählen von Polen in $\\mathbb{C}$?',
      story:
        'Im Reellen ist $x^4 + 1$ immer positiv und lässt sich kaum hübsch zerlegen. In der komplexen Ebene $\\mathbb{C}$ dagegen hat $z^4 + 1 = 0$ genau **4 saubere Pole auf dem Einheitskreis** – und 2 davon liegen in der oberen Halbebene. Mit Cauchys Residuensatz reicht es, das Verhalten an genau diesen 2 Punkten abzulesen!',
      question:
        'Bewege den Slider für den Kontur-Radius $R$: Ab welchem $R$ fängt die obere Halbkreis-Kontur beide oberen Pole $z_1, z_2$ ein?',
      animation: {
        scene: 'contour-semicircle',
        controls: [{ id: 'r', label: 'Kontur-Radius R', min: 0.5, max: 2.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Halbkreis-Kontur & Cauchys Residuensatz',
      explanation:
        'Wir schließen die reelle Strecke $[-R, R]$ durch einen großen Halbkreis $\\Gamma_R$ in der oberen Halbebene zu einer geschlossenen Schleife $\\gamma_R$. Fällt $|f(z)|$ mindestens wie $\\dfrac{1}{R^2}$ ab, verschwindet das Bogenintegral $\\int_{\\Gamma_R} f(z)\\,dz \\to 0$ für $R \\to \\infty$ – und das gesuchte reelle Integral ist exakt $2\\pi i$ mal die Summe der Residuen aller Pole in der oberen Halbebene!',
      formulaLatex:
        '\\int_{-\\infty}^{\\infty} f(x)\\,dx = 2\\pi i \\sum_{\\operatorname{Im}(z_k) > 0} \\operatorname{Res}(f, z_k)',
      prerequisites: ['Komplexe Wurzeln $e^{i\\theta}$', 'Einfaches Residuum $\\operatorname{Res}\\!\\left(\\dfrac{P}{Q}, z_0\\right) = \\dfrac{P(z_0)}{Q\'(z_0)}$'],
      patternSignature: {
        clues: [
          'Reelles Integral $\\int_{-\\infty}^{\\infty} \\dfrac{P(x)}{Q(x)}\\,dx$ ohne reelle Nullstellen im Nenner und mit $\\deg Q \\ge \\deg P + 2$',
          'Auch für $\\int_{-\\infty}^{\\infty} \\dfrac{\\cos(ax)}{Q(x)}\\,dx$ über $\\operatorname{Re}\\oint \\dfrac{e^{iaz}}{Q(z)}\\,dz$ (Jordans Lemma)',
        ],
        firstMoveLatex: 'Q(z) = 0 \\text{ lösen} \\implies \\text{nur Pole mit } \\operatorname{Im}(z_k) > 0 \\text{ einsammeln}',
        warning:
          'Sammle **ausschließlich** die Pole in der oberen Halbebene ($\\operatorname{Im}(z_k) > 0$) ein – und prüfe, dass kein Pol direkt auf der reellen Achse liegt!',
      },
      animation: {
        scene: 'contour-semicircle',
        controls: [{ id: 'r', label: 'Kontur-Radius R', min: 0.5, max: 2.8, step: 0.1, defaultValue: 2.2 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Residuen-Rechnung für $\\int_{-\\infty}^{\\infty} \\dfrac{1}{x^4 + 1}\\,dx = \\dfrac{\\pi}{\\sqrt{2}}$',
      goalLatex:
        '\\int_{-\\infty}^{\\infty} \\dfrac{1}{x^4 + 1}\\,dx = \\dfrac{\\pi}{\\sqrt{2}}',
      intro: 'Vier klare Schritte: Pole finden, Residuen über $\\dfrac{1}{4z^3}$ berechnen, summieren.',
      steps: [
        {
          id: 's1',
          title: 'Die beiden oberen Pole von $z^4 + 1 = 0$ bestimmen',
          formulaLatex:
            'z^4 = -1 = e^{i(\\pi + 2k\\pi)} \\implies z_1 = e^{i\\frac{\\pi}{4}}, \\quad z_2 = e^{i\\frac{3\\pi}{4}} \\quad (\\operatorname{Im} > 0)',
          ruleTag: 'Komplexe Wurzeln',
          whyDetail:
            'Die vier 4. Wurzeln aus $-1$ liegen bei den Winkeln $45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$. Genau $z_1$ und $z_2$ liegen in der oberen Halbebene.',
        },
        {
          id: 's2',
          title: 'Residuum-Formel für einfache Pole anwenden',
          formulaLatex:
            '\\operatorname{Res}\\!\\left(\\dfrac{1}{z^4 + 1}, z_k\\right) = \\dfrac{1}{4z_k^3} = \\dfrac{z_k}{4z_k^4} = -\\dfrac{z_k}{4}',
          ruleTag: 'Genialer Trick: $z_k^4 = -1$',
          whyDetail:
            'Statt $z_k^3$ mühsam auszurechnen, erweitern wir mit $z_k$ und nutzen $z_k^4 = -1$! So ist jedes Residuum einfach $-\\dfrac{z_k}{4}$!',
          checkpoint: {
            prompt: 'Was ergibt die Summe der beiden oberen Pole $z_1 + z_2 = e^{i\\frac{\\pi}{4}} + e^{i\\frac{3\\pi}{4}}$?',
            options: [
              { id: 'a', labelLatex: 'i\\sqrt{2}' },
              { id: 'b', labelLatex: '\\sqrt{2}' },
              { id: 'c', labelLatex: '0' },
            ],
            correctOptionId: 'a',
            explanation:
              '$\\left(\\dfrac{\\sqrt{2}}{2} + i\\dfrac{\\sqrt{2}}{2}\\right) + \\left(-\\dfrac{\\sqrt{2}}{2} + i\\dfrac{\\sqrt{2}}{2}\\right) = i\\sqrt{2}$ – die Realteile heben sich symmetrisch auf!',
          },
        },
        {
          id: 's3',
          title: 'In den Residuensatz $2\\pi i (\\operatorname{Res}(z_1) + \\operatorname{Res}(z_2))$ einsetzen',
          formulaLatex:
            'I = 2\\pi i \\left(-\\dfrac{z_1 + z_2}{4}\\right) = 2\\pi i \\left(-\\dfrac{i\\sqrt{2}}{4}\\right) = \\dfrac{-2i^2\\pi\\sqrt{2}}{4} = \\dfrac{\\pi\\sqrt{2}}{2} = \\dfrac{\\pi}{\\sqrt{2}}',
          ruleTag: 'Residuensatz',
          whyDetail:
            'Wegen $-i^2 = +1$ kürzt sich das imaginäre $i$ komplett heraus – übrig bleibt das rein reelle Ergebnis $\\dfrac{\\pi}{\\sqrt{2}}$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom reellen Problem zum 3-Zeilen-Residuum',
      recapProblem: 'Gesucht war $\\int_{-\\infty}^{\\infty} \\dfrac{1}{x^4 + 1}\\,dx$.',
      solutionStepsLatex: [
        '\\operatorname{Res}(z_k) = -\\dfrac{z_k}{4}, \\qquad z_1 + z_2 = i\\sqrt{2}',
        'I = 2\\pi i\\left(-\\dfrac{i\\sqrt{2}}{4}\\right) = \\dfrac{\\pi}{\\sqrt{2}}',
      ],
      finalAnswer: 'Der Ausflug in $\\mathbb{C}$ erledigt $\\int_{-\\infty}^{\\infty} \\dfrac{dx}{x^{2n} + 1}$ für JEDES $n$ in wenigen Zeilen!',
      takeaway: 'Cauchys Residuensatz ist die Krone der Integrationstechniken – der Weg durch $\\mathbb{C}$ ist oft kürzer als jeder Weg in $\\mathbb{R}$.',
      animation: {
        scene: 'contour-semicircle',
        controls: [{ id: 'r', label: 'Kontur-Radius R', min: 0.5, max: 2.8, step: 0.1, defaultValue: 2.5 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Residuum-Check an $\\dfrac{1}{z^2 + 1}$',
      prompt: 'Welchen einzigen Pol in der oberen Halbebene hat $f(z) = \\dfrac{1}{z^2 + 1}$, und was ist $2\\pi i \\cdot \\operatorname{Res}(f, z_1)$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'z_1 = i, \\; \\operatorname{Res} = \\dfrac{1}{2i} \\implies 2\\pi i \\cdot \\dfrac{1}{2i} = \\pi' },
          { id: 'b', latex: 'z_1 = -i \\implies -\\pi' },
          { id: 'c', latex: 'z_1 = 1 \\implies 2\\pi' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Für $Q(z) = z^2 + 1$ ist $Q\'(z) = 2z$, also $\\operatorname{Res}(f, i) = \\dfrac{1}{2i}$.',
      solutionExplanation: 'Perfekte Übereinstimmung mit dem reellen Ergebnis $\\int_{-\\infty}^{\\infty} \\dfrac{dx}{x^2+1} = \\pi$!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Warum muss das Bogenintegral verschwinden?',
      prompt: 'Warum darfst du die Halbkreis-Kontur für $\\int_{-\\infty}^{\\infty} \\dfrac{x}{x^2 + 1}\\,dx$ NICHT blind mit $\\int_{\\Gamma_R} \\to 0$ abschätzen?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $\\left|\\dfrac{z}{z^2+1}\\right| \\sim \\dfrac{1}{R}$ ist und die Bogenlänge $\\pi R$ beträgt – das Produkt $\\dfrac{1}{R}\\cdot \\pi R = \\pi$ geht NICHT gegen $0$!' },
          { id: 'b', text: 'Weil $z^2 + 1$ keine Pole hat' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe die Standard-Bedingung $\\deg Q \\ge \\deg P + 2$!',
      solutionExplanation:
        'Ohne $\\deg Q \\ge \\deg P + 2$ verschwindet das Bogenintegral nicht gegen $0$ (tatsächlich liefert der obere Halbkreis $i\\pi$, der das reelle Integral nicht direkt abbildet).',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Konturintegration & Residuensatz',
      keyTakeaways: [
        'Für rationale Integrale mit $\\deg Q \\ge \\deg P + 2$ und ohne reelle Pole gilt $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 2\\pi i \\sum_{\\operatorname{Im}>0} \\operatorname{Res}(f, z_k)$.',
        'Bei einfachen Polen $Q(z_0) = 0$ gilt die Blitzformel $\\operatorname{Res}(P/Q, z_0) = \\dfrac{P(z_0)}{Q\'(z_0)}$.',
      ],
      keyFormulasLatex: [
        { label: 'Residuensatz', latex: '\\int_{-\\infty}^{\\infty} f(x)\\,dx = 2\\pi i \\sum_{\\operatorname{Im}(z_k) > 0} \\operatorname{Res}(f, z_k)' },
      ],
      pitfallWarning:
        'Prüfe immer BEIDES: keine Pole auf der reellen Achse UND dass das Bogenintegral $\\int_{\\Gamma_R} f(z)\\,dz \\to 0$ geht!',
    },
  ],
};

export const TECHNIQUES_WAVE3_LESSONS: Lesson[] = [
  LESSON_TECH_CHEBYSHEV,
  LESSON_TECH_ODE_INTEGRAL,
  LESSON_TECH_FOURIER_PARSEVAL,
  LESSON_TECH_RAMANUJAN_MASTER,
  LESSON_TECH_CONTOUR_RESIDUE,
];
