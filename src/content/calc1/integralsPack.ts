import type { Lesson } from '@/types/lesson';

/**
 * Calculus 1 – Integralrechnungs-Paket (4 vollständige Lektionen):
 * 1. Grundintegrale, Stammfunktionen & Konstante +C
 * 2. Orientierte Flächen & Flächen zwischen zwei Kurven
 * 3. Mittelwert einer Funktion & MWS der Integralrechnung
 * 4. Substitutionsregel inkl. Grenzen-Transformation
 */

export const LESSON_C1_BASIC_INTEGRALS_C: Lesson = {
  id: 'c1-12-basic-integrals-c',
  courseId: 'calc1',
  moduleId: 'c1-m4-integrals',
  order: 3,
  title: 'Stammfunktionen & Konstante $+C$',
  subtitle: 'Warum unbestimmte Integrale ganze Kurvenscharen sind – plus alle Grundintegrale',
  estimatedMinutes: 6,
  concepts: ['Stammfunktion $F\'(x) = f(x)$ & Kurvenschar $+C$', 'Potenzregel der Integration $\\int x^n\\,dx$'],
  keywords: ['Stammfunktion', 'Integrationskonstante', 'Grundintegrale', 'unbestimmtes Integral', 'Anfangswert'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Physik & Rückwärtsrechnen',
      title: 'Du kennst die Geschwindigkeit $v(t) = 2t$ – wo genau bist du?',
      story:
        'Stell dir vor, du fährst mit genau $v(t) = 2t$ los. Du weißt zwar, wie sich dein Ort ändert ($s\'(t) = 2t$), aber ohne deinen Startpunkt $s(0) = C$ gibt es unendlich viele mögliche Ortskurven $s(t) = t^2 + C$, die alle exakt dieselbe Steigung besitzen!',
      question:
        'Warum verschwindet beim Ableiten jede Konstante $C$ – und warum muss sie beim Integrieren zwingend zurückkehren?',
      animation: {
        scene: 'antiderivative-family',
        controls: [{ id: 'c', label: 'Konstante C', min: -2.0, max: 3.0, step: 0.5, defaultValue: 0.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Unbestimmtes Integral & Grundintegrale',
      explanation:
        'Das unbestimmte Integral $\\int f(x)\\,dx$ bezeichnet die Gesamtheit ALLER Stammfunktionen $F(x) + C$ mit $F\'(x) = f(x)$. Verschiebt man den Graphen vertikal um $C$, bleiben alle Tangenten parallel!',
      formulaLatex: "\\int x^r\\,dx = \\dfrac{x^{r+1}}{r+1} + C \\quad (r \\neq -1) \\qquad \\text{und} \\qquad \\int \\dfrac{1}{x}\\,dx = \\ln|x| + C",
      prerequisites: ['Potenzregel der Ableitung', 'Mittelwertsatz ($g\'(x) = 0 \\Rightarrow g$ ist konstant)'],
      animation: {
        scene: 'antiderivative-family',
        controls: [{ id: 'c', label: 'Konstante C', min: -2.0, max: 3.0, step: 0.5, defaultValue: 1.5 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Beweis: Warum unterscheiden sich Stammfunktionen NUR um $+C$?',
      goalLatex: "F_1'(x) = F_2'(x) \\;\\Longrightarrow\\; F_1(x) - F_2(x) = C",
      intro: 'Dass $(F(x)+C)\' = f(x)$ gilt, ist leicht. Aber woher wissen wir sicher, dass es keine völlig ANDERE Stammfunktion ohne vertikale Verschiebung gibt?',
      steps: [
        {
          id: 's1',
          title: 'Differenzfunktion $D(x) = F_1(x) - F_2(x)$ bilden',
          formulaLatex: "D(x) := F_1(x) - F_2(x) \\quad\\Longrightarrow\\quad D'(x) = F_1'(x) - F_2'(x) = f(x) - f(x) = 0",
          ruleTag: 'Linearität',
          whyDetail:
            'Angenommen $F_1$ und $F_2$ sind zwei beliebige Stammfunktionen von $f$ auf einem Intervall $I$. Dann ist die Ableitung ihrer Differenz überall gleich $0$.',
        },
        {
          id: 's2',
          title: 'Mittelwertsatz auf beliebige Punkte $x_1, x_2 \\in I$ anwenden',
          formulaLatex: "\\dfrac{D(x_2) - D(x_1)}{x_2 - x_1} = D'(c) = 0 \\quad\\Longrightarrow\\quad D(x_2) = D(x_1) =: C",
          ruleTag: 'Mittelwertsatz',
          checkpoint: {
            prompt: 'Warum ist die Voraussetzung „auf einem zusammenhängenden Intervall $I$“ hier so wichtig?',
            options: [
              { id: 'a', labelText: 'Weil bei einer Definitionslücke (z. B. $\\dfrac{1}{x}$ bei $x = 0$) links und rechts verschiedene Konstanten $C_1, C_2$ stehen könnten' },
              { id: 'b', labelText: 'Weil man nur auf $[0, 1]$ integrieren darf' },
            ],
            correctOptionId: 'a',
            explanation: 'Exakt! Bei $\\ln|x|$ darf die Konstante auf $(0, \\infty)$ sogar eine andere sein als auf $(-\\infty, 0)$.',
          },
          whyDetail:
            'Nach dem Mittelwertsatz existiert zwischen $x_1$ und $x_2$ ein $c$ mit $\\dfrac{D(x_2)-D(x_1)}{x_2-x_1} = D\'(c) = 0$. Multiplizieren mit $(x_2 - x_1)$ liefert $D(x_2) = D(x_1)$ – die Differenz ist überall dieselbe Konstante $C$!',
        },
        {
          id: 's3',
          title: 'Potenzregel rückwärts herleiten & Spezialfall $r = -1$ prüfen',
          formulaLatex: "\\dfrac{d}{dx}\\left(\\dfrac{x^{r+1}}{r+1}\\right) = \\dfrac{(r+1) \\cdot x^r}{r+1} = x^r \\quad (r \\neq -1)",
          ruleTag: 'Probe durch Ableiten',
          whyDetail:
            'Um beim Ableiten $x^r$ zu erhalten, erhöhen wir den Exponenten um $1$ auf $r+1$ und teilen durch den neuen Exponenten $r+1$, damit er sich beim Ableiten herauskürzt. Für $r = -1$ entstünde Division durch $0$ – genau diese Lücke füllt $\\ln|x|$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Erst der Startwert fixiert die Kurve!',
      recapProblem: 'Finde die eindeutige Ortsfunktion $s(t)$ mit $s\'(t) = 2t$ und Startwert $s(0) = 1{,}5$.',
      solutionStepsLatex: [
        "s(t) = \\int 2t\\,dt = t^2 + C",
        "s(0) = 0^2 + C = 1{,}5 \\;\\Longrightarrow\\; C = 1{,}5 \\;\\Longrightarrow\\; s(t) = t^2 + 1{,}5",
      ],
      finalAnswer: 'Aus der gesamten Kurvenschar wählt die Anfangsbedingung $s(0) = 1{,}5$ genau eine einzige Parabel aus.',
      takeaway: 'Prüfe jedes unbestimmte Integral durch kurzes Ableiten im Kopf – das garantiert 100% Sicherheit!',
      animation: {
        scene: 'antiderivative-family',
        controls: [{ id: 'c', label: 'Konstante C', min: -2.0, max: 3.0, step: 0.5, defaultValue: 1.5 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Stammfunktion bestimmen',
      prompt: 'Was ist das unbestimmte Integral $\\int \\left(3x^2 - \\dfrac{1}{x} + \\cos(x)\\right)\\,dx$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "x^3 - \\ln|x| + \\sin(x) + C" },
          { id: 'b', latex: "x^3 - \\ln|x| - \\sin(x) + C" },
          { id: 'c', latex: "6x + \\dfrac{1}{x^2} - \\sin(x) + C" },
          { id: 'd', latex: "x^3 + \\dfrac{1}{x^2} + \\sin(x) + C" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Integriere jeden Summanden einzeln und mache die Ableitungsprobe: $(\\sin x)\' = +\\cos x$!',
      solutionExplanation:
        'Probe durch Ableiten: $(x^3 - \\ln|x| + \\sin x + C)\' = 3x^2 - \\dfrac{1}{x} + \\cos x$. Exakt!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Stammfunktionen sitzen',
      keyFormulasLatex: [
        { label: 'Potenz', latex: "\\int x^r\\,dx = \\dfrac{x^{r+1}}{r+1} + C \\; (r \\neq -1)" },
        { label: 'Logarithmus', latex: "\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C" },
        { label: 'Trig & Exp', latex: "\\int e^x\\,dx = e^x + C, \\quad \\int \\sin x\\,dx = -\\cos x + C" },
      ],
      keyTakeaways: [
        'Jede Stammfunktion eines Intervalls unterscheidet sich von jeder anderen nur durch eine additive Konstante $+C$.',
        'Integrale sind linear: Konstanten vorziehen und Summen gliedweise integrieren.',
      ],
      pitfallWarning:
        'Verwechsle beim Integrieren nicht die Vorzeichen von Sinus und Cosinus: $\\int \\sin(x)\\,dx = -\\cos(x) + C$, aber $\\int \\cos(x)\\,dx = +\\sin(x) + C$!',
    },
  ],
};

export const LESSON_C1_AREAS_BETWEEN_CURVES: Lesson = {
  id: 'c1-13-areas-between-curves',
  courseId: 'calc1',
  moduleId: 'c1-m4-integrals',
  order: 4,
  title: 'Flächen zwischen zwei Kurven',
  subtitle: 'Orientierte Bilanz vs. echter Flächeninhalt – und warum Schnittpunkte entscheidend sind',
  estimatedMinutes: 6,
  concepts: ['Orientierte Flächenbilanz vs. Betragsfläche', 'Fläche $\\int_a^b |f(x) - g(x)|\\,dx$'],
  keywords: ['Fläche zwischen Kurven', 'orientierte Fläche', 'Schnittpunkte', 'Betrag', 'Integral'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Geometrie & Bilanz',
      title: 'Warum wird das Integral plötzlich kleiner, wenn sich zwei Kurven kreuzen?',
      story:
        'Zieh den Regler für die Obergrenze $b$ über den Schnittpunkt $x = 1$ hinaus! Zwischen $0$ und $1$ liegt $f(x) = 2x - x^2$ über $g(x) = x^2$ (grüne positive Fläche). Ab $x = 1$ tauschen beide Kurven die Rollen – das Integral zieht jetzt die rote Fläche ab!',
      question:
        'Wie berechnen wir den echten geometrischen Flächeninhalt zwischen zwei Kurven, ohne dass sich Flächen gegenseitig auslöschen?',
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Oben minus Unten – und an Schnittpunkten aufteilen',
      explanation:
        'Ein schmaler vertikaler Streifen zwischen $f(x)$ und $g(x)$ hat stets die positive Höhe $|f(x) - g(x)|$. Kreuzen sich die Kurven, muss das Integral an jedem Schnittpunkt in Teilintervalle zerlegt werden.',
      formulaLatex: "A = \\int_a^b \\bigl|f(x) - g(x)\\bigr|\\,dx = \\sum_k \\left|\\int_{x_k}^{x_{k+1}} \\bigl(f(x) - g(x)\\bigr)\\,dx\\right|",
      prerequisites: ['Hauptsatz der Differential- und Integralrechnung (HDI)', 'Nullstellen von $f(x) - g(x) = 0$ finden'],
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 1.35 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung der Flächenformel aus Riemann-Streifen',
      goalLatex: "A = \\int_a^b \\bigl(f_{\\text{oben}}(x) - g_{\\text{unten}}(x)\\bigr)\\,dx",
      intro: 'Wir zeigen, warum die Formel „Oben minus Unten“ selbst dann gilt, wenn eine oder beide Kurven unterhalb der $x$-Achse liegen!',
      steps: [
        {
          id: 's1',
          title: 'Vertikalen Streifen der Breite $\\Delta x$ betrachten',
          formulaLatex: "\\Delta A_i = \\bigl(f(x_i) - g(x_i)\\bigr) \\cdot \\Delta x",
          ruleTag: 'Rechteckstreifen',
          whyDetail:
            'Liegt $f(x_i) \\ge g(x_i)$, ist der vertikale Abstand beider Punkte exakt $f(x_i) - g(x_i)$. Selbst wenn $f(x_i) = -1$ und $g(x_i) = -4$ negativ sind, ergibt $(-1) - (-4) = +3$ exakt die positive Streifenhöhe!',
        },
        {
          id: 's2',
          title: 'Alle Streifen summieren und Grenzwert $\\Delta x \\to 0$ bilden',
          formulaLatex: "A = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} \\bigl(f(x_i) - g(x_i)\\bigr) \\cdot \\Delta x = \\int_a^b \\bigl(f(x) - g(x)\\bigr)\\,dx",
          ruleTag: 'Riemann-Integral',
          whyDetail:
            'Das Integral summiert unendlich viele unendlich schmale Streifen zwischen beiden Kurven. Die Lage relativ zur $x$-Achse spielt dabei keine Rolle mehr – es zählt nur die Differenz $f(x) - g(x)$.',
        },
        {
          id: 's3',
          title: 'Schnittpunkte bestimmen und Teilintegrale mit Beträgen addieren',
          formulaLatex: "f(x) - g(x) = 0 \\;\\Longrightarrow\\; 2x - x^2 - x^2 = 2x(1 - x) = 0 \\;\\Longrightarrow\\; x_1 = 0,\\; x_2 = 1",
          ruleTag: 'Schnittpunkte',
          checkpoint: {
            prompt: 'Was passiert, wenn wir $\\int_0^{1{,}5} (f(x) - g(x))\\,dx$ OHNE Aufteilen bei $x = 1$ berechnen?',
            options: [
              { id: 'a', labelText: 'Die rote Fläche auf $[1,\\,1{,}5]$ wird abgezogen – wir erhalten nur die Bilanz, nicht die Gesamtfläche!' },
              { id: 'b', labelText: 'Das Integral ignoriert negative Werte automatisch' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Für $b = 1{,}5$ ergibt die reine Bilanz $1{,}5^2 - \\dfrac{2}{3}\\cdot 1{,}5^3 = 0$, obwohl offensichtlich Fläche vorhanden ist!',
          },
          whyDetail:
            'Zwischen zwei benachbarten Schnittpunkten wechselt $f(x) - g(x)$ das Vorzeichen nicht. Deshalb setzen wir erst nach der Integration jedes Teilabschnitts Betragsstriche.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Exakte eingeschlossene Fläche zwischen $2x - x^2$ und $x^2$',
      recapProblem: 'Wie groß ist die eingeschlossene Fläche zwischen $f(x) = 2x - x^2$ und $g(x) = x^2$?',
      solutionStepsLatex: [
        "A = \\int_0^1 \\bigl((2x - x^2) - x^2\\bigr)\\,dx = \\int_0^1 (2x - 2x^2)\\,dx",
        "= \\left[x^2 - \\dfrac{2}{3}x^3\\right]_0^1 = 1 - \\dfrac{2}{3} = \\dfrac{1}{3}",
      ],
      finalAnswer: 'Die eingeschlossene linsenförmige Fläche beträgt exakt $\\dfrac{1}{3} \\approx 0{,}333$.',
      takeaway: 'Merke den goldenen Dreischritt: (1) Schnittpunkte lösen, (2) Teilintegrale bilden, (3) Beträge addieren.',
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'edge-case',
      title: 'Bilanz vs. Fläche bei $\\sin(x)$',
      prompt: 'Welchen echten Flächeninhalt schließt $f(x) = \\sin(x)$ mit der $x$-Achse auf $[0,\\,2\\pi]$ ein?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '4' },
          { id: 'b', latex: '0' },
          { id: 'c', latex: '2' },
          { id: 'd', latex: '2\\pi' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Teile bei der Nullstelle $x = \\pi$ auf: $\\int_0^{\\pi} \\sin(x)\\,dx = 2$ und $\\int_{\\pi}^{2\\pi} \\sin(x)\\,dx = -2$.',
      solutionExplanation:
        'Die Bilanz wäre $2 + (-2) = 0$, aber der echte Flächeninhalt ist $|2| + |-2| = 4$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Flächenberechnung sicher beherrscht',
      keyFormulasLatex: [
        { label: 'Fläche zwischen Kurven', latex: "A = \\int_a^b \\bigl|f(x) - g(x)\\bigr|\\,dx" },
      ],
      keyTakeaways: [
        'Ein bestimmtes Integral liefert immer eine orientierte Flächenbilanz (Vorzeichen zählt!).',
        'Für echte geometrische Flächen immer erst $f(x) = g(x)$ lösen und abschnittsweise integrieren.',
      ],
      pitfallWarning:
        'Ziehe niemals Betragsstriche einfach um das gesamte Integral: $\\left|\\int_a^b (f-g)\\,dx\\right|$ ist bei einem Schnittpunkt im Inneren FALSCH!',
    },
  ],
};

export const LESSON_C1_MEAN_VALUE_INTEGRAL: Lesson = {
  id: 'c1-14-mean-value-integral',
  courseId: 'calc1',
  moduleId: 'c1-m4-integrals',
  order: 5,
  title: 'Mittelwert & MWS der Integralrechnung',
  subtitle: 'Wie man den Durchschnitt unendlich vieler Werte einer stetigen Funktion exakt berechnet',
  estimatedMinutes: 6,
  concepts: ['Funktionsmittelwert $\\bar{f} = \\dfrac{1}{b-a}\\int_a^b f(x)\\,dx$', 'Mittelwertsatz der Integralrechnung'],
  keywords: ['Mittelwert', 'Durchschnitt', 'Mittelwertsatz', 'Integralrechnung', 'Zwischenwertsatz'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Physik & Temperatur',
      title: 'Was ist die exakte Durchschnittstemperatur eines ganzen Tages?',
      story:
        'Bei $4$ Messwerten bildest du einfach $\\dfrac{T_1 + T_2 + T_3 + T_4}{4}$. Doch eine Temperaturkurve $f(t)$ hat im Intervall $[a, b]$ unendlich viele Werte! Wie bildet man den exakten Durchschnitt einer stetigen Kurve?',
      question:
        'Welche Rechteckshöhe $\\bar{f}$ hat über $[a, b]$ exakt dieselbe Fläche wie die geschwungene Kurve $f(x)$?',
      animation: {
        scene: 'mean-value-integral',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.6, max: 2.5, step: 0.05, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Mittelwert einer Funktion & MWS der Integralrechnung',
      explanation:
        'Teilt man die Gesamtfläche $\\int_a^b f(x)\\,dx$ durch die Intervallbreite $b - a$, erhält man die mittlere Höhe $\\bar{f}$. Ist $f$ stetig, wird dieser Durchschnittswert mindestens an einer Stelle $c \\in [a, b]$ exakt angenommen.',
      formulaLatex: "\\bar{f} = \\dfrac{1}{b - a} \\int_a^b f(x)\\,dx = f(c) \\quad \\text{für mindestens ein } c \\in [a, b]",
      prerequisites: ['$f$ stetig auf dem abgeschlossenen Intervall $[a, b]$', 'Zwischenwertsatz & Satz vom Minimum/Maximum'],
      animation: {
        scene: 'mean-value-integral',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.6, max: 2.5, step: 0.05, defaultValue: 1.6 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenloser Beweis des Mittelwertsatzes der Integralrechnung',
      goalLatex: "\\exists\\, c \\in [a, b]: \\; \\int_a^b f(x)\\,dx = f(c) \\cdot (b - a)",
      intro: 'Wir kombinieren die Monotonie des Integrals mit dem Zwischenwertsatz – in nur drei klaren Schritten.',
      steps: [
        {
          id: 's1',
          title: 'Minimum $m$ und Maximum $M$ von $f$ auf $[a, b]$ nutzen',
          formulaLatex: "m \\le f(x) \\le M \\quad \\text{für alle } x \\in [a, b]",
          ruleTag: 'Weierstraß',
          whyDetail:
            'Weil $f$ auf dem abgeschlossenen Intervall $[a, b]$ stetig ist, nimmt $f$ dort ein globales Minimum $m$ und ein globales Maximum $M$ an.',
        },
        {
          id: 's2',
          title: 'Ungleichung von $a$ bis $b$ integrieren und durch $(b-a)$ teilen',
          formulaLatex: "m \\cdot (b - a) \\le \\int_a^b f(x)\\,dx \\le M \\cdot (b - a) \\;\\Longrightarrow\\; m \\le \\dfrac{1}{b - a}\\int_a^b f(x)\\,dx \\le M",
          ruleTag: 'Monotonie des Integrals',
          whyDetail:
            'Die Fläche unter $f$ liegt sicher zwischen dem kleinsten Rechteck $m(b-a)$ und dem größten Rechteck $M(b-a)$. Da $b - a > 0$ gilt, drehen sich beim Teilen durch $(b-a)$ die Ungleichheitszeichen nicht um.',
        },
        {
          id: 's3',
          title: 'Zwischenwertsatz anwenden',
          formulaLatex: "\\bar{f} := \\dfrac{1}{b-a}\\int_a^b f(x)\\,dx \\in [m, M] \\;\\Longrightarrow\\; \\exists\\, c \\in [a, b]: \\; f(c) = \\bar{f}",
          ruleTag: 'Zwischenwertsatz',
          checkpoint: {
            prompt: 'Woher wissen wir, dass es wirklich eine Stelle $c$ mit $f(c) = \\bar{f}$ gibt?',
            options: [
              { id: 'a', labelText: 'Weil $f$ stetig ist und nach dem Zwischenwertsatz jeden Wert zwischen $m$ und $M$ annimmt' },
              { id: 'b', labelText: 'Weil $c$ immer genau die Mitte $\\dfrac{a+b}{2}$ ist' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Achtung: $c$ ist im Allgemeinen NICHT die Intervallmitte – nur bei linearen Funktionen fällt $c$ mit $\\dfrac{a+b}{2}$ zusammen.',
          },
          whyDetail:
            'Eine stetige Funktion überspringt keinen Wert zwischen ihrem Minimum $m$ und Maximum $M$. Da $\\bar{f}$ in $[m, M]$ liegt, existiert mindestens eine Stelle $c$ mit $f(c) = \\bar{f}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Durchschnitt von $f(x) = x^2$ auf $[0, 3]$ berechnen',
      recapProblem: 'Welchen Mittelwert hat $f(x) = x^2$ auf $[0, 3]$, und wo wird er angenommen?',
      solutionStepsLatex: [
        "\\bar{f} = \\dfrac{1}{3 - 0} \\int_0^3 x^2\\,dx = \\dfrac{1}{3} \\cdot \\left[\\dfrac{x^3}{3}\\right]_0^3 = \\dfrac{1}{3} \\cdot 9 = 3",
        "f(c) = c^2 = 3 \\;\\Longrightarrow\\; c = \\sqrt{3} \\approx 1{,}732 \\in [0, 3]",
      ],
      finalAnswer: 'Der exakte Mittelwert ist $3$ (kleiner als der Wert $\\dfrac{0+9}{2} = 4{,}5$, weil die Parabel unten flacher ist!).',
      takeaway: 'Genau dieser Mittelwertsatz der Integralrechnung ist übrigens der Schlüsselschritt im Beweis des Hauptsatzes (HDI)!',
      animation: {
        scene: 'mean-value-integral',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.6, max: 2.5, step: 0.05, defaultValue: 2.2 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Mittelwert einer Halbwelle',
      prompt: 'Berechne den Mittelwert von $f(x) = \\sin(x)$ auf dem Intervall $[0,\\,\\pi]$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\dfrac{2}{\\pi}" },
          { id: 'b', latex: "\\dfrac{1}{\\pi}" },
          { id: 'c', latex: "\\dfrac{1}{2}" },
          { id: 'd', latex: "2" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Berechne $\\int_0^{\\pi} \\sin(x)\\,dx = 2$ und teile durch die Intervalllänge $\\pi - 0 = \\pi$.',
      solutionExplanation:
        '$\\bar{f} = \\dfrac{1}{\\pi - 0} \\cdot [-\\cos(x)]_0^{\\pi} = \\dfrac{1}{\\pi} \\cdot (1 - (-1)) = \\dfrac{2}{\\pi} \\approx 0{,}637$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Mittelwertsatz der Integralrechnung verstanden',
      keyFormulasLatex: [
        { label: 'Mittelwert', latex: "\\bar{f} = \\dfrac{1}{b-a}\\int_a^b f(x)\\,dx" },
      ],
      keyTakeaways: [
        'Geometrisch glättet man die Fläche unter $f$ zu einem flächengleichen Rechteck der Höhe $\\bar{f}$.',
        'Bei nicht-stetigen Funktionen (mit Sprung) muss der Mittelwert nicht angenommen werden.',
      ],
      pitfallWarning:
        'Vergiss niemals den Vorfaktor $\\dfrac{1}{b-a}$! Ohne ihn hast du die Gesamtfläche, nicht den Durchschnitt.',
    },
  ],
};

export const LESSON_C1_SUBSTITUTION_RULE: Lesson = {
  id: 'c1-15-substitution-rule',
  courseId: 'calc1',
  moduleId: 'c1-m4-integrals',
  order: 6,
  title: 'Die Substitutionsregel',
  subtitle: 'Die Kettenregel rückwärts: Verkettete Integrale durch geschicktes Ersetzen lösen',
  estimatedMinutes: 7,
  concepts: ['Substitution $u = g(x),\\; du = g\'(x)\\,dx$', 'Grenzen-Transformation $[a,b] \\to [g(a), g(b)]$'],
  keywords: ['Substitution', 'Kettenregel rückwärts', 'Integrationsgrenzen', 'Differential', 'Integration'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Verkettete Integrale',
      title: 'Wie integriert man $\\int_0^1 2x \\cdot e^{x^2}\\,dx$ ohne Raten?',
      story:
        'Für $e^{x^2}$ allein gibt es gar keine elementare Stammfunktion – aber hier steht der Faktor $2x$ davor! Und $2x$ ist exakt die innere Ableitung von $x^2$.',
      question:
        'Wie drehen wir die Kettenregel systematisch um, und wie verwandeln sich dabei die Integrationsgrenzen?',
      animation: {
        scene: 'substitution-area-match',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.3, max: 1.2, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Substitutionsregel (mit Grenzen-Transformation)',
      explanation:
        'Ersetze den inneren Ausdruck $g(x)$ durch $u$ und das Differential $g\'(x)\\,dx$ durch $du$. Bei bestimmten Integralen ersetzt man die Grenzen $a, b$ sofort durch $g(a), g(b)$ – dann ist keine Rücksubstitution nötig!',
      formulaLatex: "\\int_a^b f\\bigl(g(x)\\bigr) \\cdot g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du",
      prerequisites: ['Kettenregel', 'Hauptsatz der Differential- und Integralrechnung (HDI)'],
      tokenLinks: [
        {
          id: 'sub-u',
          latex: 'u = g(x)',
          color: 'blue',
          meaning: 'Der innere Kern, der das Integral vereinfacht.',
          highlightKey: 'inner',
        },
        {
          id: 'sub-du',
          latex: "du = g'(x)\\,dx",
          color: 'amber',
          meaning: 'Das transformierte Längenelement – die innere Ableitung $g\'(x)$ verschwindet in $du$!',
          highlightKey: 'outer',
        },
      ],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenloser Beweis über Kettenregel & Hauptsatz',
      goalLatex: "\\int_a^b f(g(x)) \\cdot g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du",
      intro: 'Der Beweis der Substitutionsregel ist verblüffend kurz – wenn man Kettenregel und Hauptsatz sauber hintereinander schaltet.',
      steps: [
        {
          id: 's1',
          title: 'Stammfunktion $F$ von $f$ wählen und $F(g(x))$ ableiten',
          formulaLatex: "\\dfrac{d}{dx}\\Bigl(F\\bigl(g(x)\\bigr)\\Bigr) = F'\\bigl(g(x)\\bigr) \\cdot g'(x) = f\\bigl(g(x)\\bigr) \\cdot g'(x)",
          ruleTag: 'Kettenregel',
          whyDetail:
            'Sei $F$ eine Stammfunktion von $f$, also $F\'(u) = f(u)$. Leiten wir die Verkettung $F(g(x))$ nach $x$ ab, liefert die Kettenregel exakt unseren Integranden $f(g(x)) \\cdot g\'(x)$!',
        },
        {
          id: 's2',
          title: 'Hauptsatz (HDI) auf die linke Seite anwenden',
          formulaLatex: "\\int_a^b f\\bigl(g(x)\\bigr) \\cdot g'(x)\\,dx = \\Bigl[F\\bigl(g(x)\\bigr)\\Bigr]_a^b = F\\bigl(g(b)\\bigr) - F\\bigl(g(a)\\bigr)",
          ruleTag: 'Hauptsatz (HDI)',
          whyDetail:
            'Weil $F(g(x))$ eine Stammfunktion von $f(g(x)) \\cdot g\'(x)$ ist, werten wir sie nach dem Hauptsatz einfach an der oberen Grenze $b$ minus der unteren Grenze $a$ aus.',
        },
        {
          id: 's3',
          title: 'Rechte Seite wieder als Integral in $u$ schreiben',
          formulaLatex: "F\\bigl(g(b)\\bigr) - F\\bigl(g(a)\\bigr) = \\Bigl[F(u)\\Bigr]_{g(a)}^{g(b)} = \\int_{g(a)}^{g(b)} f(u)\\,du",
          ruleTag: 'Hauptsatz rückwärts',
          checkpoint: {
            prompt: 'Wenn du $u = x^2$ substituierst und das ursprüngliche Integral von $x = 0$ bis $x = 2$ geht – welche Grenzen hat das neue $u$-Integral?',
            options: [
              { id: 'a', labelLatex: 'u = 0 \\text{ bis } u = 4' },
              { id: 'b', labelLatex: 'u = 0 \\text{ bis } u = 2' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! $g(0) = 0^2 = 0$ und $g(2) = 2^2 = 4$. Du musst am Ende nicht einmal rücksubstituieren!',
          },
          whyDetail:
            'Die Differenz $F(g(b)) - F(g(a))$ ist nach dem Hauptsatz gleichzeitig das Integral von $F\'(u) = f(u)$ von $u = g(a)$ bis $u = g(b)$. Beide Seiten sind also exakt gleich!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Das Einstiegsintegral löst sich in Luft auf!',
      recapProblem: 'Berechne $\\int_0^1 2x \\cdot e^{x^2}\\,dx$ per Substitution.',
      solutionStepsLatex: [
        "u = x^2 \\;\\Longrightarrow\\; \\dfrac{du}{dx} = 2x \\;\\Longrightarrow\\; du = 2x\\,dx",
        "\\text{Grenzen: } x = 0 \\Rightarrow u = 0, \\quad x = 1 \\Rightarrow u = 1",
        "\\int_0^1 2x \\cdot e^{x^2}\\,dx = \\int_0^1 e^u\\,du = \\bigl[e^u\\bigr]_0^1 = e - 1",
      ],
      finalAnswer: 'Der exakte Wert ist $e - 1 \\approx 1{,}718$.',
      takeaway: 'Suche im Integranden immer nach einem „inneren Term“ $u$, dessen Ableitung $u\'$ (bis auf einen Zahlenfaktor) daneben steht!',
      animation: {
        scene: 'substitution-area-match',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.3, max: 1.2, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Logarithmische Integration $\\dfrac{g\'(x)}{g(x)}$',
      prompt: 'Berechne $\\int \\dfrac{2x}{x^2 + 1}\\,dx$ mithilfe der Substitution $u = x^2 + 1$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\ln(x^2 + 1) + C" },
          { id: 'b', latex: "\\dfrac{1}{x^2 + 1} + C" },
          { id: 'c', latex: "2 \\cdot \\ln(x^2 + 1) + C" },
          { id: 'd', latex: "\\arctan(x) + C" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Mit $u = x^2 + 1$ ist $du = 2x\\,dx$. Das Integral wird zu $\\int \\dfrac{1}{u}\\,du$.',
      solutionExplanation:
        '$\\int \\dfrac{2x}{x^2 + 1}\\,dx = \\int \\dfrac{1}{u}\\,du = \\ln|u| + C = \\ln(x^2 + 1) + C$ (Betragsstriche entfallen, da $x^2 + 1 > 0$).',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Substitutionsregel gemeistert',
      keyFormulasLatex: [
        { label: 'Substitution', latex: "\\int_a^b f(g(x)) \\cdot g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du" },
        { label: 'Log-Spezialfall', latex: "\\int \\dfrac{g'(x)}{g(x)}\\,dx = \\ln|g(x)| + C" },
      ],
      keyTakeaways: [
        'Die Substitutionsregel ist exakt die Umkehrung der Kettenregel.',
        'Bei bestimmten Integralen immer die Grenzen mittransformieren ($g(a)$ und $g(b)$) – das spart Zeit und Fehler.',
      ],
      pitfallWarning:
        'Vergiss niemals das Differential $dx = \\dfrac{du}{g\'(x)}$ mit umzurechnen! Ein einfaches Ersetzen von $x$ ohne $dx$ führt zum falschen Faktor.',
    },
  ],
};

export const CALC1_INTEGRALS_LESSONS: Lesson[] = [
  LESSON_C1_BASIC_INTEGRALS_C,
  LESSON_C1_AREAS_BETWEEN_CURVES,
  LESSON_C1_MEAN_VALUE_INTEGRAL,
  LESSON_C1_SUBSTITUTION_RULE,
];
