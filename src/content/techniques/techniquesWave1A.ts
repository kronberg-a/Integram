import type { Lesson } from '@/types/lesson';

/**
 * Welle 1A – Integrationstechniken (Sektion 1 & 2):
 * 1. DI-Methode (Tabellen-Integration)
 * 2. Komplexifizierung (e^{ix}-Trick)
 * 3. Weierstraß-Substitution (t = tan(x/2))
 * 4. Kehrwert- & u = x ± 1/x-Tricks
 */

export const LESSON_TECH_DI_METHOD: Lesson = {
  id: 'tech-di-method',
  courseId: 'tech1',
  moduleId: 'tech-m1-basics',
  order: 3,
  title: 'DI-Methode (Tabellen-Integration)',
  subtitle: 'Mehrfache partielle Integration in 30 Sekunden – ohne Vorzeichen-Chaos',
  estimatedMinutes: 6,
  concepts: [
    'Zwei-Spalten-Schema ($D$ ableiten, $I$ integrieren)',
    'Diagonal-Produkt mit alternierenden Vorzeichen $+, -, +, -$',
  ],
  keywords: ['DI-Methode', 'Tabellenmethode', 'Partielle Integration', 'Polynom', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 1',
      title: 'Wie knackt man $\\int x^3 \\cdot e^{2x}\\,dx$ ohne sich dreimal zu verrechnen?',
      story:
        'Bei $\\int x^3 \\cdot e^{2x}\\,dx$ müsste man dreimal hintereinander partiell integrieren – mit verschachtelten Minus-Klammern $-\\bigl(\\dots -(\\dots)\\bigr)$, in denen fast jeder ein Vorzeichen verliert. Die **DI-Methode** (Lieblingstrick von *Math Scribbles*) macht daraus eine saubere 4-Zeilen-Tabelle.',
      question:
        'Wie organisieren wir $D$ (Differentiate) und $I$ (Integrate), sodass alle Vorzeichen automatisch stimmen?',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'x', label: 'Stelle x', min: 0.4, max: 2.2, step: 0.1, defaultValue: 1.2 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Das DI-Schema (Differentiate & Integrate)',
      explanation:
        'Wir zerlegen den Integranden in zwei Faktoren: $D$ wird Zeile für Zeile abgeleitet (bis $0$ entsteht), $I$ wird Zeile für Zeile integriert. Vor jede Zeile setzen wir abwechselnd $+, -, +, -$. Jeder Diagonal-Pfeil von links nach rechts unten liefert direkt einen Term der Stammfunktion.',
      formulaLatex:
        '\\int u\\,v\'\\,dx = +u\\,v - u\'\\,v_1 + u\'\'\\,v_2 - u\'\'\'\\,v_3 + \\cdots',
      prerequisites: ['Partielle Integration', 'Ableitung von $x^n$ bricht nach $n+1$ Schritten ab'],
      patternSignature: {
        clues: [
          'Produkt aus einem **Polynom** $x^n$ (mit $n \\ge 2$) und einem leicht integrierbaren Faktor ($e^{kx}$, $\\sin(kx)$, $\\cos(kx)$)',
          'Oder ein zyklisches Paar wie $e^{ax}\\sin(bx)$, bei dem nach 2 Zeilen wieder das Original-Integral auftaucht',
        ],
        firstMoveLatex: 'D = x^n \\;(\\text{ableiten bis } 0), \\qquad I = e^{kx} \\;(\\text{integrieren})',
        warning:
          'Wenn $D$ nicht nach endlich vielen Schritten $0$ wird (z. B. $\\ln x \\cdot x^2$), bricht die Tabelle erst ab, sobald die letzte Zeile $\\pm\\int D_{\\text{neu}}\\cdot I_{\\text{neu}}\\,dx$ direkt integrierbar ist!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Vollständige DI-Rechnung für $\\int x^3 \\cdot e^{2x}\\,dx$',
      goalLatex:
        '\\int x^3 \\cdot e^{2x}\\,dx = e^{2x}\\left(\\dfrac{x^3}{2} - \\dfrac{3x^2}{4} + \\dfrac{3x}{4} - \\dfrac{3}{8}\\right) + C',
      intro: 'Wir schreiben jede Spalte lückenlos auf – kein Schritt wird im Kopf übersprungen.',
      steps: [
        {
          id: 's1',
          title: 'Spalten $D$ und $I$ festlegen',
          formulaLatex: 'D_0 = x^3, \\qquad I_0 = e^{2x}',
          ruleTag: 'Wahl nach LIATE',
          whyDetail:
            'Das Polynom $x^3$ wird durch Ableiten immer einfacher und erreicht nach 4 Ableitungen exakt $0$. Die Exponentialfunktion $e^{2x}$ lässt sich beliebig oft durch Teilen durch $2$ integrieren.',
        },
        {
          id: 's2',
          title: 'Beide Spalten Zeile für Zeile ausfüllen',
          formulaLatex:
            '\\begin{aligned} +\\; &D_0 = x^3 & I_0 &= e^{2x} \\\\ -\\; &D_1 = 3x^2 & I_1 &= \\dfrac{1}{2}e^{2x} \\\\ +\\; &D_2 = 6x & I_2 &= \\dfrac{1}{4}e^{2x} \\\\ -\\; &D_3 = 6 & I_3 &= \\dfrac{1}{8}e^{2x} \\\\ +\\; &D_4 = 0 & I_4 &= \\dfrac{1}{16}e^{2x} \\end{aligned}',
          ruleTag: 'Ableiten & Integrieren',
          whyDetail:
            'Jede Integration von $e^{2x}$ bringt wegen der umgekehrten Kettenregel einen weiteren Faktor $\\dfrac{1}{2}$ hervor: $\\dfrac{1}{2}, \\dfrac{1}{4}, \\dfrac{1}{8}, \\dfrac{1}{16}$. Bei $D_4 = 0$ stoppt die Tabelle, weil das Restintegral $\\int 0 \\cdot I_4\\,dx = C$ nur noch die Konstante liefert.',
          checkpoint: {
            prompt: 'Welches Vorzeichen bekommt das zweite Diagonalprodukt $D_1 \\cdot I_2 = (3x^2) \\cdot \\dfrac{1}{4}e^{2x}$?',
            options: [
              { id: 'a', labelText: 'Plus ($+$)' },
              { id: 'b', labelText: 'Minus ($-$)' },
            ],
            correctOptionId: 'b',
            explanation:
              'Die Vorzeichen starten bei Zeile 0 mit $+$, wechseln bei Zeile 1 auf $-$, bei Zeile 2 auf $+$ und bei Zeile 3 auf $-$.',
          },
        },
        {
          id: 's3',
          title: 'Diagonal-Produkte einsammeln',
          formulaLatex:
            '\\int x^3 e^{2x}\\,dx = +x^3\\cdot\\dfrac{1}{2}e^{2x} - 3x^2\\cdot\\dfrac{1}{4}e^{2x} + 6x\\cdot\\dfrac{1}{8}e^{2x} - 6\\cdot\\dfrac{1}{16}e^{2x} + C',
          ruleTag: 'DI-Diagonalen',
          whyDetail:
            'Jede Zeile $k$ wird mit dem schräg darunterliegenden $I_{k+1}$ multipliziert und erhält das Vorzeichen $(-1)^k$. Das entspricht exakt dreimaliger partieller Integration ohne Klammerfehler.',
        },
        {
          id: 's4',
          title: 'Kürzen und $e^{2x}$ ausklammern',
          formulaLatex:
            '= e^{2x}\\left(\\dfrac{x^3}{2} - \\dfrac{3x^2}{4} + \\dfrac{3x}{4} - \\dfrac{3}{8}\\right) + C',
          ruleTag: 'Vereinfachen',
          whyDetail:
            'Wir kürzen $\\dfrac{6}{8} = \\dfrac{3}{4}$ und $\\dfrac{6}{16} = \\dfrac{3}{8}$ und klammern den gemeinsamen Faktor $e^{2x}$ aus. Probe durch Ableiten bestätigt exakt $x^3 e^{2x}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Auflösung: 3× partiell in einer Tabelle',
      recapProblem: 'Gesucht war $\\int x^3 \\cdot e^{2x}\\,dx$ ohne Vorzeichenfehler.',
      solutionStepsLatex: [
        'D: x^3 \\to 3x^2 \\to 6x \\to 6 \\to 0',
        'I: e^{2x} \\to \\dfrac{1}{2}e^{2x} \\to \\dfrac{1}{4}e^{2x} \\to \\dfrac{1}{8}e^{2x} \\to \\dfrac{1}{16}e^{2x}',
        '\\int x^3 e^{2x}\\,dx = e^{2x}\\left(\\dfrac{x^3}{2} - \\dfrac{3x^2}{4} + \\dfrac{3x}{4} - \\dfrac{3}{8}\\right) + C',
      ],
      finalAnswer: 'Mit der DI-Tabelle erledigst du beliebige Potenzen $x^n e^{kx}$ oder $x^n \\sin(kx)$ in Sekunden.',
      takeaway: 'Diagonal von links nach rechts unten multiplizieren – und nur die letzte Zeile horizontal als Restintegral lesen.',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'x', label: 'Stelle x', min: 0.4, max: 2.2, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'DI-Blitzrechnung',
      prompt: 'Was ergibt die DI-Methode für $\\int x^2 \\cdot e^x\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'e^x(x^2 - 2x + 2) + C' },
          { id: 'b', latex: 'e^x(x^2 + 2x + 2) + C' },
          { id: 'c', latex: 'e^x(x^2 - 2x - 2) + C' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Die $D$-Spalte lautet $x^2, 2x, 2, 0$ mit den Vorzeichen $+, -, +$.',
      solutionExplanation:
        'Mit $I = e^x$ bleibt $I$ in jeder Zeile $e^x$. Die Diagonalen liefern $+x^2 e^x - 2x e^x + 2 e^x + C = e^x(x^2 - 2x + 2) + C$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Wann stoppt die Tabelle ohne Null?',
      prompt: 'Du willst $\\int x^2 \\cdot \\ln(x)\\,dx$ mit der DI-Methode lösen. Was wählst du für $D$ und wann stoppst du?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: '$D = \\ln(x)$ wählen und nach 1 Zeile stoppen, weil $\\int \\dfrac{1}{x} \\cdot \\dfrac{x^3}{3}\\,dx$ sofort lösbar ist' },
          { id: 'b', text: '$D = x^2$ wählen und bis $0$ ableiten' },
          { id: 'c', text: 'DI-Methode ist für $\\ln(x)$ grundsätzlich verboten' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Wir kennen keine einfache direkte Stammfunktion für $\\ln(x)$, aber $(\\ln x)\' = \\dfrac{1}{x}$ kürzt sich perfekt gegen $x^3$!',
      solutionExplanation:
        'Bei $D = \\ln(x), I = x^2$ ergibt Zeile 1 $D_1 = \\dfrac{1}{x}, I_1 = \\dfrac{x^3}{3}$. Die horizontale Zeile $-\\int \\dfrac{1}{x}\\cdot\\dfrac{x^3}{3}\\,dx = -\\dfrac{1}{3}\\int x^2\\,dx$ ist sofort lösbar!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: DI-Methode',
      keyTakeaways: [
        'Spalte $D$ ableiten, Spalte $I$ integrieren, Vorzeichen abwechselnd $+, -, +, -$.',
        'Diagonal-Pfeile liefern fertige Terme; die letzte Zeile horizontal liefert das Restintegral $\\pm\\int D_k I_k\\,dx$.',
      ],
      keyFormulasLatex: [
        { label: 'DI-Schema', latex: '\\int D_0 I_0\\,dx = +D_0 I_1 - D_1 I_2 + D_2 I_3 - \\cdots' },
      ],
      pitfallWarning:
        'Vergiss niemals das horizontale Restintegral, wenn du die Tabelle vorzeitig (ohne $D_k = 0$) abbrichst!',
    },
  ],
};

export const LESSON_TECH_COMPLEXIFY: Lesson = {
  id: 'tech-complexify',
  courseId: 'tech1',
  moduleId: 'tech-m1-basics',
  order: 4,
  title: 'Komplexifizierung ($e^{ix}$-Trick)',
  subtitle: 'Warum $e^{ax}\\cos(bx)$ in 2 Zeilen fällt – statt zweimal partiell zu integrieren',
  estimatedMinutes: 6,
  concepts: [
    'Eulersche Formel $\\cos(bx) = \\operatorname{Re}(e^{ibx})$',
    'Exponenten vereinen: $e^{ax}\\cdot e^{ibx} = e^{(a+ib)x}$',
  ],
  keywords: ['Komplexifizierung', 'Euler', 'e^ix', 'Zyklisch', 'Schwingung', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 1',
      title: 'Wie besiegt man $\\int e^{ax}\\cos(bx)\\,dx$ in zwei Zeilen?',
      story:
        'Im normalen Unterricht braucht $\\int e^{ax}\\cos(bx)\\,dx$ zwei partielle Integrationen und eine Gleichung für $I$. Physiker und *Math-Scribbles*-Fans schmuggeln stattdessen kurz die imaginäre Einheit $i$ hinein – und machen aus dem Produkt eine **einzige** Exponentialfunktion.',
      question:
        'Wie verwandelt Eulers Formel $e^{ibx} = \\cos(bx) + i\\sin(bx)$ dieses Integral in ein Einzeiler-Integral?',
      animation: {
        scene: 'euler-compound',
        controls: [{ id: 'n', label: 'Schritte n', min: 1, max: 30, step: 1, defaultValue: 8 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Real- und Imaginärteil eines komplexen Integrals',
      explanation:
        'Da $e^{ax}$ reell ist, gilt $e^{ax}\\cos(bx) = \\operatorname{Re}\\bigl(e^{ax}\\cdot e^{ibx}\\bigr) = \\operatorname{Re}\\bigl(e^{(a+ib)x}\\bigr)$. Und die Stammfunktion von $e^{cx}$ ist auch für komplexe Konstanten $c = a + ib \\neq 0$ einfach $\\dfrac{1}{c}e^{cx}$!',
      formulaLatex:
        '\\int e^{ax}\\cos(bx)\\,dx = \\operatorname{Re}\\!\\left(\\int e^{(a+ib)x}\\,dx\\right) = \\operatorname{Re}\\!\\left(\\dfrac{e^{(a+ib)x}}{a + ib}\\right) + C',
      prerequisites: ['Eulersche Formel $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$', 'Komplex konjugiert erweitern'],
      patternSignature: {
        clues: [
          'Produkt aus $e^{ax}$ und $\\cos(bx)$ oder $\\sin(bx)$',
          'Auch bei höheren Potenzen wie $\\cos^n(x)$ über $\\cos x = \\dfrac{e^{ix}+e^{-ix}}{2}$ extrem stark',
        ],
        firstMoveLatex: '\\cos(bx) = \\operatorname{Re}(e^{ibx}), \\qquad \\sin(bx) = \\operatorname{Im}(e^{ibx})',
        warning:
          'Du darfst $\\operatorname{Re}$ nur aus dem Integral ziehen, wenn die Integrationsvariable $x$ und die Grenzen reell sind – und vergiss am Ende nicht, den Nenner $a+ib$ reell zu machen!',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung von $\\int e^{ax}\\cos(bx)\\,dx$ über $\\mathbb{C}$',
      goalLatex:
        '\\int e^{ax}\\cos(bx)\\,dx = \\dfrac{e^{ax}}{a^2 + b^2}\\bigl(a\\cos(bx) + b\\sin(bx)\\bigr) + C',
      intro: 'Wir nehmen den eleganten Umweg über $\\mathbb{C}$ und holen am Ende den Realteil zurück.',
      steps: [
        {
          id: 's1',
          title: 'Integrand als Realteil schreiben',
          formulaLatex: 'e^{ax}\\cos(bx) = \\operatorname{Re}\\!\\left(e^{ax} \\cdot e^{ibx}\\right) = \\operatorname{Re}\\!\\left(e^{(a+ib)x}\\right)',
          ruleTag: 'Euler-Formel',
          whyDetail:
            'Wegen $e^{ibx} = \\cos(bx) + i\\sin(bx)$ und reellem $e^{ax}$ gilt $e^{ax}e^{ibx} = e^{ax}\\cos(bx) + i\\,e^{ax}\\sin(bx)$. Der Realteil ist exakt unser Integrand.',
        },
        {
          id: 's2',
          title: 'Exponentialfunktion direkt integrieren',
          formulaLatex: '\\int e^{(a+ib)x}\\,dx = \\dfrac{1}{a + ib}\\,e^{(a+ib)x} + C',
          ruleTag: 'Grundintegral',
          whyDetail:
            'Für jede von $0$ verschiedene Konstante $c = a + ib$ gilt $\\dfrac{d}{dx}\\left(\\dfrac{1}{c}e^{cx}\\right) = e^{cx}$. Das erspart uns zwei komplette partielle Integrationen.',
        },
        {
          id: 's3',
          title: 'Nenner komplex konjugiert erweitern',
          formulaLatex:
            '\\dfrac{1}{a + ib} = \\dfrac{a - ib}{(a + ib)(a - ib)} = \\dfrac{a - ib}{a^2 + b^2}',
          ruleTag: 'Konjugiert erweitern',
          whyDetail:
            'Wegen $i^2 = -1$ wird der Nenner $(a+ib)(a-ib) = a^2 - i^2 b^2 = a^2 + b^2$ rein reell. So können wir gleich sauber Real- und Imaginärteil trennen.',
          checkpoint: {
            prompt: 'Was ist der Realteil von $(a - ib)\\bigl(\\cos(bx) + i\\sin(bx)\\bigr)$?',
            options: [
              { id: 'a', labelLatex: 'a\\cos(bx) + b\\sin(bx)' },
              { id: 'b', labelLatex: 'a\\cos(bx) - b\\sin(bx)' },
            ],
            correctOptionId: 'a',
            explanation:
              'Beim Ausmultiplizieren ergibt $(-ib)\\cdot(i\\sin(bx)) = -i^2 b\\sin(bx) = +b\\sin(bx)$!',
          },
        },
        {
          id: 's4',
          title: 'Realteil ablesen (und Imaginärteil gratis dazu!)',
          formulaLatex:
            '\\operatorname{Re}\\!\\left(\\dfrac{e^{ax}(a - ib)(\\cos(bx) + i\\sin(bx))}{a^2 + b^2}\\right) = \\dfrac{e^{ax}}{a^2 + b^2}\\bigl(a\\cos(bx) + b\\sin(bx)\\bigr)',
          ruleTag: 'Realteil trennen',
          whyDetail:
            'Als Bonus liefert der Imaginärteil desselben Ausdrucks sofort $\\int e^{ax}\\sin(bx)\\,dx = \\dfrac{e^{ax}}{a^2+b^2}(a\\sin(bx) - b\\cos(bx)) + C$ – zwei Integrale zum Preis von einem!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Zwei Integrale in einem Zug',
      recapProblem: 'Gesucht war $\\int e^{ax}\\cos(bx)\\,dx$ ohne zyklische partielle Integration.',
      solutionStepsLatex: [
        '\\int e^{(a+ib)x}\\,dx = \\dfrac{a - ib}{a^2 + b^2}\\,e^{ax}(\\cos(bx) + i\\sin(bx))',
        '\\int e^{ax}\\cos(bx)\\,dx = \\dfrac{e^{ax}}{a^2 + b^2}\\bigl(a\\cos(bx) + b\\sin(bx)\\bigr) + C',
      ],
      finalAnswer: 'Der Umweg über $\\mathbb{C}$ ersetzt eine halbe Seite Rechnung durch einen einzigen Bruch.',
      takeaway: 'Immer wenn $e^{ax}$ auf $\\sin(bx)$ oder $\\cos(bx)$ trifft: sofort an $e^{(a+ib)x}$ denken!',
      animation: {
        scene: 'euler-compound',
        controls: [{ id: 'n', label: 'Schritte n', min: 1, max: 30, step: 1, defaultValue: 16 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Direkte Anwendung',
      prompt: 'Berechne $\\int e^{x}\\cos(x)\\,dx$ mit $a = 1, b = 1$.',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{e^x}{2}(\\cos x + \\sin x) + C' },
          { id: 'b', latex: '\\dfrac{e^x}{2}(\\cos x - \\sin x) + C' },
          { id: 'c', latex: 'e^x(\\cos x + \\sin x) + C' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Setze $a = 1$ und $b = 1$ in $a^2 + b^2$ und $a\\cos(bx) + b\\sin(bx)$ ein.',
      solutionExplanation: 'Es gilt $a^2 + b^2 = 1^2 + 1^2 = 2$, also $\\dfrac{e^x}{2}(\\cos x + \\sin x) + C$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Achtung beim Imaginärteil',
      prompt: 'Was ergibt $\\int e^{x}\\sin(x)\\,dx$ als Imaginärteil von $\\dfrac{1-i}{2}e^x(\\cos x + i\\sin x)$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\dfrac{e^x}{2}(\\sin x - \\cos x) + C' },
          { id: 'b', latex: '\\dfrac{e^x}{2}(\\sin x + \\cos x) + C' },
          { id: 'c', latex: '\\dfrac{e^x}{2}(\\cos x - \\sin x) + C' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Sammle alle Terme mit Faktor $i$ in $(1 - i)(\\cos x + i\\sin x)$ ein.',
      solutionExplanation:
        '$(1 - i)(\\cos x + i\\sin x) = (\\cos x + \\sin x) + i(\\sin x - \\cos x)$. Der Imaginärteil ist also $\\dfrac{e^x}{2}(\\sin x - \\cos x) + C$.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Komplexifizierung',
      keyTakeaways: [
        'Ersetze $\\cos(bx)$ durch $\\operatorname{Re}(e^{ibx})$ und $\\sin(bx)$ durch $\\operatorname{Im}(e^{ibx})$.',
        'Integriere $e^{(a+ib)x}$ in einem Schritt und erweitere $\\dfrac{1}{a+ib}$ mit $a - ib$.',
      ],
      keyFormulasLatex: [
        { label: 'Kosinus-Formel', latex: '\\int e^{ax}\\cos(bx)\\,dx = \\dfrac{e^{ax}(a\\cos(bx) + b\\sin(bx))}{a^2+b^2} + C' },
      ],
      pitfallWarning:
        'Für $a = 0$ und $b = 0$ darf man nicht durch $a + ib = 0$ teilen – in diesem trivialen Fall ist der Integrand einfach $1$.',
    },
  ],
};

export const LESSON_TECH_WEIERSTRASS: Lesson = {
  id: 'tech-weierstrass',
  courseId: 'tech1',
  moduleId: 'tech-m2-smart-subs',
  order: 2,
  title: 'Weierstraß-Substitution ($t = \\tan\\dfrac{x}{2}$)',
  subtitle: 'Der Universalschlüssel für rationale Integrale aus $\\sin x$ und $\\cos x$',
  estimatedMinutes: 7,
  concepts: [
    'Universelle Halbwinkel-Substitution $t = \\tan\\!\\left(\\dfrac{x}{2}\\right)$',
    'Umwandlung von $\\sin x, \\cos x, dx$ in rein rationale Ausdrücke in $t$',
  ],
  keywords: ['Weierstraß', 'Halbwinkel', 'tan(x/2)', 'Substitution', 'Trigonometrie'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 2',
      title: 'Wie löst man $\\int \\dfrac{1}{2 + \\cos x}\\,dx$, wenn keine Standard-Substitution greift?',
      story:
        'Bei $\\int \\dfrac{1}{2 + \\cos x}\\,dx$ fehlt im Zähler ein $\\sin x$ für eine normale $u$-Substitution. Karl Weierstraß zeigte einen genialen Trick, der **jeden** rationalen Ausdruck aus $\\sin x$ und $\\cos x$ zuverlässig in eine gewöhnliche gebrochenrationale Funktion in $t$ verwandelt.',
      question:
        'Welche einzige Substitution $t = \\tan\\!\\left(\\dfrac{x}{2}\\right)$ ersetzt gleichzeitig $\\sin x$, $\\cos x$ und $dx$ durch einfache Brüche in $t$?',
      animation: {
        scene: 'trig-sub-semicircle',
        controls: [{ id: 'theta', label: 'Winkel x', min: -1.3, max: 1.3, step: 0.05, defaultValue: 0.7 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die drei Weierstraß-Übersetzungsformeln',
      explanation:
        'Setzt man $t = \\tan\\!\\left(\\dfrac{x}{2}\\right)$ für $x \\in (-\\pi, \\pi)$, lassen sich $\\sin x$, $\\cos x$ und das Differential $dx$ exakt ohne jede Wurzel ausdrücken.',
      formulaLatex:
        '\\sin x = \\dfrac{2t}{1 + t^2}, \\qquad \\cos x = \\dfrac{1 - t^2}{1 + t^2}, \\qquad dx = \\dfrac{2}{1 + t^2}\\,dt',
      prerequisites: ['Doppelwinkelformeln', 'Ableitung von $\\arctan(t)$'],
      patternSignature: {
        clues: [
          'Bruch mit linearer Kombination aus Konstante, $\\sin x$ und $\\cos x$ im Nenner (z. B. $\\dfrac{1}{a + b\\cos x + c\\sin x}$)',
          'Keine offensichtliche $u$-Substitution ($u = \\sin x$ oder $u = \\cos x$ scheitert)',
        ],
        firstMoveLatex: 't = \\tan\\!\\left(\\dfrac{x}{2}\\right) \\implies dx = \\dfrac{2}{1 + t^2}\\,dt',
        warning:
          'Die Substitution hat bei $x = \\pm\\pi$ eine Polstelle ($\\tan(\\pm\\dfrac{\\pi}{2})$ divergiert)! Bei Integralen über $[-\\pi, \\pi]$ oder $[0, 2\\pi]$ muss man an $\\pi$ sauber aufspalten oder Grenzen als Grenzwert $t \\to \\pm\\infty$ schreiben.',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung der Formeln & Lösung von $\\int \\dfrac{1}{2 + \\cos x}\\,dx$',
      goalLatex:
        '\\int \\dfrac{1}{2 + \\cos x}\\,dx = \\dfrac{2}{\\sqrt{3}}\\arctan\\!\\left(\\dfrac{\\tan\\left(\\frac{x}{2}\\right)}{\\sqrt{3}}\\right) + C',
      intro: 'Wir leiten zuerst $dx$ und $\\cos x$ kurz her und knacken dann das Einstiegsintegral.',
      steps: [
        {
          id: 's1',
          title: 'Differential $dx$ aus $x = 2\\arctan(t)$',
          formulaLatex: 't = \\tan\\!\\left(\\dfrac{x}{2}\\right) \\iff x = 2\\arctan(t) \\implies dx = \\dfrac{2}{1 + t^2}\\,dt',
          ruleTag: 'Umkehrfunktion',
          whyDetail:
            'Weil $(\\arctan t)\' = \\dfrac{1}{1+t^2}$ gilt, folgt durch Multiplikation mit $2$ sofort $dx = \\dfrac{2}{1+t^2}\\,dt$ – komplett wurzelfrei!',
        },
        {
          id: 's2',
          title: '$\\cos x$ über den Doppelwinkel ausdrücken',
          formulaLatex:
            '\\cos x = \\cos^2\\!\\left(\\dfrac{x}{2}\\right) - \\sin^2\\!\\left(\\dfrac{x}{2}\\right) = \\dfrac{1 - \\tan^2\\left(\\frac{x}{2}\\right)}{1 + \\tan^2\\left(\\frac{x}{2}\\right)} = \\dfrac{1 - t^2}{1 + t^2}',
          ruleTag: 'Doppelwinkel',
          whyDetail:
            'Wir teilen Zähler und Nenner von $\\dfrac{\\cos^2(x/2) - \\sin^2(x/2)}{\\cos^2(x/2) + \\sin^2(x/2)}$ durch $\\cos^2(x/2) \\neq 0$ und erhalten sofort $\\dfrac{1 - t^2}{1 + t^2}$.',
        },
        {
          id: 's3',
          title: 'In $\\int \\dfrac{1}{2 + \\cos x}\\,dx$ einsetzen',
          formulaLatex:
            '\\int \\dfrac{1}{2 + \\dfrac{1 - t^2}{1 + t^2}} \\cdot \\dfrac{2}{1 + t^2}\\,dt = \\int \\dfrac{2}{2(1 + t^2) + (1 - t^2)}\\,dt',
          ruleTag: 'Kürzen mit $(1+t^2)$',
          whyDetail:
            'Der Faktor $(1+t^2)$ aus $dx$ multipliziert sich exakt in den Nenner hinein und hebt den Doppelbruch sofort auf!',
          checkpoint: {
            prompt: 'Welcher vereinfachte Nenner entsteht aus $2(1 + t^2) + (1 - t^2)$?',
            options: [
              { id: 'a', labelLatex: '3 + t^2' },
              { id: 'b', labelLatex: '3 + 3t^2' },
              { id: 'c', labelLatex: '1 + t^2' },
            ],
            correctOptionId: 'a',
            explanation: '$2 + 2t^2 + 1 - t^2 = 3 + t^2$ – eine klassische $\\arctan$-Form!',
          },
        },
        {
          id: 's4',
          title: 'Standard-$\\arctan$-Integral auswerten & rücksubstituieren',
          formulaLatex:
            '\\int \\dfrac{2}{3 + t^2}\\,dt = \\dfrac{2}{\\sqrt{3}}\\arctan\\!\\left(\\dfrac{t}{\\sqrt{3}}\\right) + C = \\dfrac{2}{\\sqrt{3}}\\arctan\\!\\left(\\dfrac{\\tan\\left(\\frac{x}{2}\\right)}{\\sqrt{3}}\\right) + C',
          ruleTag: 'Arctan-Formel',
          whyDetail:
            'Mit $\\int \\dfrac{1}{a^2 + t^2}\\,dt = \\dfrac{1}{a}\\arctan\\!\\left(\\dfrac{t}{a}\\right)$ für $a = \\sqrt{3}$ und anschließendem Rückeinsetzen von $t = \\tan(x/2)$ ist das Integral gelöst.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom Trig-Bruch zum Arctan in 4 Zeilen',
      recapProblem: 'Gesucht war $\\int \\dfrac{1}{2 + \\cos x}\\,dx$.',
      solutionStepsLatex: [
        't = \\tan\\!\\left(\\dfrac{x}{2}\\right), \\quad \\cos x = \\dfrac{1-t^2}{1+t^2}, \\quad dx = \\dfrac{2}{1+t^2}\\,dt',
        '\\int \\dfrac{2}{3 + t^2}\\,dt = \\dfrac{2}{\\sqrt{3}}\\arctan\\!\\left(\\dfrac{\\tan\\left(\\frac{x}{2}\\right)}{\\sqrt{3}}\\right) + C',
      ],
      finalAnswer: 'Weierstraß ist der zuverlässige Plan B für jeden rationalen $\\sin/\\cos$-Bruch.',
      takeaway: 'Merke dir besonders $dx = \\dfrac{2}{1+t^2}\\,dt$ – der Nenner $1+t^2$ kürzt sich fast immer weg!',
      animation: {
        scene: 'trig-sub-semicircle',
        controls: [{ id: 'theta', label: 'Winkel x', min: -1.3, max: 1.3, step: 0.05, defaultValue: 0.9 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Weierstraß-Übersetzung',
      prompt: 'Welches $t$-Integral entsteht aus $\\int \\dfrac{1}{1 + \\sin x}\\,dx$ durch $t = \\tan\\!\\left(\\dfrac{x}{2}\\right)$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '\\int \\dfrac{2}{(1 + t)^2}\\,dt' },
          { id: 'b', latex: '\\int \\dfrac{2}{1 + t^2}\\,dt' },
          { id: 'c', latex: '\\int \\dfrac{1}{1 + 2t}\\,dt' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Ersetze $\\sin x = \\dfrac{2t}{1+t^2}$ und multipliziere den Nenner mit $1+t^2$.',
      solutionExplanation:
        'Der Nenner wird zu $(1+t^2) + 2t = (1+t)^2$. Damit ist $\\int \\dfrac{2}{(1+t)^2}\\,dt = -\\dfrac{2}{1+t} + C$ sofort gelöst!',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Polstellen-Falle bei bestimmten Integralen',
      prompt: 'Warum darfst du die Stammfunktion $F(x) = \\dfrac{2}{\\sqrt{3}}\\arctan\\!\\left(\\dfrac{\\tan(x/2)}{\\sqrt{3}}\\right)$ für $\\int_0^{2\\pi} \\dfrac{1}{2+\\cos x}\\,dx$ NICHT blind als $F(2\\pi) - F(0) = 0$ auswerten?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Weil $\\tan\\!\\left(\\dfrac{x}{2}\\right)$ bei $x = \\pi$ eine Sprungstelle/Polstelle hat – der Integrand ist überall positiv!' },
          { id: 'b', text: 'Weil $\\cos x$ bei $x = \\pi$ negativ ist' },
          { id: 'c', text: 'Weil $\\arctan$ nicht differenzierbar ist' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Da $\\dfrac{1}{2+\\cos x} \\ge \\dfrac{1}{3} > 0$ ist, kann die Fläche über $[0, 2\\pi]$ niemals $0$ sein!',
      solutionExplanation:
        'Bei $x = \\pi$ springt $\\tan(x/2)$ von $+\\infty$ auf $-\\infty$. Nutzt man Symmetrie $2\\int_0^{\\pi} = 2\\int_0^{\\infty} \\dfrac{2}{3+t^2}\\,dt$, erhält man das richtige Ergebnis $\\dfrac{2\\pi}{\\sqrt{3}}$.',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: Weierstraß-Substitution',
      keyTakeaways: [
        'Verwandelt jede rationale Funktion von $\\sin x$ und $\\cos x$ in eine rationale Funktion von $t = \\tan(x/2)$.',
        'Bei bestimmten Integralen über $x = \\pi$ immer zuerst Symmetrie nutzen oder bei $\\pi$ aufspalten.',
      ],
      keyFormulasLatex: [
        { label: 'Weierstraß-Tripel', latex: '\\sin x = \\dfrac{2t}{1+t^2}, \\quad \\cos x = \\dfrac{1-t^2}{1+t^2}, \\quad dx = \\dfrac{2}{1+t^2}\\,dt' },
      ],
      pitfallWarning:
        'Ein positiver Integrand kann niemals Integral $0$ haben – prüfe bei $\\tan(x/2)$ immer, ob $x = \\pi$ im Integrationsintervall liegt!',
    },
  ],
};

export const LESSON_TECH_RECIPROCAL_SUB: Lesson = {
  id: 'tech-reciprocal-sub',
  courseId: 'tech1',
  moduleId: 'tech-m2-smart-subs',
  order: 3,
  title: 'Kehrwert- & $u = x \\pm \\dfrac{1}{x}$-Trick',
  subtitle: 'Der klassische Integration-Bee-Trick für symmetrische Polynome wie $\\int \\dfrac{x^2+1}{x^4+1}\\,dx$',
  estimatedMinutes: 6,
  concepts: [
    'Division durch $x^2$ macht Symmetrie sichtbar',
    'Quadratische Ergänzung in $u = x - \\dfrac{1}{x}$ (mit $du = \\left(1 + \\dfrac{1}{x^2}\\right)dx$)',
  ],
  keywords: ['x - 1/x', 'Kehrwert', 'x^4+1', 'Integration Bee', 'Math Scribbles'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Technik-Werkzeug · Sektion 2',
      title: 'Wie knackt man $\\int \\dfrac{x^2 + 1}{x^4 + 1}\\,dx$ ohne grauenhafte Partialbrüche?',
      story:
        'Wer $x^4 + 1$ in reelle quadratische Faktoren zerlegt, rechnet sich mit Partialbrüchen schwindelig. Ein einziger eleganter Zug – **Zähler und Nenner durch $x^2$ teilen** – lässt das ganze Integral in 3 Zeilen zusammenfallen.',
      question:
        'Welche Substitution $u$ hat als Ableitung genau den neuen Zähler $1 + \\dfrac{1}{x^2}$?',
      animation: {
        scene: 'substitution-area-match',
        controls: [{ id: 'a', label: 'Grenze b', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Das symmetrische $x \\pm \\dfrac{1}{x}$-Paar',
      explanation:
        'Teilen wir durch $x^2$, entstehen im Zähler $1 + \\dfrac{1}{x^2}$ (oder $1 - \\dfrac{1}{x^2}$) und im Nenner $x^2 + \\dfrac{1}{x^2}$. Jetzt nutzen wir die magische Identität $\\left(x - \\dfrac{1}{x}\\right)^2 = x^2 - 2 + \\dfrac{1}{x^2}$, um den Nenner direkt durch $u^2 + 2$ auszudrücken!',
      formulaLatex:
        'u = x - \\dfrac{1}{x} \\implies du = \\left(1 + \\dfrac{1}{x^2}\\right)dx \\quad \\text{und} \\quad x^2 + \\dfrac{1}{x^2} = u^2 + 2',
      prerequisites: ['Binomische Formel', 'Standardintegral $\\int \\dfrac{du}{u^2 + a^2}$'],
      patternSignature: {
        clues: [
          'Nenner ist symmetrisch (palindromisch) wie $x^4 + 1$ oder $x^4 + k x^2 + 1$',
          'Zähler ist $x^2 + 1$ (passt zu $u = x - \\dfrac{1}{x}$) oder $x^2 - 1$ (passt zu $u = x + \\dfrac{1}{x}$)',
        ],
        firstMoveLatex: '\\dfrac{x^2 \\pm 1}{x^4 + k x^2 + 1} = \\dfrac{1 \\pm \\frac{1}{x^2}}{x^2 + k + \\frac{1}{x^2}}',
        warning:
          'Wähle das Vorzeichen in $u = x \\mp \\dfrac{1}{x}$ immer **entgegengesetzt** zum Zähler, damit $du$ exakt zum Zähler passt! Außerdem bei $x = 0$ aufpassen, falls ein bestimmtes Integral über $0$ läuft.',
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung für $\\int \\dfrac{x^2 + 1}{x^4 + 1}\\,dx$',
      goalLatex:
        '\\int \\dfrac{x^2 + 1}{x^4 + 1}\\,dx = \\dfrac{1}{\\sqrt{2}}\\arctan\\!\\left(\\dfrac{x^2 - 1}{x\\sqrt{2}}\\right) + C',
      intro: 'Vier glasklare Schritte – kein einziges lineares Gleichungssystem nötig.',
      steps: [
        {
          id: 's1',
          title: 'Zähler und Nenner durch $x^2$ teilen ($x \\neq 0$)',
          formulaLatex:
            '\\int \\dfrac{x^2 + 1}{x^4 + 1}\\,dx = \\int \\dfrac{1 + \\dfrac{1}{x^2}}{x^2 + \\dfrac{1}{x^2}}\\,dx',
          ruleTag: 'Kürzen mit $x^2$',
          whyDetail:
            'Für $x \\neq 0$ dürfen wir Zähler und Nenner durch $x^2$ teilen. Plötzlich steht im Zähler die Ableitung von $x - \\dfrac{1}{x}$!',
        },
        {
          id: 's2',
          title: 'Nenner als Quadrat von $u = x - \\dfrac{1}{x}$ umschreiben',
          formulaLatex:
            '\\left(x - \\dfrac{1}{x}\\right)^2 = x^2 - 2 + \\dfrac{1}{x^2} \\implies x^2 + \\dfrac{1}{x^2} = \\left(x - \\dfrac{1}{x}\\right)^2 + 2',
          ruleTag: 'Binomische Ergänzung',
          whyDetail:
            'Da im gemischten Term $2 \\cdot x \\cdot \\dfrac{1}{x} = 2$ das $x$ komplett wegfällt, lässt sich $x^2 + \\dfrac{1}{x^2}$ rein durch $u^2 + 2$ darstellen.',
          checkpoint: {
            prompt: 'Was wäre die richtige Substitution, wenn im Zähler $x^2 - 1$ statt $x^2 + 1$ stünde?',
            options: [
              { id: 'a', labelLatex: 'u = x + \\dfrac{1}{x}' },
              { id: 'b', labelLatex: 'u = x - \\dfrac{1}{x}' },
            ],
            correctOptionId: 'a',
            explanation:
              'Weil $\\dfrac{d}{dx}\\left(x + \\dfrac{1}{x}\\right) = 1 - \\dfrac{1}{x^2}$ exakt zum Zähler $\\dfrac{x^2 - 1}{x^2}$ passt!',
          },
        },
        {
          id: 's3',
          title: 'Substituieren und integrieren',
          formulaLatex:
            '\\int \\dfrac{du}{u^2 + 2} = \\dfrac{1}{\\sqrt{2}}\\arctan\\!\\left(\\dfrac{u}{\\sqrt{2}}\\right) + C',
          ruleTag: 'Arctan-Integral',
          whyDetail:
            'Mit $a = \\sqrt{2}$ greift direkt das Standardintegral $\\int \\dfrac{du}{u^2 + a^2} = \\dfrac{1}{a}\\arctan\\!\\left(\\dfrac{u}{a}\\right) + C$.',
        },
        {
          id: 's4',
          title: 'Rücksubstituieren',
          formulaLatex:
            '= \\dfrac{1}{\\sqrt{2}}\\arctan\\!\\left(\\dfrac{x - \\frac{1}{x}}{\\sqrt{2}}\\right) + C = \\dfrac{1}{\\sqrt{2}}\\arctan\\!\\left(\\dfrac{x^2 - 1}{x\\sqrt{2}}\\right) + C',
          ruleTag: 'Rücksubstitution',
          whyDetail:
            'Im letzten Schritt erweitern wir das Argument des $\\arctan$ mit $x$, damit kein Doppelbruch stehen bleibt.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Vom Quartik-Nenner zum Arctan in 4 Zeilen',
      recapProblem: 'Gesucht war $\\int \\dfrac{x^2 + 1}{x^4 + 1}\\,dx$.',
      solutionStepsLatex: [
        '\\dfrac{x^2+1}{x^4+1} = \\dfrac{1 + x^{-2}}{(x - x^{-1})^2 + 2}',
        '\\int \\dfrac{du}{u^2 + 2} = \\dfrac{1}{\\sqrt{2}}\\arctan\\!\\left(\\dfrac{x^2 - 1}{x\\sqrt{2}}\\right) + C',
      ],
      finalAnswer: 'Bonus-Trick: Für $\\int \\dfrac{1}{x^4+1}\\,dx$ schreibst du einfach $1 = \\dfrac{1}{2}(x^2+1) - \\dfrac{1}{2}(x^2-1)$ und löst beide Teile mit genau diesem Trick!',
      takeaway: 'Palindromischer Nenner $x^4 + kx^2 + 1$? Sofort durch $x^2$ teilen!',
      animation: {
        scene: 'substitution-area-match',
        controls: [{ id: 'a', label: 'Grenze b', min: 0.5, max: 2.5, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Das Gegenstück mit Minus',
      prompt: 'Wie schreibt man $x^2 + \\dfrac{1}{x^2}$ um, wenn man $u = x + \\dfrac{1}{x}$ wählt?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'u^2 - 2' },
          { id: 'b', latex: 'u^2 + 2' },
          { id: 'c', latex: 'u^2 - 1' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Berechne $\\left(x + \\dfrac{1}{x}\\right)^2 = x^2 + 2 + \\dfrac{1}{x^2}$.',
      solutionExplanation: 'Subtrahiert man $2$ auf beiden Seiten, erhält man $x^2 + \\dfrac{1}{x^2} = u^2 - 2$.',
    },
    {
      id: 'e2',
      type: 'exercise',
      category: 'edge-case',
      title: 'Bestimmtes Integral über $0$ bis $\\infty$',
      prompt: 'Was passiert mit den Grenzen $x \\in (0, \\infty)$, wenn du $u = x - \\dfrac{1}{x}$ substituierst?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: 'u \\in (-\\infty, +\\infty)' },
          { id: 'b', latex: 'u \\in (0, +\\infty)' },
          { id: 'c', latex: 'u \\in (-1, +1)' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Prüfe $\\lim_{x \\to 0^+} \\left(x - \\dfrac{1}{x}\\right)$ und $\\lim_{x \\to \\infty} \\left(x - \\dfrac{1}{x}\\right)$.',
      solutionExplanation:
        'Für $x \\to 0^+$ geht $u \\to -\\infty$, für $x \\to +\\infty$ geht $u \\to +\\infty$. Deshalb gilt $\\int_0^{\\infty} \\dfrac{x^2+1}{x^4+1}\\,dx = \\int_{-\\infty}^{\\infty} \\dfrac{du}{u^2+2} = \\dfrac{\\pi}{\\sqrt{2}}$!',
    },
    {
      id: 's1',
      type: 'summary',
      title: 'Merksatz: $u = x \\pm \\dfrac{1}{x}$-Trick',
      keyTakeaways: [
        'Bei symmetrischen Quartiken im Nenner ($x^4 + kx^2 + 1$) Zähler und Nenner durch $x^2$ teilen.',
        '$u = x - \\dfrac{1}{x}$ liefert $du = (1+x^{-2})dx$ und $x^2+x^{-2} = u^2+2$; $u = x + \\dfrac{1}{x}$ liefert $du = (1-x^{-2})dx$ und $x^2+x^{-2} = u^2-2$.',
      ],
      keyFormulasLatex: [
        { label: 'Plus-Variante', latex: '\\int_0^{\\infty} \\dfrac{x^2+1}{x^4+1}\\,dx = \\dfrac{\\pi}{\\sqrt{2}}' },
      ],
      pitfallWarning:
        'Die Substitution $u = x - \\dfrac{1}{x}$ ist bei $x = 0$ unstetig – bei bestimmten Integralen über $0$ hinweg in $(-\\infty, 0)$ und $(0, \\infty)$ aufteilen!',
    },
  ],
};

export const TECHNIQUES_WAVE1A_LESSONS: Lesson[] = [
  LESSON_TECH_DI_METHOD,
  LESSON_TECH_COMPLEXIFY,
  LESSON_TECH_WEIERSTRASS,
  LESSON_TECH_RECIPROCAL_SUB,
];
