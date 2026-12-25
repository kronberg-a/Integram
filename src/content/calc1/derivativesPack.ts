import type { Lesson } from '@/types/lesson';

/**
 * Calculus 1 – Ableitungsregeln-Paket (5 vollständige Lektionen):
 * 1. Potenz- & Summenregel
 * 2. Quotientenregel
 * 3. Kettenregel
 * 4. Elementare Ableitungen (sin, cos, e^x, ln x)
 * 5. Implizite Differentiation & Regel von L'Hôpital
 */

export const LESSON_C1_POWER_SUM_RULE: Lesson = {
  id: 'c1-07-power-sum-rule',
  courseId: 'calc1',
  moduleId: 'c1-m2-derivatives',
  order: 2,
  title: 'Potenz- & Summenregel',
  subtitle: 'Warum $(x^n)\' = n \\cdot x^{n-1}$ gilt – lückenlos über den Binomischen Lehrsatz',
  estimatedMinutes: 6,
  concepts: ['Potenzregel $(x^n)\' = n \\cdot x^{n-1}$', 'Linearität $(a\\cdot f + b\\cdot g)\' = a\\cdot f\' + b\\cdot g\'$'],
  keywords: ['Potenzregel', 'Summenregel', 'Faktorregel', 'Binomischer Lehrsatz', 'Polynome'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Physik & Geschwindigkeit',
      title: 'Wie schnell fällt ein Stein bei $s(t) = 5 \\cdot t^2$ oder $f(x) = x^7$?',
      story:
        'Für $x^2$ konntest du $(x+h)^2$ noch im Kopf ausmultiplizieren. Doch was ist bei $f(x) = x^{10}$ oder einem Polynom wie $3 \\cdot x^5 - 2 \\cdot x^3 + 7$? Niemand will jedes Mal zehn Klammern per Hand ausmultiplizieren.',
      question:
        'Gibt es ein allgemeines Gesetz, mit dem wir JEDE Potenz $x^n$ und jede Summe von Funktionen in Sekunden exakt ableiten können?',
      animation: {
        scene: 'secant-to-tangent',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.5, step: 0.02, defaultValue: 0.8 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Potenzregel & Linearität der Ableitung',
      explanation:
        'Der Exponent $n$ wandert als Faktor nach vorne und wird im Exponenten um $1$ verringert. Außerdem darf man Summen gliedweise ableiten und konstante Faktoren einfach stehen lassen.',
      formulaLatex: "\\dfrac{d}{dx}\\left(x^n\\right) = n \\cdot x^{n-1} \\qquad \\text{und} \\qquad (a \\cdot f + b \\cdot g)' = a \\cdot f' + b \\cdot g'",
      prerequisites: ['Binomischer Lehrsatz $(x+h)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} h^k$', 'Grenzwertsätze'],
      tokenLinks: [
        {
          id: 'exp',
          latex: 'n',
          color: 'amber',
          meaning: 'Der alte Exponent fällt als Vorfaktor nach vorne.',
          highlightKey: 'slope',
        },
        {
          id: 'pow',
          latex: 'x^{n-1}',
          color: 'blue',
          meaning: 'Der Grad sinkt beim Ableiten genau um eins.',
          highlightKey: 'tangent',
        },
      ],
      animation: {
        scene: 'secant-to-tangent',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.5, step: 0.02, defaultValue: 0.35 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung von $(x^n)\' = n \\cdot x^{n-1}$',
      goalLatex: "\\lim_{h \\to 0} \\dfrac{(x+h)^n - x^n}{h} = n \\cdot x^{n-1}",
      intro: 'Wir beweisen die Potenzregel für alle natürlichen Zahlen $n \\in \\mathbb{N}$ ohne einen einzigen übersprungenen Rechenschritt.',
      steps: [
        {
          id: 's1',
          title: 'Differenzenquotient für $f(x) = x^n$ aufstellen',
          formulaLatex: "f'(x) = \\lim_{h \\to 0} \\dfrac{(x+h)^n - x^n}{h}",
          ruleTag: 'Definition',
          whyDetail:
            'Wir setzen $f(x) = x^n$ direkt in die Definition der Ableitung ein. Direkte Einsetzung von $h = 0$ liefert den unbestimmten Ausdruck $\\dfrac{0}{0}$ – wir müssen also $h$ aus dem Zähler herauskürzen.',
        },
        {
          id: 's2',
          title: 'Binomischen Lehrsatz auf $(x+h)^n$ anwenden',
          formulaLatex: "(x+h)^n = x^n + \\binom{n}{1} \\cdot x^{n-1} \\cdot h + \\binom{n}{2} \\cdot x^{n-2} \\cdot h^2 + \\dots + h^n",
          ruleTag: 'Binomischer Lehrsatz',
          whyDetail:
            'Wenn wir $(x+h)\\cdot(x+h)\\cdots(x+h)$ ausmultiplizieren, wählen wir aus $n$ Klammern entweder $0$-mal das $h$ (ergibt $x^n$), genau $1$-mal das $h$ (dafür gibt es $\\binom{n}{1} = n$ Möglichkeiten, ergibt $n \\cdot x^{n-1} \\cdot h$), oder $2$-mal, $3$-mal, ..., $n$-mal das $h$.',
        },
        {
          id: 's3',
          title: '$x^n$ subtrahieren und $h$ im Zähler ausklammern',
          formulaLatex: "= \\lim_{h \\to 0} \\dfrac{n \\cdot x^{n-1} \\cdot h + \\binom{n}{2} \\cdot x^{n-2} \\cdot h^2 + \\dots + h^n}{h}",
          ruleTag: 'Kürzen vorbereiten',
          checkpoint: {
            prompt: 'Was passiert mit dem führenden Term $x^n$ im Zähler?',
            options: [
              { id: 'a', labelText: 'Er hebt sich exakt gegen $-x^n$ auf ($x^n - x^n = 0$)' },
              { id: 'b', labelText: 'Er wird durch $h$ geteilt und verschwindet' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! $x^n - x^n = 0$. Dadurch enthält jeder verbleibende Summand im Zähler mindestens einen Faktor $h$.',
          },
          whyDetail:
            'Durch $(x^n - x^n) = 0$ fällt der einzige Term ohne $h$ weg. Alle übrigen Summanden tragen mindestens den Faktor $h^1$, sodass wir $h$ sauber ausklammern können.',
        },
        {
          id: 's4',
          title: 'Durch $h \\neq 0$ kürzen',
          formulaLatex: "= \\lim_{h \\to 0} \\left( n \\cdot x^{n-1} + \\binom{n}{2} \\cdot x^{n-2} \\cdot h + \\dots + h^{n-1} \\right)",
          ruleTag: 'Kürzen (h ≠ 0)',
          animation: {
            scene: 'secant-to-tangent',
            controls: [{ id: 'h', label: 'h → 0 testen', min: 0.02, max: 1.5, step: 0.02, defaultValue: 0.08 }],
          },
          whyDetail:
            'Beim Grenzwert $h \\to 0$ betrachten wir stets $h \\neq 0$. Daher dürfen wir den Faktor $h$ in Zähler und Nenner exakt kürzen: $\\dfrac{h^k}{h} = h^{k-1}$. Im ersten Summanden fällt $h$ ganz weg, in allen weiteren bleibt mindestens $h^1$ stehen.',
        },
        {
          id: 's5',
          title: 'Grenzwert $h \\to 0$ ausführen',
          formulaLatex: "= n \\cdot x^{n-1} + 0 + \\dots + 0 = n \\cdot x^{n-1}",
          ruleTag: 'Limes h → 0',
          whyDetail:
            'Jeder Summand ab dem zweiten enthält mindestens einen Faktor $h$. Für $h \\to 0$ gehen alle diese Terme gegen $0$. Übrig bleibt exakt $n \\cdot x^{n-1}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Polynome in Sekunden exakt ableiten!',
      recapProblem: 'Wie lautet die Ableitung von $f(x) = 3 \\cdot x^5 - 2 \\cdot x^3 + 7$?',
      solutionStepsLatex: [
        "f'(x) = 3 \\cdot \\left(5 \\cdot x^{4}\\right) - 2 \\cdot \\left(3 \\cdot x^{2}\\right) + 0",
        "f'(x) = 15 \\cdot x^4 - 6 \\cdot x^2",
      ],
      finalAnswer: 'Jeder Summand wird einzeln abgeleitet, Konstanten wie $+7$ fallen weg ($7\' = 0$).',
      takeaway: 'Die Potenzregel gilt sogar für alle reellen Exponenten $r \\in \\mathbb{R}$ (z. B. $\\sqrt{x} = x^{\\frac{1}{2}}$ oder $\\dfrac{1}{x} = x^{-1}$)!',
      animation: {
        scene: 'secant-to-tangent',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.5, step: 0.02, defaultValue: 0.04 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Wurzel als Potenz ableiten',
      prompt: 'Schreibe $f(x) = \\sqrt{x} = x^{\\frac{1}{2}}$ und wende die Potenzregel an. Was ist $f\'(x)$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{1}{2 \\cdot \\sqrt{x}}" },
          { id: 'b', latex: "\\dfrac{1}{\\sqrt{x}}" },
          { id: 'c', latex: "2 \\cdot \\sqrt{x}" },
          { id: 'd', latex: "\\dfrac{1}{2} \\cdot \\sqrt{x}" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Ziehe $\\dfrac{1}{2}$ nach vorne und bilde den neuen Exponenten $\\dfrac{1}{2} - 1 = -\\dfrac{1}{2}$.',
      solutionExplanation:
        'Mit $r = \\dfrac{1}{2}$ gilt $\\left(x^{\\frac{1}{2}}\\right)\' = \\dfrac{1}{2} \\cdot x^{-\\frac{1}{2}} = \\dfrac{1}{2 \\cdot \\sqrt{x}}$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Potenz- & Summenregel sitzen',
      keyFormulasLatex: [
        { label: 'Potenzregel', latex: "(x^r)' = r \\cdot x^{r-1}" },
        { label: 'Konstante', latex: "(c)' = 0" },
        { label: 'Linearität', latex: "(a \\cdot f + b \\cdot g)' = a \\cdot f' + b \\cdot g'" },
      ],
      keyTakeaways: [
        'Die Potenzregel folgt direkt aus dem zweiten Term des Binomischen Lehrsatzes $\\binom{n}{1} x^{n-1} h$.',
        'Wurzeln und Brüche wie $\\dfrac{1}{x^3} = x^{-3}$ zuerst in Potenzschreibweise umschreiben!',
      ],
      pitfallWarning:
        'Achtung bei $2^x$: Hier steht $x$ im Exponenten, NICHT in der Basis! Die Potenzregel gilt NUR für $x^r$ mit fester Hochzahl $r$, niemals für $a^x$.',
    },
  ],
};

export const LESSON_C1_QUOTIENT_RULE: Lesson = {
  id: 'c1-08-quotient-rule',
  courseId: 'calc1',
  moduleId: 'c1-m2-derivatives',
  order: 4,
  title: 'Die Quotientenregel',
  subtitle: 'Brüche sauber ableiten – hergeleitet ohne Auswendiglernen über Produkt- & Reziprokenregel',
  estimatedMinutes: 6,
  concepts: ['Reziprokenregel $\\left(\\dfrac{1}{g}\\right)\' = -\\dfrac{g\'}{g^2}$', 'Quotientenregel $\\left(\\dfrac{f}{g}\\right)\' = \\dfrac{f\'g - fg\'}{g^2}$'],
  keywords: ['Quotientenregel', 'Bruch', 'Ableitung', 'Tangens', 'Reziprokenregel'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Gebrochenrationale Funktionen',
      title: 'Wie leitet man $\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)}$ exakt ab?',
      story:
        'In Physik und Analysis treten überall Brüche aus Funktionen auf – vom Widerstand $\\dfrac{U(t)}{I(t)}$ bis zum Tangens $\\dfrac{\\sin(x)}{\\cos(x)}$. Doch genau wie bei Produkten gilt: $\\left(\\dfrac{f}{g}\\right)\' \\neq \\dfrac{f\'}{g\'}$!',
      question:
        'Wie leiten wir einen Quotienten $\\dfrac{f(x)}{g(x)}$ lückenlos ab – und warum steht im Zähler ein Minuszeichen?',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Quotientenregel (NAZ minus ZAN durch N²)',
      explanation:
        'Um einen Bruch $\\dfrac{f(x)}{g(x)}$ abzuleiten, bildet man die Differenz aus „Ableitung Zähler mal Nenner“ minus „Zähler mal Ableitung Nenner“ und teilt durch das Quadrat des Nenners.',
      formulaLatex: "\\left(\\dfrac{f(x)}{g(x)}\\right)' = \\dfrac{f'(x) \\cdot g(x) - f(x) \\cdot g'(x)}{\\bigl(g(x)\\bigr)^2}",
      prerequisites: ['$f, g$ differenzierbar an der Stelle $x$', '$g(x) \\neq 0$ (sonst Division durch Null!)'],
      tokenLinks: [
        {
          id: 'num1',
          latex: "f'(x) \\cdot g(x)",
          color: 'emerald',
          meaning: 'Zuerst den Zähler ableiten und mit dem Nenner multiplizieren.',
          highlightKey: 'dg',
        },
        {
          id: 'num2',
          latex: "- f(x) \\cdot g'(x)",
          color: 'rose',
          meaning: 'Das Minus entsteht, weil ein wachsender Nenner $g(x)$ den Bruch KLEINER macht!',
          highlightKey: 'corner',
        },
      ],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung der Quotientenregel',
      goalLatex: "\\left(\\dfrac{f}{g}\\right)' = \\dfrac{f' \\cdot g - f \\cdot g'}{g^2}",
      intro: 'Wir zeigen zuerst die Ableitung von $\\dfrac{1}{g(x)}$ direkt über den Differenzenquotienten und wenden dann die Produktregel an.',
      steps: [
        {
          id: 's1',
          title: 'Schritt 1: Reziprokenregel $\\left(\\dfrac{1}{g(x)}\\right)\'$ ansetzen',
          formulaLatex: "\\left(\\dfrac{1}{g(x)}\\right)' = \\lim_{h \\to 0} \\dfrac{\\dfrac{1}{g(x+h)} - \\dfrac{1}{g(x)}}{h}",
          ruleTag: 'Definition',
          whyDetail:
            'Wir starten mit dem Spezialfall $f(x) = 1$, also dem Kehrwert $\\dfrac{1}{g(x)}$. Da $g(x) \\neq 0$ und $g$ stetig ist, gilt auch $g(x+h) \\neq 0$ für hinreichend kleine $h$.',
        },
        {
          id: 's2',
          title: 'Doppelbruch im Zähler auf gemeinsamen Nenner bringen',
          formulaLatex: "= \\lim_{h \\to 0} \\dfrac{\\dfrac{g(x) - g(x+h)}{g(x+h) \\cdot g(x)}}{h} = \\lim_{h \\to 0} \\left( -\\dfrac{g(x+h) - g(x)}{h} \\cdot \\dfrac{1}{g(x+h) \\cdot g(x)} \\right)",
          ruleTag: 'Bruchrechnung',
          checkpoint: {
            prompt: 'Warum taucht hier das Minuszeichen vor dem Bruch auf?',
            options: [
              { id: 'a', labelText: 'Weil $g(x) - g(x+h) = -\\bigl(g(x+h) - g(x)\\bigr)$ ist' },
              { id: 'b', labelText: 'Weil $h$ immer negativ ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Exakt! Durch das Umdrehen der Differenz entsteht exakt der Differenzenquotient von $g$ mit einem Minus davor.',
          },
          whyDetail:
            'Wir erweitern $\\dfrac{1}{g(x+h)}$ mit $g(x)$ und $\\dfrac{1}{g(x)}$ mit $g(x+h)$. Danach ziehen wir $-1$ aus $g(x) - g(x+h)$ heraus und ordnen das $h$ im Nenner unter die Differenz.',
        },
        {
          id: 's3',
          title: 'Grenzwert $h \\to 0$ für den Kehrwert bilden',
          formulaLatex: "\\left(\\dfrac{1}{g(x)}\\right)' = -g'(x) \\cdot \\dfrac{1}{g(x) \\cdot g(x)} = -\\dfrac{g'(x)}{\\bigl(g(x)\\bigr)^2}",
          ruleTag: 'Stetigkeit + Lim',
          whyDetail:
            'Der erste Faktor strebt gegen $-g\'(x)$. Weil $g$ differenzierbar und damit stetig ist, gilt $\\lim_{h\\to 0} g(x+h) = g(x)$. Im Nenner entsteht also $g(x) \\cdot g(x) = g(x)^2$.',
        },
        {
          id: 's4',
          title: 'Produktregel auf $\\dfrac{f(x)}{g(x)} = f(x) \\cdot \\dfrac{1}{g(x)}$ anwenden',
          formulaLatex: "\\left(f(x) \\cdot \\dfrac{1}{g(x)}\\right)' = f'(x) \\cdot \\dfrac{1}{g(x)} + f(x) \\cdot \\left(-\\dfrac{g'(x)}{\\bigl(g(x)\\bigr)^2}\\right)",
          ruleTag: 'Produktregel',
          whyDetail:
            'Jeder Bruch ist ein Produkt aus Zähler $f(x)$ und Kehrwert $\\dfrac{1}{g(x)}$. Mit der Produktregel leiten wir erst $f(x)$ ab und addieren dann $f(x)$ mal der gerade bewiesenen Ableitung von $\\dfrac{1}{g(x)}$.',
        },
        {
          id: 's5',
          title: 'Auf den Hauptnenner $\\bigl(g(x)\\bigr)^2$ erweitern',
          formulaLatex: "= \\dfrac{f'(x) \\cdot g(x)}{\\bigl(g(x)\\bigr)^2} - \\dfrac{f(x) \\cdot g'(x)}{\\bigl(g(x)\\bigr)^2} = \\dfrac{f'(x) \\cdot g(x) - f(x) \\cdot g'(x)}{\\bigl(g(x)\\bigr)^2}",
          ruleTag: 'Erweitern',
          whyDetail:
            'Wir erweitern den ersten Bruch oben und unten mit $g(x)$ und fassen beide Brüche auf dem gemeinsamen Nenner $\\bigl(g(x)\\bigr)^2$ zusammen. Fertig!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Die Ableitung von $\\tan(x)$ elegant hergeleitet!',
      recapProblem: 'Was ist die Ableitung von $\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)}$?',
      solutionStepsLatex: [
        "\\left(\\dfrac{\\sin(x)}{\\cos(x)}\\right)' = \\dfrac{\\cos(x) \\cdot \\cos(x) - \\sin(x) \\cdot (-\\sin(x))}{\\cos^2(x)}",
        "= \\dfrac{\\cos^2(x) + \\sin^2(x)}{\\cos^2(x)} = \\dfrac{1}{\\cos^2(x)} = 1 + \\tan^2(x)",
      ],
      finalAnswer: 'Mit dem trigonometrischen Pythagoras $\\sin^2(x) + \\cos^2(x) = 1$ kollabiert der Zähler zu exakt $1$!',
      takeaway: 'Die Quotientenregel ist kein mysteriöses Rezept – sie ist einfach Produktregel + Kehrwertableitung.',
      animation: {
        scene: 'secant-to-tangent',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.5, step: 0.02, defaultValue: 0.05 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Quotientenregel anwenden',
      prompt: 'Berechne die Ableitung von $h(x) = \\dfrac{x}{x + 1}$ für $x \\neq -1$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{1}{(x+1)^2}" },
          { id: 'b', latex: "\\dfrac{2x + 1}{(x+1)^2}" },
          { id: 'c', latex: "\\dfrac{-1}{(x+1)^2}" },
          { id: 'd', latex: "1" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $f(x) = x$ ($f\' = 1$) und $g(x) = x + 1$ ($g\' = 1$). Achte auf das Minus im Zähler!',
      solutionExplanation:
        '$h\'(x) = \\dfrac{1 \\cdot (x+1) - x \\cdot 1}{(x+1)^2} = \\dfrac{x + 1 - x}{(x+1)^2} = \\dfrac{1}{(x+1)^2}$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Quotientenregel gemeistert',
      keyFormulasLatex: [
        { label: 'Quotientenregel', latex: "\\left(\\dfrac{f}{g}\\right)' = \\dfrac{f' \\cdot g - f \\cdot g'}{g^2}" },
        { label: 'Tangens-Ableitung', latex: "(\\tan x)' = \\dfrac{1}{\\cos^2(x)}" },
      ],
      keyTakeaways: [
        'Die Reihenfolge im Zähler ist wegen des Minuszeichens entscheidend: erst $f\' \\cdot g$, dann $- f \\cdot g\'$.',
        'Steht im Zähler nur eine Konstante (z. B. $\\dfrac{5}{x^3} = 5 \\cdot x^{-3}$), ist die Potenzregel meist schneller.',
      ],
      pitfallWarning:
        'Vertauscht man die Reihenfolge im Zähler ($fg\' - f\'g$), dreht sich das Vorzeichen der gesamten Ableitung um!',
    },
  ],
};

export const LESSON_C1_CHAIN_RULE: Lesson = {
  id: 'c1-09-chain-rule',
  courseId: 'calc1',
  moduleId: 'c1-m2-derivatives',
  order: 5,
  title: 'Die Kettenregel',
  subtitle: 'Verschachtelte Funktionen ableiten: Äußere Ableitung mal innere Ableitung',
  estimatedMinutes: 7,
  concepts: ['Verkettung $h(x) = f(g(x))$', 'Kettenregel $\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx}$'],
  keywords: ['Kettenregel', 'Verkettung', 'innere Ableitung', 'äußere Ableitung', 'Leibniz'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Gekoppelte Zahnräder',
      title: 'Wie verketten sich Änderungsraten bei $y = (x^2 + 1)^2$?',
      story:
        'Stell dir drei gekoppelte Messuhren vor: Drehknopf $x$ steuert den Zwischenwert $u = x^2 + 1$, und $u$ steuert das Ergebnis $y = u^2$. Wenn sich $x$ ein kleines Stück ändert, beschleunigt sich $u$ um den Faktor $2x$, und $y$ beschleunigt sich noch einmal um den Faktor $2u$.',
      question:
        'Wie hängen die drei Raten zusammen – und warum darf man die „innere Ableitung“ niemals vergessen?',
      animation: {
        scene: 'chain-rule-gears',
        controls: [{ id: 'x', label: 'Eingang x', min: 0.2, max: 2.0, step: 0.1, defaultValue: 1.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Kettenregel (Äußere mal Innere)',
      explanation:
        'Leite zuerst die äußere Funktion $f$ ab und lass dabei das Innere $g(x)$ unangetastet stehen. Multipliziere das Ergebnis anschließend mit der Ableitung der inneren Funktion $g\'(x)$.',
      formulaLatex: "\\bigl(f(g(x))\\bigr)' = f'\\bigl(g(x)\\bigr) \\cdot g'(x) \\qquad \\Longleftrightarrow \\qquad \\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx}",
      prerequisites: ['$g$ differenzierbar in $x$', '$f$ differenzierbar in $u = g(x)$'],
      tokenLinks: [
        {
          id: 'outer',
          latex: "f'(g(x))",
          color: 'amber',
          meaning: 'Äußere Ableitung, ausgewertet am unveränderten inneren Term $u = g(x)$.',
          highlightKey: 'outer',
        },
        {
          id: 'inner',
          latex: "g'(x)",
          color: 'emerald',
          meaning: 'Innere Ableitung (Nachdifferenzieren): Wie schnell reagiert $u$ auf $x$?',
          highlightKey: 'inner',
        },
      ],
      animation: {
        scene: 'chain-rule-gears',
        controls: [{ id: 'x', label: 'Eingang x', min: 0.2, max: 2.0, step: 0.1, defaultValue: 1.3 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Saubere Herleitung der Kettenregel (inkl. Randfall!)',
      goalLatex: "\\lim_{h \\to 0} \\dfrac{f(g(x+h)) - f(g(x))}{h} = f'(g(x)) \\cdot g'(x)",
      intro: 'Der klassische Erweitern-Trick zeigt sofort die Intuition – und wir zeigen dir auch, wie die Analysis I den subtilen Sonderfall $\\Delta u = 0$ wasserdicht abfängt.',
      steps: [
        {
          id: 's1',
          title: 'Differenzenquotient der Verkettung aufstellen',
          formulaLatex: "\\bigl(f(g(x))\\bigr)' = \\lim_{h \\to 0} \\dfrac{f\\bigl(g(x+h)\\bigr) - f\\bigl(g(x)\\bigr)}{h}",
          ruleTag: 'Definition',
          whyDetail:
            'Wir setzen die verkettete Funktion $h(x) = f(g(x))$ in die Definition der Ableitung ein. Wir schreiben kurz $u = g(x)$ und $\\Delta u = g(x+h) - g(x)$, sodass $g(x+h) = u + \\Delta u$ gilt.',
        },
        {
          id: 's2',
          title: 'Mit $\\Delta u = g(x+h) - g(x)$ erweitern (falls $\\Delta u \\neq 0$)',
          formulaLatex: "= \\lim_{h \\to 0} \\left( \\dfrac{f(u + \\Delta u) - f(u)}{\\Delta u} \\cdot \\dfrac{g(x+h) - g(x)}{h} \\right)",
          ruleTag: 'Erweitern',
          animation: {
            scene: 'chain-rule-gears',
            controls: [{ id: 'x', label: 'Faktoren prüfen', min: 0.2, max: 2.0, step: 0.1, defaultValue: 1.5 }],
          },
          whyDetail:
            'Solange $\\Delta u = g(x+h) - g(x) \\neq 0$ ist, dürfen wir mit $\\dfrac{\\Delta u}{\\Delta u} = 1$ erweitern. Dadurch zerfällt der Ausdruck exakt in zwei Differenzenquotienten: den von $f$ an der Stelle $u$ und den von $g$ an der Stelle $x$.',
        },
        {
          id: 's3',
          title: 'Sonderfall $\\Delta u = 0$ über Carathéodory-Hilfsfunktion abfangen',
          formulaLatex: "\\varphi(v) := \\begin{cases} \\dfrac{f(v) - f(u)}{v - u} & \\text{für } v \\neq u \\\\[6pt] f'(u) & \\text{für } v = u \\end{cases}",
          ruleTag: 'Analysis-I-Beweis',
          whyDetail:
            'Was wäre, wenn $g$ konstant ist (dann ist $\\Delta u = 0$ und man dürfte nicht durch $\\Delta u$ teilen)? Genau dafür definieren wir die stetige Hilfsfunktion $\\varphi(v)$. Für ALLE $v$ (auch $v = u$!) gilt dann die divisionfreie Identität $f(v) - f(u) = \\varphi(v) \\cdot (v - u)$.',
        },
        {
          id: 's4',
          title: 'Grenzwert $h \\to 0$ ohne Division durch Null ausführen',
          formulaLatex: "\\lim_{h \\to 0} \\dfrac{f(g(x+h)) - f(g(x))}{h} = \\lim_{h \\to 0} \\varphi\\bigl(g(x+h)\\bigr) \\cdot \\lim_{h \\to 0} \\dfrac{g(x+h) - g(x)}{h} = f'\\bigl(g(x)\\bigr) \\cdot g'(x)",
          ruleTag: 'Stetigkeit + Lim',
          checkpoint: {
            prompt: 'Warum gilt $\\lim_{h \\to 0} \\varphi(g(x+h)) = f\'(g(x))$?',
            options: [
              { id: 'a', labelText: 'Weil $g$ stetig ist ($g(x+h) \\to u$) und $\\varphi$ in $u$ stetig mit Wert $f\'(u)$ ist' },
              { id: 'b', labelText: 'Weil $g(x+h)$ immer gleich $0$ ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Richtig! Genau deshalb funktioniert dieser Beweis lückenlos für JEDE differenzierbare Funktion $g$.',
          },
          whyDetail:
            'Da $g$ bei $x$ differenzierbar ist, ist $g$ dort stetig, also gilt $g(x+h) \\to g(x) = u$. Weil $\\varphi$ bei $u$ stetig ist, gilt $\\varphi(g(x+h)) \\to \\varphi(u) = f\'(u) = f\'(g(x))$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Beide Zahnräder multiplizieren sich!',
      recapProblem: 'Was ist die Ableitung von $y = (x^2 + 1)^2$?',
      solutionStepsLatex: [
        "\\text{Äußere Funktion: } f(u) = u^2 \\Rightarrow f'(u) = 2u",
        "\\text{Innere Funktion: } g(x) = x^2 + 1 \\Rightarrow g'(x) = 2x",
        "y'(x) = 2(x^2 + 1) \\cdot 2x = 4x \\cdot (x^2 + 1) = 4x^3 + 4x",
      ],
      finalAnswer: 'Probe durch Ausmultiplizieren: $(x^2+1)^2 = x^4 + 2x^2 + 1$, abgeleitet $4x^3 + 4x$ – exakt identisch!',
      takeaway: 'Die Kettenregel ist die mit Abstand wichtigste Ableitungsregel – und rückwärts gelesen wird sie zur Substitutionsregel beim Integrieren.',
      animation: {
        scene: 'chain-rule-gears',
        controls: [{ id: 'x', label: 'Eingang x', min: 0.2, max: 2.0, step: 0.1, defaultValue: 1.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Nachdifferenzieren per Term-Chips',
      prompt: 'Leite $h(x) = \\sin(3x^2)$ mit der Kettenregel ab:',
      interaction: {
        kind: 'term-chips',
        chips: ['\\cos(3x^2)', '\\cdot', '6x', '\\cos(6x)', '3x^2'],
        correctSequence: ['\\cos(3x^2)', '\\cdot', '6x'],
      },
      hint: 'Äußere Funktion ist $\\sin(u)$ mit Ableitung $\\cos(u)$, innere Funktion ist $u = 3x^2$ mit Ableitung $6x$.',
      solutionExplanation: '$(\\sin(3x^2))\' = \\cos(3x^2) \\cdot (3x^2)\' = 6x \\cdot \\cos(3x^2)$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Kettenregel gemeistert',
      keyFormulasLatex: [
        { label: 'Kettenregel', latex: "\\bigl(f(g(x))\\bigr)' = f'(g(x)) \\cdot g'(x)" },
        { label: 'Leibniz-Form', latex: "\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx}" },
      ],
      keyTakeaways: [
        'Äußere Funktion ableiten (Inneres bleibt stehen!) und mit der inneren Ableitung multiplizieren.',
        'Bei mehrfacher Verschachtelung $f(g(k(x)))$ arbeitet man sich wie bei einer Zwiebel von außen nach innen.',
      ],
      pitfallWarning:
        'Vergiss niemals das Nachdifferenzieren! $(e^{2x})\'$ ist NICHT $e^{2x}$, sondern $2 \\cdot e^{2x}$.',
    },
  ],
};

export const LESSON_C1_ELEMENTARY_DERIVATIVES: Lesson = {
  id: 'c1-10-elementary-derivatives',
  courseId: 'calc1',
  moduleId: 'c1-m2-derivatives',
  order: 6,
  title: 'Elementare Ableitungen',
  subtitle: 'Herleitung von $(\\sin x)\' = \\cos x$, $(e^x)\' = e^x$ und $(\\ln x)\' = \\dfrac{1}{x}$',
  estimatedMinutes: 7,
  concepts: ['Ableitung von $\\sin(x)$ & $e^x$', 'Umkehrregel für $(\\ln x)\' = \\dfrac{1}{x}$'],
  keywords: ['Sinus', 'Cosinus', 'Exponentialfunktion', 'Logarithmus', 'Umkehrfunktion'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Naturgesetze',
      title: 'Warum ist $(\\sin x)\' = \\cos x$ und $(e^x)\' = e^x$ kein Zufall?',
      story:
        'In der Schule lernt man eine Tabelle auswendig: $(\\sin x)\' = \\cos x$, $(e^x)\' = e^x$, $(\\ln x)\' = \\dfrac{1}{x}$. Doch woher kommen diese drei Grundbausteine der gesamten Physik eigentlich?',
      question:
        'Wie leiten wir alle drei berühmtesten Ableitungen lückenlos aus den Grenzwerten her – inklusive der Umkehrregel für $\\ln(x)$?',
      animation: {
        scene: 'limit-epsilon-delta',
        controls: [{ id: 'x', label: 'Winkel x (rad)', min: 0.05, max: 1.5, step: 0.02, defaultValue: 0.6 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die drei elementaren Grundableitungen',
      explanation:
        'Im Bogenmaß geht $\\sin(x)$ beim Ableiten exakt in $\\cos(x)$ über. Die Funktion $e^x$ ist ihre eigene Ableitung, und ihre Umkehrfunktion $\\ln(x)$ hat die Ableitung $\\dfrac{1}{x}$.',
      formulaLatex: "(\\sin x)' = \\cos x \\qquad (e^x)' = e^x \\qquad (\\ln x)' = \\dfrac{1}{x}",
      prerequisites: ['$\\lim_{h\\to 0} \\dfrac{\\sin h}{h} = 1$ (nur im Bogenmaß!)', 'Kettenregel'],
      animation: {
        scene: 'euler-compound',
        controls: [{ id: 'n', label: 'Unterteilungen n', min: 1, max: 60, step: 1, defaultValue: 18 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Alle drei Herleitungen Schritt für Schritt',
      goalLatex: "(\\sin x)' = \\cos x, \\quad (e^x)' = e^x, \\quad (\\ln x)' = \\dfrac{1}{x}",
      intro: 'Jede der drei Formeln nutzt genau ein Werkzeug, das wir bereits bewiesen haben.',
      steps: [
        {
          id: 's1',
          title: 'Sinus: Additionstheorem im Differenzenquotienten',
          formulaLatex: "\\dfrac{\\sin(x+h) - \\sin(x)}{h} = \\dfrac{\\sin(x)\\cos(h) + \\cos(x)\\sin(h) - \\sin(x)}{h}",
          ruleTag: 'Additionstheorem',
          whyDetail:
            'Wir verwenden die Identität $\\sin(x+h) = \\sin(x)\\cdot\\cos(h) + \\cos(x)\\cdot\\sin(h)$, um die Variable $h$ aus dem Sinus zu befreien.',
        },
        {
          id: 's2',
          title: 'Sinus: Umsortieren und Grenzwerte einsetzen',
          formulaLatex: "= \\sin(x) \\cdot \\underbrace{\\dfrac{\\cos(h) - 1}{h}}_{\\to\\, 0} + \\cos(x) \\cdot \\underbrace{\\dfrac{\\sin(h)}{h}}_{\\to\\, 1} \\;\\xrightarrow{h\\to 0}\\; \\cos(x)",
          ruleTag: 'Fundamentalgrenzwert',
          whyDetail:
            'Wir wissen bereits $\\lim_{h\\to 0}\\dfrac{\\sin h}{h} = 1$. Für den ersten Bruch erweitern wir mit $\\cos(h)+1$: $\\dfrac{\\cos^2(h)-1}{h(\\cos h + 1)} = -\\dfrac{\\sin h}{h}\\cdot\\dfrac{\\sin h}{\\cos h + 1} \\to -1 \\cdot \\dfrac{0}{2} = 0$. Übrig bleibt exakt $\\cos(x)$!',
        },
        {
          id: 's3',
          title: 'Exponentialfunktion: $e^x$ ausklammern',
          formulaLatex: "\\lim_{h \\to 0} \\dfrac{e^{x+h} - e^x}{h} = \\lim_{h \\to 0} \\dfrac{e^x \\cdot e^h - e^x}{h} = e^x \\cdot \\underbrace{\\lim_{h \\to 0} \\dfrac{e^h - 1}{h}}_{=\\, 1} = e^x",
          ruleTag: 'Potenzgesetz',
          whyDetail:
            'Nach dem Potenzgesetz gilt $e^{x+h} = e^x \\cdot e^h$. Wir ziehen $e^x$ vor den Limes. Die Eulersche Zahl $e$ ist gerade so definiert, dass die Steigung von $e^h$ bei $h = 0$ exakt $1$ beträgt!',
        },
        {
          id: 's4',
          title: 'Logarithmus: Identität $e^{\\ln(x)} = x$ beidseitig ableiten',
          formulaLatex: "\\dfrac{d}{dx}\\left(e^{\\ln(x)}\\right) = \\dfrac{d}{dx}(x) \\quad\\Longrightarrow\\quad e^{\\ln(x)} \\cdot (\\ln x)' = 1",
          ruleTag: 'Kettenregel',
          checkpoint: {
            prompt: 'Welchen einfachen Wert hat der Faktor $e^{\\ln(x)}$ auf der linken Seite?',
            options: [
              { id: 'a', labelLatex: 'x' },
              { id: 'b', labelLatex: '1' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Da $e^u$ und $\\ln(x)$ Umkehrfunktionen voneinander sind, gilt $e^{\\ln(x)} = x$.',
          },
          whyDetail:
            'Links wenden wir die Kettenregel an: äußere Ableitung von $e^u$ ist $e^u$ (mit $u = \\ln x$), mal innere Ableitung $(\\ln x)\'$. Rechts ist $(x)\' = 1$.',
        },
        {
          id: 's5',
          title: 'Nach $(\\ln x)\'$ auflösen',
          formulaLatex: "x \\cdot (\\ln x)' = 1 \\quad\\Longrightarrow\\quad (\\ln x)' = \\dfrac{1}{x} \\quad (x > 0)",
          ruleTag: 'Auflösen',
          whyDetail:
            'Da der Logarithmus nur für $x > 0$ definiert ist, dürfen wir durch $x$ teilen und erhalten $(\\ln x)\' = \\dfrac{1}{x}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Drei Säulen der Analysis – alle bewiesen!',
      recapProblem: 'Wie hängen $(\\sin x)\'$, $(e^x)\'$ und $(\\ln x)\'$ zusammen?',
      solutionStepsLatex: [
        "(\\sin x)' = \\cos x \\quad \\text{und} \\quad (\\cos x)' = -\\sin x",
        "(e^x)' = e^x \\quad \\Longrightarrow \\quad (\\ln x)' = \\dfrac{1}{x}",
      ],
      finalAnswer: 'Aus nur zwei Grenzwerten ($\\dfrac{\\sin h}{h} \\to 1$ und $\\dfrac{e^h - 1}{h} \\to 1$) folgen alle elementaren Ableitungen.',
      takeaway: 'Die Methode „Identität $f(f^{-1}(x)) = x$ ableiten“ funktioniert für JEDE Umkehrfunktion – auch für $\\arcsin(x)$ und $\\arctan(x)$!',
      animation: {
        scene: 'limit-epsilon-delta',
        controls: [{ id: 'x', label: 'Winkel x (rad)', min: 0.05, max: 1.5, step: 0.02, defaultValue: 0.12 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'edge-case',
      title: 'Allgemeine Exponentialfunktion $2^x$ ableiten',
      prompt: 'Schreibe $2^x = e^{x \\cdot \\ln(2)}$ und wende die Kettenregel an. Was ist $(2^x)\'$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\ln(2) \\cdot 2^x" },
          { id: 'b', latex: "x \\cdot 2^{x-1}" },
          { id: 'c', latex: "2^x" },
          { id: 'd', latex: "\\dfrac{2^x}{\\ln(2)}" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Die äußere Funktion ist $e^u$, die innere ist $u = \\ln(2) \\cdot x$. Leite $u$ nach $x$ ab!',
      solutionExplanation:
        '$(e^{\\ln(2)\\cdot x})\' = e^{\\ln(2)\\cdot x} \\cdot \\ln(2) = \\ln(2) \\cdot 2^x$. Nur bei Basis $e$ ist $\\ln(e) = 1$!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Elementare Ableitungen im Griff',
      keyFormulasLatex: [
        { label: 'Trigonometrie', latex: "(\\sin x)' = \\cos x, \\quad (\\cos x)' = -\\sin x" },
        { label: 'Exponential & Log', latex: "(a^x)' = \\ln(a) \\cdot a^x, \\quad (\\ln x)' = \\dfrac{1}{x}" },
      ],
      keyTakeaways: [
        '$(\\sin x)\' = \\cos x$ gilt ausschließlich im Bogenmaß (Radiant), im Gradmaß käme der Faktor $\\dfrac{\\pi}{180}$ hinzu.',
        'Jede Umkehrfunktion lässt sich über $\\bigl(f^{-1}(x)\\bigr)\' = \\dfrac{1}{f\'(f^{-1}(x))}$ ableiten.',
      ],
      pitfallWarning:
        'Achtung: $(\\cos x)\' = -\\sin x$ (mit Minus!), und $(\\ln |x|)\' = \\dfrac{1}{x}$ gilt sogar für negative $x$.',
    },
  ],
};

export const LESSON_C1_IMPLICIT_LHOPITAL: Lesson = {
  id: 'c1-11-implicit-lhopital',
  courseId: 'calc1',
  moduleId: 'c1-m3-applications',
  order: 2,
  title: 'Implizite Ableitung & L’Hôpital',
  subtitle: 'Kreise ohne Auflösen ableiten und $\\dfrac{0}{0}$-Grenzwerte blitzschnell knacken',
  estimatedMinutes: 7,
  concepts: ['Implizite Differentiation', 'Regel von L’Hôpital für $\\dfrac{0}{0}$ & $\\dfrac{\\infty}{\\infty}$'],
  keywords: ['implizit', 'Kreistangente', 'L’Hôpital', 'unbestimmter Ausdruck', 'Grenzwert'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Kreis & Grenzwerte',
      title: 'Wie findet man die Tangentensteigung am Kreis $x^2 + y^2 = 25$?',
      story:
        'Ein Kreis ist gar keine Funktion $y = f(x)$, weil es zu jedem $x$ zwei $y$-Werte gibt. Und manchmal stößt man bei Grenzwerten wie $\\lim_{x \\to 0} \\dfrac{e^x - 1 - x}{x^2}$ auf $\\dfrac{0}{0}$, wo einfaches Kürzen nicht weiterhilft.',
      question:
        'Wie leiten wir Gleichungen direkt ab, ohne nach $y$ aufzulösen – und wann darf man Zähler und Nenner im Grenzwert einfach getrennt ableiten?',
      animation: {
        scene: 'mean-value-theorem',
        controls: [{ id: 'c', label: 'Stelle c', min: 0.1, max: 1.9, step: 0.05, defaultValue: 0.9 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Implizite Differentiation & Regel von L’Hôpital',
      explanation:
        'Bei der impliziten Differentiation behandelt man $y = y(x)$ als innere Funktion und wendet die Kettenregel direkt auf die Gleichung an. Bei L’Hôpital ersetzt man bei $\\dfrac{0}{0}$ oder $\\dfrac{\\infty}{\\infty}$ den Bruch durch das Verhältnis der Ableitungen.',
      formulaLatex: "\\dfrac{d}{dx}\\bigl(y^2\\bigr) = 2y \\cdot y' \\qquad \\text{und} \\qquad \\lim_{x \\to a} \\dfrac{f(x)}{g(x)} = \\lim_{x \\to a} \\dfrac{f'(x)}{g'(x)}",
      prerequisites: ['Kettenregel', 'Für L’Hôpital: UNBEDINGT zuerst prüfen, ob wirklich $\\dfrac{0}{0}$ oder $\\dfrac{\\infty}{\\infty}$ vorliegt!'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Warum funktioniert die Regel von L’Hôpital?',
      goalLatex: "\\lim_{x \\to a} \\dfrac{f(x)}{g(x)} = \\lim_{x \\to a} \\dfrac{f'(x)}{g'(x)} \\quad \\text{für } f(a) = g(a) = 0",
      intro: 'Wir leiten L’Hôpital für den Fall $f(a) = g(a) = 0$ lückenlos aus der Definition der Ableitung (und dem verallgemeinerten Mittelwertsatz) her.',
      steps: [
        {
          id: 's1',
          title: 'Voraussetzung $f(a) = 0$ und $g(a) = 0$ gezielt einsetzen',
          formulaLatex: "\\dfrac{f(x)}{g(x)} = \\dfrac{f(x) - 0}{g(x) - 0} = \\dfrac{f(x) - f(a)}{g(x) - g(a)}",
          ruleTag: 'Null subtrahieren',
          whyDetail:
            'Nur weil $f(a) = 0$ und $g(a) = 0$ gilt, dürfen wir im Zähler $f(a)$ und im Nenner $g(a)$ abziehen, ohne den Wert des Bruchs zu verändern! Genau deshalb ist die Bedingung $\\dfrac{0}{0}$ absolut zwingend.',
        },
        {
          id: 's2',
          title: 'Zähler und Nenner durch $(x - a)$ teilen',
          formulaLatex: "= \\dfrac{\\dfrac{f(x) - f(a)}{x - a}}{\\dfrac{g(x) - g(a)}{x - a}}",
          ruleTag: 'Erweitern (x ≠ a)',
          whyDetail:
            'Für $x \\neq a$ teilen wir oben und unten durch $(x - a)$. Dadurch entstehen im Zähler und Nenner exakt die Differenzenquotienten von $f$ und $g$ an der Stelle $a$.',
        },
        {
          id: 's3',
          title: 'Grenzwert $x \\to a$ bilden (Cauchy-MWS im allgemeinen Fall)',
          formulaLatex: "\\lim_{x \\to a} \\dfrac{f(x)}{g(x)} = \\dfrac{\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}}{\\lim_{x\\to a}\\dfrac{g(x)-g(a)}{x-a}} = \\dfrac{f'(a)}{g'(a)}",
          ruleTag: 'Limes + MWS',
          checkpoint: {
            prompt: 'Darf man L’Hôpital auf $\\lim_{x \\to 0} \\dfrac{x + 1}{x + 2}$ anwenden?',
            options: [
              { id: 'a', labelText: 'Nein! Einsetzen liefert direkt $\\dfrac{1}{2}$ (kein $\\dfrac{0}{0}$)' },
              { id: 'b', labelText: 'Ja, das ergibt dann $\\dfrac{1}{1} = 1$' },
            ],
            correctOptionId: 'a',
            explanation: 'Super aufgepasst! L’Hôpital würde hier das falsche Ergebnis $1$ statt $\\dfrac{1}{2}$ liefern, weil kein $\\dfrac{0}{0}$-Fall vorliegt.',
          },
          whyDetail:
            'Geometrisch bedeutet das: Nahe bei $a$ verhalten sich $f(x) \\approx f\'(a)(x-a)$ und $g(x) \\approx g\'(a)(x-a)$ wie ihre Tangenten. Das $(x-a)$ kürzt sich weg – übrig bleibt das Verhältnis der Steigungen!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Kreistangente in zwei Zeilen gelöst!',
      recapProblem: 'Welche Steigung hat der Kreis $x^2 + y^2 = 25$ im Punkt $(3,\\,4)$?',
      solutionStepsLatex: [
        "\\dfrac{d}{dx}(x^2 + y^2) = \\dfrac{d}{dx}(25) \\;\\Longrightarrow\\; 2x + 2y \\cdot y' = 0",
        "y' = -\\dfrac{x}{y} \\;\\Longrightarrow\\; y'(3,\\,4) = -\\dfrac{3}{4}",
      ],
      finalAnswer: 'Die Tangentensteigung im Punkt $(3,\\,4)$ ist exakt $-\\dfrac{3}{4}$ – exakt senkrecht zum Radiusvektor $(3,\\,4)$!',
      takeaway: 'Implizite Differentiation spart komplizierte Wurzelableitungen, und L’Hôpital löst hartnäckige $\\dfrac{0}{0}$-Grenzwerte durch Tangentenvergleich.',
      animation: {
        scene: 'mean-value-theorem',
        controls: [{ id: 'c', label: 'Stelle c', min: 0.1, max: 1.9, step: 0.05, defaultValue: 1.15 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'L’Hôpital zweimal anwenden',
      prompt: 'Berechne $\\lim_{x \\to 0} \\dfrac{e^x - 1 - x}{x^2}$ mithilfe der Regel von L’Hôpital:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{1}{2}" },
          { id: 'b', latex: "1" },
          { id: 'c', latex: "0" },
          { id: 'd', latex: "2" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe $\\dfrac{0}{0}$, leite Zähler und Nenner getrennt ab – dann liegt noch einmal $\\dfrac{0}{0}$ vor!',
      solutionExplanation:
        '1. L’Hôpital: $\\lim_{x\\to 0}\\dfrac{e^x - 1}{2x}$ (wieder $\\dfrac{0}{0}$). 2. L’Hôpital: $\\lim_{x\\to 0}\\dfrac{e^x}{2} = \\dfrac{e^0}{2} = \\dfrac{1}{2}$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Implizit & L’Hôpital gemeistert',
      keyFormulasLatex: [
        { label: 'Implizit', latex: "\\dfrac{d}{dx}F(x, y(x)) = 0 \\;\\Rightarrow\\; \\text{nach } y' \\text{ auflösen}" },
        { label: 'L’Hôpital', latex: "\\lim \\dfrac{f(x)}{g(x)} \\stackrel{\\frac{0}{0}}{=} \\lim \\dfrac{f'(x)}{g'(x)}" },
      ],
      keyTakeaways: [
        'Bei impliziter Differentiation erhält jeder abgeleitete $y$-Term durch die Kettenregel den Faktor $y\'$.',
        'Bei L’Hôpital leitet man Zähler und Nenner GETRENNT ab – KEINE Quotientenregel!',
      ],
      pitfallWarning:
        'Wende L’Hôpital niemals an, ohne vorher $\\dfrac{0}{0}$ oder $\\dfrac{\\infty}{\\infty}$ zu prüfen – sonst entstehen garantiert falsche Zahlen!',
    },
  ],
};

export const CALC1_DERIVATIVES_LESSONS: Lesson[] = [
  LESSON_C1_POWER_SUM_RULE,
  LESSON_C1_QUOTIENT_RULE,
  LESSON_C1_CHAIN_RULE,
  LESSON_C1_ELEMENTARY_DERIVATIVES,
  LESSON_C1_IMPLICIT_LHOPITAL,
];
