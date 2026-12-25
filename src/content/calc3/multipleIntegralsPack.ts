import type { Lesson } from '@/types/lesson';

/**
 * Calculus 3 – Mehrfach- & Kurvenintegrale (5 vollständige Lektionen):
 * 1. Doppelintegrale & Satz von Fubini
 * 2. Doppelintegrale über allgemeine Gebiete & Reihenfolge vertauschen
 * 3. Polarkoordinaten-Integrale & Jacobi-Determinante (r dr dθ)
 * 4. Dreifachintegrale in Zylinder- & Kugelkoordinaten
 * 5. Kurvenintegrale & Arbeit im Vektorfeld
 */

export const LESSON_C3_DOUBLE_INTEGRALS_FUBINI: Lesson = {
  id: 'c3-03-double-integrals-fubini',
  courseId: 'calc3',
  moduleId: 'c3-m2-multiple-integrals',
  order: 1,
  title: 'Doppelintegrale & Satz von Fubini',
  subtitle: 'Volumen unter einer 3D-Fläche $z = f(x, y)$ durch zweifaches 1D-Integrieren berechnen',
  estimatedMinutes: 7,
  concepts: ['Doppelintegral $\\iint_R f(x, y)\\,dA$ als 3D-Volumen', 'Satz von Fubini (Scheiben-Schnitt-Prinzip)'],
  keywords: ['Doppelintegral', 'Satz von Fubini', 'Volumen', '3D-Fläche', 'iteriertes Integral'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · 3D-Landschaft & Volumen',
      title: 'Wie berechnet man das Volumen unter einem geschwungenen 3D-Dach $z = f(x, y)$?',
      story:
        'Ein 1D-Integral berechnet die Fläche unter einer Kurve. Doch jetzt steht über einem Rechteck $R = [a, b] \\times [c, d]$ eine ganze 3D-Landschaft $z = f(x, y)$! Drehe das 3D-Gitter und stell dir vor, du schneidest das Gebirge wie ein Brot in dünne Scheiben.',
      question:
        'Wie zerlegen wir ein 2D-Volumenproblem über $R$ in zwei ganz gewöhnliche 1D-Integrale hintereinander?',
      animation: {
        scene: 'double-integral-volume',
        controls: [
          { id: 'angle', label: '3D-Drehung', min: 0.1, max: 3.1, step: 0.05, defaultValue: 0.7 },
          { id: 'y0', label: 'Schnitt y₀', min: -0.95, max: 0.95, step: 0.05, defaultValue: 0.3 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Doppelintegral & Satz von Fubini',
      explanation:
        'Für jede feste Koordinate $y$ bildet das innere Integral $A(y) = \\int_a^b f(x, y)\\,dx$ die Querschnittsfläche einer Scheibe. Das äußere Integral summiert alle Scheiben von $y = c$ bis $y = d$ zum Gesamtvolumen!',
      formulaLatex: "\\iint_R f(x, y)\\,dA = \\int_c^d \\left(\\int_a^b f(x, y)\\,dx\\right) dy = \\int_a^b \\left(\\int_c^d f(x, y)\\,dy\\right) dx",
      prerequisites: ['$f(x, y)$ stetig auf dem Rechteck $R = [a, b] \\times [c, d]$', 'Gewöhnliche 1D-Integration'],
      animation: {
        scene: 'double-integral-volume',
        controls: [
          { id: 'angle', label: '3D-Drehung', min: 0.1, max: 3.1, step: 0.05, defaultValue: 0.9 },
          { id: 'y0', label: 'Schnitt y₀', min: -0.95, max: 0.95, step: 0.05, defaultValue: -0.3 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung des Satzes von Fubini (von Säulen zu Scheiben)',
      goalLatex: "\\lim_{n, m \\to \\infty} \\sum_{i=1}^n \\sum_{j=1}^m f(x_i, y_j)\\,\\Delta x\\,\\Delta y = \\int_c^d \\int_a^b f(x, y)\\,dx\\,dy",
      intro: 'Wir zerlegen das Rechteck in winzige Kacheln $\\Delta A = \\Delta x \\cdot \\Delta y$ und gruppieren die Doppelsumme geschickt.',
      steps: [
        {
          id: 's1',
          title: '2D-Riemann-Summe aus kleinen Säulen aufstellen',
          formulaLatex: "V \\approx \\sum_{j=1}^{m} \\sum_{i=1}^{n} f(x_i, y_j) \\cdot \\Delta x \\cdot \\Delta y",
          ruleTag: '2D-Riemann-Summe',
          whyDetail:
            'Über jeder kleinen Bodenkachel der Fläche $\\Delta x \\cdot \\Delta y$ steht eine dünne Säule der Höhe $f(x_i, y_j)$ und des Volumens $f(x_i, y_j) \\cdot \\Delta x \\cdot \\Delta y$.',
        },
        {
          id: 's2',
          title: 'Zuerst alle Säulen einer festen $y_j$-Reihe zusammenfassen',
          formulaLatex: "= \\sum_{j=1}^{m} \\underbrace{\\left(\\sum_{i=1}^{n} f(x_i, y_j) \\cdot \\Delta x\\right)}_{\\approx\\, A(y_j) = \\int_a^b f(x, y_j)\\,dx} \\cdot \\Delta y",
          ruleTag: 'Scheibenfläche A(y)',
          whyDetail:
            'Da $\\Delta y$ nicht vom Index $i$ abhängt, ziehen wir $\\Delta y$ aus der inneren Summe heraus. Die innere Summe ist exakt die 1D-Riemann-Summe für die Scheibenfläche $A(y_j)$ bei festem $y_j$!',
        },
        {
          id: 's3',
          title: 'Beide Grenzwerte ($\\Delta x \\to 0$ und $\\Delta y \\to 0$) ausführen',
          formulaLatex: "V = \\int_c^d A(y)\\,dy = \\int_c^d \\left(\\int_a^b f(x, y)\\,dx\\right) dy",
          ruleTag: 'Satz von Fubini',
          checkpoint: {
            prompt: 'Wie behandelst du die Variable $y$, während du das innere Integral $\\int_a^b (x^2 + 3y)\\,dx$ berechnest?',
            options: [
              { id: 'a', labelText: 'Genau wie eine feste Konstante (wie eine Zahl $5$)' },
              { id: 'b', labelText: 'Du integrierst $y$ gleichzeitig zu $\\dfrac{y^2}{2}$' },
            ],
            correctOptionId: 'a',
            explanation: 'Exakt! Beim inneren $dx$-Integral bleibt $y$ eingefroren: $\\int (x^2 + 3y)\\,dx = \\dfrac{x^3}{3} + 3y \\cdot x$.',
          },
          whyDetail:
            'Genau wie bei partiellen Ableitungen hält man beim Integrieren nach $x$ die andere Variable $y$ komplett fest. Da man die Doppelsumme genauso gut erst nach $j$ und dann nach $i$ summieren könnte, liefern beide Reihenfolgen exakt denselben Wert!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Konkretes Doppelintegral Schritt für Schritt gerechnet',
      recapProblem: 'Berechne $V = \\int_0^2 \\int_0^1 (x + 2y)\\,dx\\,dy$.',
      solutionStepsLatex: [
        "\\text{Innen } (dx): \\; \\int_0^1 (x + 2y)\\,dx = \\left[\\dfrac{x^2}{2} + 2yx\\right]_{x=0}^{x=1} = \\dfrac{1}{2} + 2y",
        "\\text{Außen } (dy): \\; \\int_0^2 \\left(\\dfrac{1}{2} + 2y\\right) dy = \\left[\\dfrac{y}{2} + y^2\\right]_0^2 = 1 + 4 = 5",
      ],
      finalAnswer: 'Das Volumen unter der schiefen Ebene $z = x + 2y$ über $[0, 1] \\times [0, 2]$ ist exakt $5$.',
      takeaway: 'Sonderfall Produktfunktion: Lässt sich $f(x, y) = g(x) \\cdot h(y)$ auf einem Rechteck trennen, zerfällt das Doppelintegral in ein Produkt zweier 1D-Integrale: $\\left(\\int_a^b g(x)\\,dx\\right) \\cdot \\left(\\int_c^d h(y)\\,dy\\right)$!',
      animation: {
        scene: 'double-integral-volume',
        controls: [
          { id: 'angle', label: '3D-Drehung', min: 0.1, max: 3.1, step: 0.05, defaultValue: 0.7 },
          { id: 'y0', label: 'Schnitt y₀', min: -0.95, max: 0.95, step: 0.05, defaultValue: 0.0 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Doppelintegral über ein Rechteck',
      prompt: 'Berechne $\\int_0^1 \\int_0^2 (3 \\cdot x^2 \\cdot y)\\,dy\\,dx$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '2' },
          { id: 'b', latex: '4' },
          { id: 'c', latex: '6' },
          { id: 'd', latex: '1' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Da $3x^2 y$ ein Produkt aus $x$-Term und $y$-Term ist, kannst du $\\left(\\int_0^1 3x^2\\,dx\\right) \\cdot \\left(\\int_0^2 y\\,dy\\right)$ rechnen!',
      solutionExplanation:
        '$\\int_0^1 3x^2\\,dx = [x^3]_0^1 = 1$ und $\\int_0^2 y\\,dy = \\left[\\dfrac{y^2}{2}\\right]_0^2 = 2$. Produkt: $1 \\cdot 2 = 2$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Doppelintegrale & Fubini verstanden',
      keyFormulasLatex: [
        { label: 'Satz von Fubini', latex: "\\iint_R f(x, y)\\,dA = \\int_c^d \\int_a^b f(x, y)\\,dx\\,dy" },
      ],
      keyTakeaways: [
        'Arbeite immer von innen nach außen; die äußere Variable wird im inneren Integral wie eine Zahl behandelt.',
        'Auf Rechtecken darf man die Integrationsreihenfolge $dx\\,dy \\leftrightarrow dy\\,dx$ frei vertauschen.',
      ],
      pitfallWarning:
        'Achte genau darauf, welche Grenzen zu welcher Variable gehören: Das äußerste Integralzeichen gehört zum äußersten Differential ($dy$ oder $dx$)!',
    },
  ],
};

export const LESSON_C3_GENERAL_REGIONS_SWAP: Lesson = {
  id: 'c3-04-general-regions-swap',
  courseId: 'calc3',
  moduleId: 'c3-m2-multiple-integrals',
  order: 2,
  title: 'Allgemeine Gebiete & Reihenfolge tauschen',
  subtitle: 'Doppelintegrale über Dreiecke und Linsen – und wie ein Reihenfolgentausch unlösbare Integrale rettet',
  estimatedMinutes: 7,
  concepts: ['Normalbereiche $g_1(x) \\le y \\le g_2(x)$', 'Integrationsreihenfolge vertauschen'],
  keywords: ['Normalbereich', 'Doppelintegral', 'Integrationsreihenfolge', 'Fubini', 'Dreiecksgebiet'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Der magische Reihenfolgentausch',
      title: 'Wie berechnet man $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$, wenn $e^{y^2}$ KEINE Stammfunktion hat?',
      story:
        'Schau dir das innere Integral $\\int_x^1 e^{y^2}\\,dy$ an: Es ist elementar unlösbar! Aber das Integrationsgebiet ist ein einfaches Dreieck $0 \\le x \\le y \\le 1$. Was passiert, wenn wir dieses Dreieck statt vertikal einfach HORIZONTAL abtasten?',
      question:
        'Wie beschreiben wir krummlinige Gebiete zwischen zwei Kurven als Doppelintegral – und wie vertauschen wir die Grenzen sauber?',
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Typ-I- und Typ-II-Normalbereiche',
      explanation:
        'Die äußeren Grenzen müssen IMMER feste Zahlen sein (sonst wäre das Ergebnis keine Zahl!). Die inneren Grenzen dürfen dagegen Funktionen der äußeren Variable sein: „von der unteren Kurve bis zur oberen Kurve“.',
      formulaLatex: "\\iint_D f(x, y)\\,dA = \\int_a^b \\left(\\int_{g_1(x)}^{g_2(x)} f(x, y)\\,dy\\right) dx",
      prerequisites: ['Satz von Fubini', 'Skizze des 2D-Gebiets $D$ (Goldene Regel!)'],
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Das „unlösbare“ Integral $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$ knacken',
      goalLatex: "\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx = \\dfrac{e - 1}{2}",
      intro: 'Wir übersetzen die Ungleichungen des Dreiecks Schritt für Schritt von Typ I ($dy\\,dx$) in Typ II ($dx\\,dy$).',
      steps: [
        {
          id: 's1',
          title: 'Gebiet $D$ aus den alten Grenzen ablesen',
          formulaLatex: "0 \\le x \\le 1 \\quad \\text{und} \\quad x \\le y \\le 1 \\;\\Longleftrightarrow\\; 0 \\le x \\le y \\le 1",
          ruleTag: 'Ungleichungen',
          whyDetail:
            'Das alte Integral läuft außen über $x \\in [0, 1]$ und innen von der Diagonalen $y = x$ nach oben bis $y = 1$. Das ist genau das obere Dreieck im Einheitsquadrat $[0, 1]^2$, beschrieben durch $0 \\le x \\le y \\le 1$!',
        },
        {
          id: 's2',
          title: 'Dasselbe Dreieck jetzt horizontal ($dx$ innen, $dy$ außen) lesen',
          formulaLatex: "0 \\le y \\le 1 \\quad \\text{und} \\quad 0 \\le x \\le y \\;\\Longrightarrow\\; \\int_0^1 \\left(\\int_0^y e^{y^2}\\,dx\\right) dy",
          ruleTag: 'Grenzen tauschen',
          checkpoint: {
            prompt: 'Warum ist das neue innere Integral $\\int_0^y e^{y^2}\\,dx$ plötzlich kinderleicht?',
            options: [
              { id: 'a', labelText: 'Weil $e^{y^2}$ gar kein $x$ enthält und beim Integrieren nach $x$ einfach eine Konstante ist!' },
              { id: 'b', labelText: 'Weil $e^{y^2}$ beim Tausch zu $e^y$ wird' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! Die Integration einer Konstanten über $[0, y]$ multipliziert sie einfach mit $y$ – und plötzlich steht $y \\cdot e^{y^2}$ da!',
          },
          whyDetail:
            'Für jedes feste $y \\in [0, 1]$ läuft $x$ von der linken Kante $x = 0$ bis zur Diagonalen $x = y$. Achtung: Niemals einfach die alten Grenzen blind vertauschen – immer über die Ungleichung $0 \\le x \\le y \\le 1$ gehen!',
        },
        {
          id: 's3',
          title: 'Inneres Integral ausführen und per Substitution lösen',
          formulaLatex: "\\int_0^1 \\bigl[x \\cdot e^{y^2}\\bigr]_{x=0}^{x=y}\\,dy = \\int_0^1 y \\cdot e^{y^2}\\,dy = \\left[\\dfrac{1}{2}e^{y^2}\\right]_0^1 = \\dfrac{e - 1}{2}",
          ruleTag: 'Substitution u = y²',
          whyDetail:
            'Durch das innere Integral wurde der fehlende Faktor $y$ geschenkt! Mit $u = y^2, \\; du = 2y\\,dy$ integriert sich $y \\cdot e^{y^2}$ sofort zu $\\dfrac{1}{2} e^{y^2}$.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Aus unlösbar wird ein 2-Zeiler!',
      recapProblem: 'Wie groß ist $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$?',
      solutionStepsLatex: [
        "\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx = \\int_0^1 \\int_0^y e^{y^2}\\,dx\\,dy",
        "= \\int_0^1 y \\cdot e^{y^2}\\,dy = \\dfrac{e - 1}{2} \\approx 0{,}859",
      ],
      finalAnswer: 'Der exakte Wert ist $\\dfrac{e - 1}{2}$ – ein Paradebeispiel für die Macht des Satzes von Fubini!',
      takeaway: 'Wenn ein inneres Doppelintegral nicht lösbar erscheint, skizziere das 2D-Gebiet und prüfe sofort den Reihenfolgentausch!',
      animation: {
        scene: 'area-between-curves',
        controls: [{ id: 'b', label: 'Obergrenze b', min: 0.2, max: 1.5, step: 0.05, defaultValue: 1.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'edge-case',
      title: 'Grenzen beim Reihenfolgentausch prüfen',
      prompt: 'Welcher Ausdruck entspricht $\\int_0^2 \\int_0^x f(x, y)\\,dy\\,dx$ nach dem Vertauschen der Reihenfolge?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\int_0^2 \\int_y^2 f(x, y)\\,dx\\,dy" },
          { id: 'b', latex: "\\int_0^x \\int_0^2 f(x, y)\\,dx\\,dy" },
          { id: 'c', latex: "\\int_0^2 \\int_0^y f(x, y)\\,dx\\,dy" },
          { id: 'd', latex: "\\int_0^2 \\int_0^2 f(x, y)\\,dx\\,dy" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Schreibe die Ungleichungskette auf: $0 \\le y \\le x \\le 2$. Für festes $y \\in [0, 2]$ läuft $x$ also von $y$ bis $2$!',
      solutionExplanation:
        'Aus $0 \\le y \\le x \\le 2$ folgt: außen $0 \\le y \\le 2$, innen $y \\le x \\le 2$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Allgemeine Gebiete gemeistert',
      keyFormulasLatex: [
        { label: 'Normalbereich', latex: "\\int_a^b \\int_{g_1(x)}^{g_2(x)} f(x, y)\\,dy\\,dx" },
      ],
      keyTakeaways: [
        'Die äußeren Grenzen sind stets konstante Zahlen; nur die inneren Grenzen dürfen von der äußeren Variable abhängen.',
        'Ein Reihenfolgentausch verändert bei nicht-rechteckigen Gebieten fast immer die Grenzen – immer über Ungleichungen oder Skizze arbeiten!',
      ],
      pitfallWarning:
        'Steht am Ende deiner Rechnung noch eine Variable (z. B. $x$ oder $y$) im Ergebnis eines bestimmten Doppelintegrals, sind deine Grenzen garantiert falsch!',
    },
  ],
};

export const LESSON_C3_POLAR_JACOBIAN: Lesson = {
  id: 'c3-05-polar-jacobian',
  courseId: 'calc3',
  moduleId: 'c3-m2-multiple-integrals',
  order: 3,
  title: 'Polarkoordinaten & Jacobi-Determinante',
  subtitle: 'Warum beim Übergang zu Polarkoordinaten unbedingt $dA = r\\,dr\\,d\\theta$ stehen muss',
  estimatedMinutes: 7,
  concepts: ['Flächenelement $dA = r\\,dr\\,d\\theta$', 'Jacobi-Determinante $\\det J = r$'],
  keywords: ['Polarkoordinaten', 'Jacobi-Determinante', 'Flächenelement', 'Doppelintegral', 'Kreisscheibe'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Runde Gebiete',
      title: 'Warum darf man $dx\\,dy$ NICHT einfach durch $dr\\,d\\theta$ ersetzen?',
      story:
        'Auf einer Kreisscheibe $x^2 + y^2 \\le R^2$ sind kartesische Grenzen $\\pm\\sqrt{R^2 - x^2}$ ein Albtraum – in Polarkoordinaten ist der Kreis dagegen ein einfaches Rechteck $0 \\le r \\le R, \\; 0 \\le \\theta \\le 2\\pi$! Zieh das orange Flächenstück in der Grafik nach außen: Bei gleichem $dr$ und $d\\theta$ wird es außen viel breiter!',
      question:
        'Um welchen exakten Faktor wächst eine Polarkachel mit dem Radius $r$ – und wie beweist die Jacobi-Matrix das allgemein?',
      animation: {
        scene: 'polar-jacobian-patch',
        controls: [{ id: 'r', label: 'Radius r', min: 0.4, max: 2.2, step: 0.05, defaultValue: 1.2 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Transformationssatz in Polarkoordinaten',
      explanation:
        'Die radiale Seite der kleinen Kachel hat die Länge $dr$, die gebogene Seite hat aber im Bogenmaß die Bogenlänge $r \\cdot d\\theta$. Deshalb lautet das Flächenelement $dA = r\\,dr\\,d\\theta$!',
      formulaLatex: "\\iint_D f(x, y)\\,dx\\,dy = \\iint_{D^*} f\\bigl(r\\cos\\theta,\\; r\\sin\\theta\\bigr) \\cdot r\\,dr\\,d\\theta",
      prerequisites: ['$x = r\\cos\\theta,\\; y = r\\sin\\theta$', 'Bogenlänge am Kreis $b = r \\cdot \\Delta\\theta$'],
      animation: {
        scene: 'polar-jacobian-patch',
        controls: [{ id: 'r', label: 'Radius r', min: 0.4, max: 2.2, step: 0.05, defaultValue: 1.6 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung über die Jacobi-Determinante',
      goalLatex: "\\left|\\det \\dfrac{\\partial(x, y)}{\\partial(r, \\theta)}\\right| = r",
      intro: 'Wir prüfen das geometrische Ergebnis $dA = r\\,dr\\,d\\theta$ exakt mithilfe der $2\\times 2$-Jacobi-Matrix nach.',
      steps: [
        {
          id: 's1',
          title: 'Alle vier partiellen Ableitungen von $(x, y) = (r\\cos\\theta,\\; r\\sin\\theta)$ berechnen',
          formulaLatex: "\\dfrac{\\partial x}{\\partial r} = \\cos\\theta, \\quad \\dfrac{\\partial x}{\\partial \\theta} = -r\\sin\\theta, \\quad \\dfrac{\\partial y}{\\partial r} = \\sin\\theta, \\quad \\dfrac{\\partial y}{\\partial \\theta} = r\\cos\\theta",
          ruleTag: 'Partielle Ableitungen',
          whyDetail:
            'Die Spalten der Jacobi-Matrix geben an, wie stark die Koordinatenlinien gestreckt werden, wenn wir $r$ bzw. $\\theta$ um ein winziges Stück verändern.',
        },
        {
          id: 's2',
          title: 'Jacobi-Determinante $\\det J(r, \\theta)$ ausmultiplizieren',
          formulaLatex: "\\det \\begin{pmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{pmatrix} = (\\cos\\theta)(r\\cos\\theta) - (-r\\sin\\theta)(\\sin\\theta)",
          ruleTag: '2×2-Determinante',
          whyDetail:
            'Die Determinante einer $2\\times 2$-Matrix $\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}$ ist $a\\cdot d - b\\cdot c$ und misst exakt den Flächenverzerrungsfaktor des aufgespannten Parallelogramms!',
        },
        {
          id: 's3',
          title: '$r$ ausklammern und Pythagoras nutzen',
          formulaLatex: "= r\\cos^2(\\theta) + r\\sin^2(\\theta) = r \\cdot \\underbrace{\\bigl(\\cos^2(\\theta) + \\sin^2(\\theta)\\bigr)}_{=\\, 1} = r",
          ruleTag: 'Pythagoras',
          checkpoint: {
            prompt: 'Welchen Wert liefert $\\int_0^{2\\pi} \\int_0^R 1 \\cdot r\\,dr\\,d\\theta$ (Fläche der Kreisscheibe)?',
            options: [
              { id: 'a', labelLatex: "\\pi \\cdot R^2" },
              { id: 'b', labelLatex: "2\\pi \\cdot R" },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! $\\int_0^R r\\,dr = \\dfrac{R^2}{2}$, mal $\\int_0^{2\\pi} d\\theta = 2\\pi$ ergibt exakt $\\pi R^2$!',
          },
          whyDetail:
            'Da $r \\ge 0$ ist, gilt $|\\det J| = r$. Damit ist $dA = r\\,dr\\,d\\theta$ sowohl geometrisch als auch algebraisch wasserdicht bewiesen!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Volumen unter dem Paraboloid $z = 4 - x^2 - y^2$ in Sekunden!',
      recapProblem: 'Berechne das Volumen über der Kreisscheibe $x^2 + y^2 \\le 4$ unter $z = 4 - (x^2 + y^2)$.',
      solutionStepsLatex: [
        "x^2 + y^2 = r^2 \\;\\Longrightarrow\\; V = \\int_0^{2\\pi} \\int_0^2 (4 - r^2) \\cdot r\\,dr\\,d\\theta",
        "= 2\\pi \\cdot \\left[2r^2 - \\dfrac{r^4}{4}\\right]_0^2 = 2\\pi \\cdot (8 - 4) = 8\\pi",
      ],
      finalAnswer: 'Was kartesisch mit Wurzeln extrem mühsam wäre, wird in Polarkoordinaten zu einem Polynom in $r$!',
      takeaway: 'Sobald im Integranden oder Gebiet $x^2 + y^2$ auftaucht, denke sofort an Polarkoordinaten + Faktor $r$!',
      animation: {
        scene: 'polar-jacobian-patch',
        controls: [{ id: 'r', label: 'Radius r', min: 0.4, max: 2.2, step: 0.05, defaultValue: 1.4 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Polarkoordinaten-Integral berechnen',
      prompt: 'Berechne $\\iint_{x^2+y^2 \\le 1} e^{-(x^2+y^2)}\\,dx\\,dy$ in Polarkoordinaten:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "\\pi \\cdot \\left(1 - \\dfrac{1}{e}\\right)" },
          { id: 'b', latex: "2\\pi \\cdot \\left(1 - \\dfrac{1}{e}\\right)" },
          { id: 'c', latex: "\\pi \\cdot e" },
          { id: 'd', latex: "\\dfrac{\\pi}{2}" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Schreibe $\\int_0^{2\\pi} \\int_0^1 e^{-r^2} \\cdot r\\,dr\\,d\\theta$ und substituiere $u = r^2$ ($du = 2r\\,dr$)!',
      solutionExplanation:
        'Der Jacobi-Faktor $r$ rettet das Integral! $\\int_0^1 r e^{-r^2}\\,dr = \\left[-\\dfrac{1}{2}e^{-r^2}\\right]_0^1 = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{e}\\right)$, mal $2\\pi$ ergibt $\\pi\\left(1 - \\dfrac{1}{e}\\right)$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Polarkoordinaten & Jacobi sitzen',
      keyFormulasLatex: [
        { label: 'Polarkoordinaten', latex: "dx\\,dy = r\\,dr\\,d\\theta" },
        { label: 'Allgemeine Transformation', latex: "dx\\,dy = \\bigl|\\det J(u, v)\\bigr|\\,du\\,dv" },
      ],
      keyTakeaways: [
        'Geometrisch entsteht der Faktor $r$, weil Kreisbögen bei größerem Radius proportional zu $r$ länger werden.',
        'Der Faktor $r$ macht Integrale wie $\\iint e^{-(x^2+y^2)}\\,dA$ überhaupt erst elementar lösbar (Schlüssel zum Gauß-Integral!).',
      ],
      pitfallWarning:
        'Der mit Abstand häufigste Fehler in Calc 3 ist es, beim Umstellen auf Polarkoordinaten den Jacobi-Faktor $r$ zu vergessen!',
    },
  ],
};

export const LESSON_C3_TRIPLE_INTEGRALS: Lesson = {
  id: 'c3-06-triple-integrals',
  courseId: 'calc3',
  moduleId: 'c3-m2-multiple-integrals',
  order: 4,
  title: 'Dreifachintegrale (Zylinder & Kugel)',
  subtitle: 'Masse und Volumen im 3D-Raum mit $dV = r\\,dr\\,d\\theta\\,dz$ und $dV = \\rho^2 \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta$',
  estimatedMinutes: 7,
  concepts: ['Zylinderkoordinaten $dV = r\\,dr\\,d\\theta\\,dz$', 'Kugelkoordinaten $dV = \\rho^2\\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta$'],
  keywords: ['Dreifachintegral', 'Zylinderkoordinaten', 'Kugelkoordinaten', 'Kugelvolumen', 'Volumenelement'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Astrophysik & Planetenmasse',
      title: 'Wie berechnet man die Masse eines Planeten, dessen Dichte zum Kern hin zunimmt?',
      story:
        'Ein Planet ist eine 3D-Kugel, deren Dichte $\\delta(\\rho)$ vom Abstand $\\rho$ zum Mittelpunkt abhängt. Um die Gesamtmasse $M = \\iiint_B \\delta\\,dV$ zu berechnen, brauchen wir Dreifachintegrale – am besten in den passenden 3D-Koordinaten!',
      question:
        'Wie sehen die Volumenelemente $dV$ in Zylinder- und Kugelkoordinaten aus – und woher kommt der Faktor $\\rho^2 \\sin(\\varphi)$?',
      animation: {
        scene: 'solid-of-revolution',
        controls: [{ id: 'x0', label: 'Schnitt x₀', min: 0.3, max: 3.8, step: 0.1, defaultValue: 2.0 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Zylinder- und Kugelkoordinaten im Überblick',
      explanation:
        'Zylinderkoordinaten sind einfach Polarkoordinaten plus Höhe $z$. Bei Kugelkoordinaten ($\\rho$ = Radius, $\\varphi$ = Polarwinkel von der $z$-Achse, $\\theta$ = Azimutwinkel) trägt das 3D-Volumenkästchen den Faktor $\\rho^2 \\sin(\\varphi)$.',
      formulaLatex: "dV_{\\text{Zyl}} = r\\,dr\\,d\\theta\\,dz \\qquad \\text{und} \\qquad dV_{\\text{Kugel}} = \\rho^2 \\cdot \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta",
      prerequisites: ['Polarkoordinaten $dA = r\\,dr\\,d\\theta$', 'Winkelbereiche: $0 \\le \\varphi \\le \\pi$, $0 \\le \\theta \\le 2\\pi$'],
      animation: {
        scene: 'polar-jacobian-patch',
        controls: [{ id: 'r', label: 'Radius r / ρ', min: 0.4, max: 2.2, step: 0.05, defaultValue: 1.5 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Woher kommt $dV = \\rho^2 \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta$?',
      goalLatex: "V_{\\text{Kugel}} = \\int_0^{2\\pi} \\int_0^{\\pi} \\int_0^R \\rho^2 \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta = \\dfrac{4}{3}\\pi R^3",
      intro: 'Wir messen einfach die drei aufeinander senkrechten Kantenlängen eines winzigen Kugel-Kästchens!',
      steps: [
        {
          id: 's1',
          title: 'Die 3 Kantenlängen des infinitesimalen Kugel-Quaders ablesen',
          formulaLatex: "\\text{Kante 1 (radial): } d\\rho, \\qquad \\text{Kante 2 (Meridian): } \\rho\\,d\\varphi, \\qquad \\text{Kante 3 (Breitenkreis): } (\\rho\\sin\\varphi)\\,d\\theta",
          ruleTag: '3D-Geometrie',
          whyDetail:
            'Kante 1 geht radial nach außen ($d\\rho$). Kante 2 geht entlang eines Längengrades mit Radius $\\rho$ ($\\rho\\,d\\varphi$). Kante 3 geht entlang eines Breitenkreises – dessen Abstand zur $z$-Achse ist $r = \\rho\\sin(\\varphi)$, also Bogenlänge $(\\rho\\sin\\varphi)\\,d\\theta$!',
        },
        {
          id: 's2',
          title: 'Alle drei Kanten multiplizieren',
          formulaLatex: "dV = (d\\rho) \\cdot (\\rho\\,d\\varphi) \\cdot (\\rho\\sin(\\varphi)\\,d\\theta) = \\rho^2 \\cdot \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta",
          ruleTag: 'Volumenprodukt',
          whyDetail:
            'Da die drei Kanten senkrecht aufeinander stehen, ist das Volumen des kleinen Kästchens exakt das Produkt der drei Kantenlängen – exakt dasselbe liefert auch die $3\\times 3$-Jacobi-Determinante!',
        },
        {
          id: 's3',
          title: 'Kugelvolumen $V = \\dfrac{4}{3}\\pi R^3$ in einer Zeile beweisen!',
          formulaLatex: "V = \\underbrace{\\left(\\int_0^{2\\pi} d\\theta\\right)}_{=\\, 2\\pi} \\cdot \\underbrace{\\left(\\int_0^{\\pi} \\sin(\\varphi)\\,d\\varphi\\right)}_{=\\, 2} \\cdot \\underbrace{\\left(\\int_0^R \\rho^2\\,d\\rho\\right)}_{=\\, \\frac{R^3}{3}} = \\dfrac{4}{3}\\pi R^3",
          ruleTag: 'Produktzerlegung',
          checkpoint: {
            prompt: 'Welchen Wert hat das mittlere Integral $\\int_0^{\\pi} \\sin(\\varphi)\\,d\\varphi$?',
            options: [
              { id: 'a', labelLatex: '2' },
              { id: 'b', labelLatex: '0' },
            ],
            correctOptionId: 'a',
            explanation: 'Genau! $[-\\cos(\\varphi)]_0^{\\pi} = -(-1) - (-1) = 1 + 1 = 2$. Und $2\\pi \\cdot 2 \\cdot \\dfrac{R^3}{3} = \\dfrac{4}{3}\\pi R^3$!',
          },
          whyDetail:
            'Alle Grenzen sind Konstanten und der Integrand ist ein Produkt aus drei Funktionen von $\\theta$, $\\varphi$ und $\\rho$. Das Dreifachintegral zerfällt in drei elementare 1D-Integrale!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Kugelvolumen & Planetenmasse mühelos gelöst!',
      recapProblem: 'Welche Masse hat eine Kugel mit Radius $R$ und Dichte $\\delta(\\rho) = \\rho$?',
      solutionStepsLatex: [
        "M = \\int_0^{2\\pi} \\int_0^{\\pi} \\int_0^R \\rho \\cdot \\rho^2 \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta",
        "= (2\\pi) \\cdot (2) \\cdot \\left[\\dfrac{\\rho^4}{4}\\right]_0^R = 4\\pi \\cdot \\dfrac{R^4}{4} = \\pi \\cdot R^4",
      ],
      finalAnswer: 'Durch den Wechsel in Kugelkoordinaten schrumpft eine komplizierte 3D-Wurzelrechnung auf drei 1D-Integrale!',
      takeaway: 'Symmetrie entscheidet über das Koordinatensystem: Quader → kartesisch, Rohr/Kegel → Zylinder, Kugel → Kugelkoordinaten.',
      animation: {
        scene: 'polar-jacobian-patch',
        controls: [{ id: 'r', label: 'Radius ρ', min: 0.4, max: 2.2, step: 0.05, defaultValue: 1.8 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'edge-case',
      title: 'Winkelgrenzen der Vollkugel',
      prompt: 'Welche Grenzen durchlaufen Polarwinkel $\\varphi$ (Nordpol → Südpol) und Azimutwinkel $\\theta$ (einmal rundherum) bei einer vollständigen Kugel?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: "0 \\le \\varphi \\le \\pi \\quad \\text{und} \\quad 0 \\le \\theta \\le 2\\pi" },
          { id: 'b', latex: "0 \\le \\varphi \\le 2\\pi \\quad \\text{und} \\quad 0 \\le \\theta \\le 2\\pi" },
          { id: 'c', latex: "0 \\le \\varphi \\le \\pi \\quad \\text{und} \\quad 0 \\le \\theta \\le \\pi" },
          { id: 'd', latex: "0 \\le \\varphi \\le \\dfrac{\\pi}{2} \\quad \\text{und} \\quad 0 \\le \\theta \\le 2\\pi" },
        ],
        correctOptionId: 'a',
      },
      hint: 'Von Nordpol ($0$) bis Südpol ($\\pi$) ist ein halber Kreis, einmal um den Äquator ist ein ganzer Kreis ($2\\pi$).',
      solutionExplanation:
        'Würde $\\varphi$ bis $2\\pi$ laufen, würde man die gesamte Kugel doppelt überdecken (und $\\sin\\varphi$ wäre negativ)!',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Dreifachintegrale im Griff',
      keyFormulasLatex: [
        { label: 'Zylinder', latex: "dV = r\\,dr\\,d\\theta\\,dz" },
        { label: 'Kugel', latex: "dV = \\rho^2 \\sin(\\varphi)\\,d\\rho\\,d\\varphi\\,d\\theta" },
      ],
      keyTakeaways: [
        'Integriert man die Funktion $f = 1$ über einen 3D-Körper, erhält man sein Volumen; integriert man die Dichte $\\delta$, erhält man seine Masse.',
        'Bei Kugelkoordinaten ist der Faktor $\\rho^2 \\sin(\\varphi)$ an den Polen ($\varphi = 0, \\pi$) gleich $0$, weil die Breitenkreise dort zu Punkten schrumpfen.',
      ],
      pitfallWarning:
        'Verwechsle niemals den 2D-Zylinderradius $r = \\sqrt{x^2+y^2}$ mit dem 3D-Kugelradius $\\rho = \\sqrt{x^2+y^2+z^2}$!',
    },
  ],
};

export const LESSON_C3_LINE_INTEGRALS: Lesson = {
  id: 'c3-07-line-integrals',
  courseId: 'calc3',
  moduleId: 'c3-m3-vector-calculus',
  order: 1,
  title: 'Kurvenintegrale & Arbeit im Vektorfeld',
  subtitle: 'Wie man die physikalische Arbeit $W = \\int_C \\vec{F} \\cdot d\\vec{r}$ entlang einer gekrümmten Bahn berechnet',
  estimatedMinutes: 7,
  concepts: ['Kurvenintegral 2. Art $\\int_C \\vec{F} \\cdot d\\vec{r}$', 'Wegunabhängigkeit in Gradientenfeldern'],
  keywords: ['Kurvenintegral', 'Vektorfeld', 'Arbeit', 'Gradientenfeld', 'Hauptsatz'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Physik & Kraftfelder',
      title: 'Wie viel Arbeit verrichtet ein Wind- oder Gravitationsfeld entlang einer gekrümmten Bahn?',
      story:
        'In der Schule gilt „Arbeit = Kraft mal Weg“ ($W = \\vec{F} \\cdot \\vec{s}$) nur für gerade Wege und konstante Kräfte. Doch in einem echten 2D/3D-Vektorfeld ändert sich sowohl die Richtung deiner Bahn $\\vec{r}(t)$ als auch der Kraftpfeil $\\vec{F}$ an jedem einzelnen Punkt!',
      question:
        'Wie summieren wir unendlich viele kleine Skalarprodukte $\\vec{F} \\cdot d\\vec{r}$ entlang einer Kurve $C$ – und wann hängt die Arbeit gar nicht vom Weg ab?',
      animation: {
        scene: 'gradient-field-3d',
        controls: [
          { id: 'x', label: 'Position x', min: -1.6, max: 1.6, step: 0.1, defaultValue: 0.8 },
          { id: 'y', label: 'Position y', min: -1.6, max: 1.6, step: 0.1, defaultValue: 0.6 },
        ],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Kurvenintegral & Hauptsatz für Kurvenintegrale',
      explanation:
        'Parametrisiere die Kurve als $\\vec{r}(t)$ für $t \\in [a, b]$. Dann ist der kleine Wegvektor $d\\vec{r} = \\vec{r}\'(t)\\,dt$, und das Kurvenintegral verwandelt sich in ein gewöhnliches 1D-Integral über das Skalarprodukt!',
      formulaLatex: "\\int_C \\vec{F} \\cdot d\\vec{r} = \\int_a^b \\vec{F}\\bigl(\\vec{r}(t)\\bigr) \\cdot \\vec{r}'(t)\\,dt",
      prerequisites: ['Skalarprodukt $\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2$', 'Kettenregel in mehreren Variablen'],
      animation: {
        scene: 'gradient-field-3d',
        controls: [
          { id: 'x', label: 'Position x', min: -1.6, max: 1.6, step: 0.1, defaultValue: -0.6 },
          { id: 'y', label: 'Position y', min: -1.6, max: 1.6, step: 0.1, defaultValue: 0.9 },
        ],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Hauptsatz für Kurvenintegrale (Wegunabhängigkeit)',
      goalLatex: "\\int_C \\nabla \\varphi \\cdot d\\vec{r} = \\varphi\\bigl(\\vec{r}(b)\\bigr) - \\varphi\\bigl(\\vec{r}(a)\\bigr)",
      intro: 'Ist das Kraftfeld ein Gradientenfeld $\\vec{F} = \\nabla \\varphi$ (konservatives Feld, z. B. Gravitation), beweisen wir jetzt, dass NUR Start- und Endpunkt zählen!',
      steps: [
        {
          id: 's1',
          title: 'Definition des Kurvenintegrals für $\\vec{F} = \\nabla \\varphi$ einsetzen',
          formulaLatex: "\\int_C \\nabla \\varphi \\cdot d\\vec{r} = \\int_a^b \\left(\\dfrac{\\partial \\varphi}{\\partial x}\\cdot x'(t) + \\dfrac{\\partial \\varphi}{\\partial y}\\cdot y'(t)\\right) dt",
          ruleTag: 'Skalarprodukt',
          whyDetail:
            'Wir schreiben $\\nabla \\varphi = \\left(\\dfrac{\\partial\\varphi}{\\partial x},\\; \\dfrac{\\partial\\varphi}{\\partial y}\\right)$ und $\\vec{r}\'(t) = (x\'(t),\\; y\'(t))$ aus und bilden ihr Skalarprodukt.',
        },
        {
          id: 's2',
          title: 'Mehrdimensionale Kettenregel rückwärts erkennen!',
          formulaLatex: "\\dfrac{\\partial \\varphi}{\\partial x}\\cdot x'(t) + \\dfrac{\\partial \\varphi}{\\partial y}\\cdot y'(t) = \\dfrac{d}{dt}\\Bigl(\\varphi\\bigl(\\vec{r}(t)\\bigr)\\Bigr)",
          ruleTag: 'Kettenregel',
          whyDetail:
            'Der gesamte Ausdruck in der Klammer ist exakt die zeitliche Ableitung der verketteten Funktion $g(t) = \\varphi(x(t), y(t))$!',
        },
        {
          id: 's3',
          title: 'Gewöhnlichen 1D-Hauptsatz (HDI) anwenden',
          formulaLatex: "\\int_a^b \\dfrac{d}{dt}\\Bigl(\\varphi\\bigl(\\vec{r}(t)\\bigr)\\Bigr) dt = \\varphi\\bigl(\\vec{r}(b)\\bigr) - \\varphi\\bigl(\\vec{r}(a)\\bigr)",
          ruleTag: 'Hauptsatz (HDI)',
          checkpoint: {
            prompt: 'Welchen Wert hat $\\oint_C \\nabla \\varphi \\cdot d\\vec{r}$ entlang einer GESCHLOSSENEN Schleife ($\\vec{r}(b) = \\vec{r}(a)$)?',
            options: [
              { id: 'a', labelLatex: '0' },
              { id: 'b', labelLatex: '2\\pi' },
            ],
            correctOptionId: 'a',
            explanation: 'Exakt! $\\varphi(\\vec{r}(a)) - \\varphi(\\vec{r}(a)) = 0$ – genau das ist der Energieerhaltungssatz in der Physik!',
          },
          whyDetail:
            'Das Ergebnis hängt nur noch vom Potenzial $\\varphi$ am Endpunkt $\\vec{r}(b)$ minus Startpunkt $\\vec{r}(a)$ ab – egal wie wild der Umweg dazwischen war!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Energieerhaltung mathematisch bewiesen!',
      recapProblem: 'Berechne die Arbeit von $\\vec{F}(x, y) = (2x,\\; 2y)$ von $(0, 0)$ nach $(1, 2)$ auf beliebigem Weg.',
      solutionStepsLatex: [
        "\\text{Potenzial finden: } \\varphi(x, y) = x^2 + y^2 \\;\\Longrightarrow\\; \\nabla \\varphi = (2x,\\; 2y) = \\vec{F}",
        "W = \\varphi(1, 2) - \\varphi(0, 0) = (1^2 + 2^2) - 0 = 5",
      ],
      finalAnswer: 'Die Arbeit beträgt auf JEDEM Weg von $(0, 0)$ nach $(1, 2)$ exakt $5$ – ohne dass wir die Kurve überhaupt parametrisieren mussten!',
      takeaway: 'Nicht jedes Feld ist ein Gradientenfeld (z. B. ein Wirbelfeld $(-y, x)$): Dort hängt die Arbeit sehr wohl vom Weg ab!',
      animation: {
        scene: 'gradient-field-3d',
        controls: [
          { id: 'x', label: 'Position x', min: -1.6, max: 1.6, step: 0.1, defaultValue: 1.0 },
          { id: 'y', label: 'Position y', min: -1.6, max: 1.6, step: 0.1, defaultValue: 1.2 },
        ],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Kurvenintegral direkt auswerten',
      prompt: 'Berechne $\\int_C \\vec{F} \\cdot d\\vec{r}$ für $\\vec{F}(x, y) = (y,\\; x)$ (Potenzial $\\varphi(x, y) = x \\cdot y$) von $(1, 1)$ nach $(2, 3)$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '5' },
          { id: 'b', latex: '6' },
          { id: 'c', latex: '4' },
          { id: 'd', latex: '0' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Da $\\nabla(x \\cdot y) = (y,\\; x) = \\vec{F}$ gilt, nutze einfach $\\varphi(2, 3) - \\varphi(1, 1)$!',
      solutionExplanation:
        '$W = \\varphi(2, 3) - \\varphi(1, 1) = (2 \\cdot 3) - (1 \\cdot 1) = 6 - 1 = 5$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Kurvenintegrale gemeistert',
      keyFormulasLatex: [
        { label: 'Kurvenintegral', latex: "\\int_C \\vec{F} \\cdot d\\vec{r} = \\int_a^b \\vec{F}(\\vec{r}(t)) \\cdot \\vec{r}'(t)\\,dt" },
        { label: 'Gradientenfeld', latex: "\\int_C \\nabla \\varphi \\cdot d\\vec{r} = \\varphi(B) - \\varphi(A)" },
      ],
      keyTakeaways: [
        'Ein Kurvenintegral misst, wie stark ein Vektorfeld entlang einer Kurve in Bewegungsrichtung schiebt.',
        'Der Hauptsatz für Kurvenintegrale verallgemeinert den 1D-Hauptsatz (HDI) direkt auf mehrdimensionale Räume!',
      ],
      pitfallWarning:
        'Drehst du die Durchlaufrichtung einer Kurve $C$ um, ändert das Kurvenintegral $\\int_{-C} \\vec{F} \\cdot d\\vec{r} = -\\int_C \\vec{F} \\cdot d\\vec{r}$ sein Vorzeichen!',
    },
  ],
};

export const CALC3_MULTIPLE_INTEGRALS_LESSONS: Lesson[] = [
  LESSON_C3_DOUBLE_INTEGRALS_FUBINI,
  LESSON_C3_GENERAL_REGIONS_SWAP,
  LESSON_C3_POLAR_JACOBIAN,
  LESSON_C3_TRIPLE_INTEGRALS,
  LESSON_C3_LINE_INTEGRALS,
];
