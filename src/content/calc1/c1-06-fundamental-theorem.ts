import type { Lesson } from '@/types/lesson';

export const LESSON_C1_FTC: Lesson = {
  id: 'c1-06-fundamental-theorem',
  courseId: 'calc1',
  moduleId: 'c1-m4-integrals',
  order: 2,
  title: 'Hauptsatz der Analysis (HDI)',
  subtitle: 'Warum Integrieren exakt die Umkehrung des Ableitens ist',
  estimatedMinutes: 6,
  concepts: ['Flächeninhaltsfunktion $A(x)$', 'Hauptsatz: $A\'(x) = f(x)$ und $\\int_a^b f(x)\\,dx = F(b)-F(a)$'],
  keywords: ['Hauptsatz', 'HDI', 'Stammfunktion', 'Flächenfunktion', 'Integral', 'Ableitung'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Das Wunder der Analysis',
      title: 'Was haben Tangenten mit Flächen zu tun?',
      story:
        'Bis jetzt waren Ableitungen (Tangentensteigungen) und Integrale (Summen unendlich vieler Rechtecke) zwei völlig getrennte Welten.',
      question:
        'Wie schnell wächst die Fläche $A(x) = \\int_0^x f(t)\\,dt$, wenn wir die rechte Grenze $x$ um ein winziges Stück $h$ nach rechts schieben?',
      animation: {
        scene: 'ftc-area-derivative',
        controls: [{ id: 'x', label: 'Grenze x', min: 0.2, max: 2.2, step: 0.05, defaultValue: 1.4 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Hauptsatz (Teil 1 & Teil 2)',
      explanation:
        'Die Änderungsrate der Flächenfunktion $A(x)$ an der Stelle $x$ ist exakt die aktuelle Funktionshöhe $f(x)$. Daraus folgt sofort die bequeme Berechnungsformel über eine Stammfunktion $F$.',
      formulaLatex: "A'(x) = \\dfrac{d}{dx}\\int_a^x f(t)\\,dt = f(x) \\quad \\Longrightarrow \\quad \\int_a^b f(x)\\,dx = F(b) - F(a)",
      prerequisites: ['$f$ ist auf $[a, b]$ stetig'],
      animation: {
        scene: 'ftc-area-derivative',
        controls: [{ id: 'x', label: 'Grenze x', min: 0.2, max: 2.2, step: 0.05, defaultValue: 1.4 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung von $A\'(x) = f(x)$',
      goalLatex: "\\lim_{h \\to 0} \\dfrac{A(x+h) - A(x)}{h} = f(x)",
      intro: 'Wir schließen den dünnen Flächenstreifen $\\Delta A$ zwischen zwei Rechtecken ein und wenden den Sandwich-Satz an.',
      steps: [
        {
          id: 's1',
          title: 'Flächenzuwachs $\\Delta A$ als Integral schreiben',
          formulaLatex: 'A(x+h) - A(x) = \\int_a^{x+h} f(t)\\,dt - \\int_a^x f(t)\\,dt = \\int_x^{x+h} f(t)\\,dt',
          ruleTag: 'Intervalladditivität',
          whyDetail:
            'Zieht man von der Gesamtfläche bis $x + h$ die Fläche bis $x$ ab, bleibt exakt der schmale orange Streifen über dem Teilintervall $[x, x + h]$ übrig.',
        },
        {
          id: 's2',
          title: 'Streifen zwischen Minimum $m$ und Maximum $M$ einschließen',
          formulaLatex: 'm \\cdot h \\;\\le\\; \\int_x^{x+h} f(t)\\,dt \\;\\le\\; M \\cdot h',
          ruleTag: 'Einschließung',
          whyDetail:
            'Weil $f$ auf dem abgeschlossenen Intervall $[x, x+h]$ stetig ist, nimmt $f$ dort einen kleinsten Wert $m$ und einen größten Wert $M$ an. Der Streifen ist daher mindestens so groß wie das Rechteck $m \\cdot h$ und höchstens so groß wie $M \\cdot h$ (für $h > 0$).',
        },
        {
          id: 's3',
          title: 'Alle drei Seiten durch $h > 0$ teilen',
          formulaLatex: 'm \\;\\le\\; \\dfrac{A(x+h) - A(x)}{h} \\;\\le\\; M',
          ruleTag: 'Division durch h',
          whyDetail:
            'Da $h > 0$ positiv ist, bleiben beide $\\le$-Zeichen erhalten. In der Mitte steht jetzt exakt der Differenzenquotient der Flächenfunktion $A$!',
        },
        {
          id: 's4',
          title: 'Grenzwert $h \\to 0$ und Sandwich-Satz anwenden',
          formulaLatex: "\\lim_{h\\to 0} m = f(x) \\;\\text{ und }\\; \\lim_{h\\to 0} M = f(x) \\;\\Longrightarrow\\; A'(x) = f(x)",
          ruleTag: 'Sandwich-Satz',
          whyDetail:
            'Schrumpft das Intervall $[x, x+h]$ auf den Punkt $x$ zusammen, zwingt die Stetigkeit von $f$ sowohl das Minimum $m$ als auch das Maximum $M$ gegen den Wert $f(x)$. Nach dem Sandwich-Satz ist also $A\'(x) = f(x)$!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Riemann-Summen in 2 Sekunden gelöst!',
      recapProblem: 'Wie schnell berechnen wir nun $\\int_0^2 x^2\\,dx$ mit dem Hauptsatz?',
      solutionStepsLatex: [
        'F(x) = \\dfrac{x^3}{3} \\quad \\text{da } F\'(x) = x^2',
        '\\int_0^2 x^2\\,dx = F(2) - F(0) = \\dfrac{2^3}{3} - 0 = \\dfrac{8}{3}',
      ],
      finalAnswer: 'Exakt $\\dfrac{8}{3}$ – ohne mühsame Quadratsummenformel!',
      takeaway: 'Der Hauptsatz schlägt die zentrale Brücke zwischen Differential- und Integralrechnung.',
      animation: {
        scene: 'ftc-area-derivative',
        controls: [{ id: 'x', label: 'Grenze x', min: 0.2, max: 2.2, step: 0.05, defaultValue: 2.0 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Integral mit dem Hauptsatz berechnen',
      prompt: 'Berechne $\\int_1^3 2x\\,dx$ mithilfe einer Stammfunktion $F(x) = x^2$:',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', latex: '8' },
          { id: 'b', latex: '9' },
          { id: 'c', latex: '4' },
        ],
        correctOptionId: 'a',
      },
      hint: 'Rechne $F(3) - F(1) = 3^2 - 1^2$.',
      solutionExplanation: '$\\int_1^3 2x\\,dx = [x^2]_1^3 = 3^2 - 1^2 = 9 - 1 = 8$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Hauptsatz der Analysis gemeistert',
      keyFormulasLatex: [
        { label: 'Hauptsatz (HDI)', latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)' },
      ],
      keyTakeaways: [
        'Die Ableitung der Flächenfunktion ist die Randhöhe $f(x)$.',
        'Jede Stammfunktion unterscheidet sich nur um eine Konstante $+C$, die sich bei $F(b) - F(a)$ wieder wegkürzt.',
      ],
      pitfallWarning:
        'Achte darauf, ob $f$ auf $[a, b]$ eine Polstelle hat! Bei $\\int_{-1}^{1} \\dfrac{1}{x^2}\\,dx$ darf der Hauptsatz wegen der Unstetigkeit bei $x = 0$ NICHT naiv angewendet werden.',
    },
  ],
};
