import type { Lesson } from '@/types/lesson';

export const LESSON_C1_PRODUCT_RULE: Lesson = {
  id: 'c1-04-product-rule',
  courseId: 'calc1',
  moduleId: 'c1-m2-derivatives',
  order: 2,
  title: 'Die Produktregel',
  subtitle: 'Warum $(f \\cdot g)\' \\neq f\' \\cdot g\'$ gilt – bewiesen geometrisch und algebraisch',
  estimatedMinutes: 6,
  concepts: ['Flächenzuwachs eines Produkts', 'Produktregel $(f \\cdot g)\' = f\'g + fg\'$'],
  keywords: ['Produktregel', 'Ableitung', 'Rechteck', 'produktive Null', 'Stetigkeit'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Geometrie',
      title: 'Wie schnell wächst ein Rechteck mit zwei wachsenden Seiten?',
      story:
        'Ein Rechteck hat die Breite $f(x)$ und die Höhe $g(x)$, also die Fläche $A(x) = f(x) \\cdot g(x)$. Wenn beide Seiten gleichzeitig wachsen, entsteht nicht nur ein einfacher Zuwachs.',
      question:
        'Warum ist die Ableitung des Produkts NICHT einfach $f\'(x) \\cdot g\'(x)$, sondern eine Summe aus zwei Termen?',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.65 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Die Produktregel',
      explanation:
        'Beim Ableiten eines Produkts leitet man erst den ersten Faktor ab (und lässt den zweiten stehen), dann addiert man den ersten Faktor mal der Ableitung des zweiten.',
      formulaLatex: "(f \\cdot g)'(x) = f'(x) \\cdot g(x) + f(x) \\cdot g'(x)",
      prerequisites: ['$f$ und $g$ sind an der Stelle $x$ differenzierbar'],
      tokenLinks: [
        {
          id: 'df',
          latex: "f'(x)\\cdot g(x)",
          color: 'amber',
          meaning: 'Der rechte orange Streifen $g(x) \\cdot \\Delta f$ geteilt durch $h$.',
          highlightKey: 'df',
        },
        {
          id: 'dg',
          latex: "f(x)\\cdot g'(x)",
          color: 'emerald',
          meaning: 'Der obere grüne Streifen $f(x) \\cdot \\Delta g$ geteilt durch $h$.',
          highlightKey: 'dg',
        },
        {
          id: 'corner',
          latex: '\\Delta f \\cdot \\Delta g',
          color: 'rose',
          meaning: 'Die rote Ecke rechts oben: Sie schrumpft wie $h^2$ und verschwindet im Grenzwert $h \\to 0$!',
          highlightKey: 'corner',
        },
      ],
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.5 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Lückenlose Herleitung der Produktregel',
      goalLatex: "\\lim_{h \\to 0} \\dfrac{f(x+h)g(x+h) - f(x)g(x)}{h} = f'(x)g(x) + f(x)g'(x)",
      intro: 'Wir formen den Differenzenquotienten ohne einen einzigen übersprungenen Zwischenschritt um.',
      steps: [
        {
          id: 's1',
          title: 'Definition des Differenzenquotienten ansetzen',
          formulaLatex: "(f \\cdot g)'(x) = \\lim_{h \\to 0} \\dfrac{f(x+h) \\cdot g(x+h) - f(x) \\cdot g(x)}{h}",
          ruleTag: 'Definition',
          whyDetail:
            'Wir setzen das Produkt $p(x) = f(x) \\cdot g(x)$ in die allgemeine Ableitungsdefinition $\\lim_{h\\to 0}\\dfrac{p(x+h)-p(x)}{h}$ ein. Im Zähler stehen zwei verschiedene Produkte, aus denen wir noch nichts gemeinsam ausklammern können.',
        },
        {
          id: 's2',
          title: 'Produktive Null einschieben',
          formulaLatex: '= \\lim_{h \\to 0} \\dfrac{f(x+h)g(x+h) \\;{-}\\; f(x+h)g(x) \\;{+}\\; f(x+h)g(x) - f(x)g(x)}{h}',
          ruleTag: 'Trick: −A + A = 0',
          checkpoint: {
            prompt: 'Warum verändert das Einfügen von $-f(x+h)g(x) + f(x+h)g(x)$ den Wert des Zählers nicht?',
            options: [
              { id: 'a', labelText: 'Weil eine Zahl minus sich selbst exakt $0$ ergibt' },
              { id: 'b', labelText: 'Weil $g(x) = 0$ angenommen wird' },
            ],
            correctOptionId: 'a',
            explanation: 'Addiert man $0 = -A + A$, bleibt der Term wertgleich – aber wir können jetzt paarweise ausklammern!',
          },
          whyDetail:
            'Wir subtrahieren und addieren exakt denselben Mischterm $f(x+h) \\cdot g(x)$. Da $-f(x+h)g(x) + f(x+h)g(x) = 0$ ist, bleibt der Bruch absolut unverändert.',
        },
        {
          id: 's3',
          title: 'Bruch in zwei Brüche aufteilen & ausklammern',
          formulaLatex: '= \\lim_{h \\to 0} \\left( f(x+h) \\cdot \\dfrac{g(x+h) - g(x)}{h} \\;+\\; \\dfrac{f(x+h) - f(x)}{h} \\cdot g(x) \\right)',
          ruleTag: 'Ausklammern',
          animation: {
            scene: 'product-rule-area',
            controls: [{ id: 'h', label: 'h → 0 prüfen', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.35 }],
          },
          whyDetail:
            'In den ersten beiden Summanden ziehen wir den gemeinsamen Faktor $f(x+h)$ nach vorne; in den letzten beiden Summanden ziehen wir den gemeinsamen Faktor $g(x)$ nach hinten. Zudem nutzen wir die Bruchregel $\\dfrac{A + B}{h} = \\dfrac{A}{h} + \\dfrac{B}{h}$.',
        },
        {
          id: 's4',
          title: 'Grenzwertsätze & Stetigkeit von $f$ anwenden',
          formulaLatex: "= \\underbrace{\\lim_{h\\to 0} f(x+h)}_{=\\,f(x)} \\cdot \\underbrace{\\lim_{h\\to 0}\\dfrac{g(x+h)-g(x)}{h}}_{=\\,g'(x)} + \\underbrace{\\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h}}_{=\\,f'(x)} \\cdot g(x)",
          ruleTag: 'Stetigkeit + Lim',
          whyDetail:
            'Weil $f$ bei $x$ differenzierbar ist, ist $f$ dort automatisch stetig – daher gilt $\\lim_{h\\to 0} f(x+h) = f(x)$. Die beiden Differenzenquotienten konvergieren nach Voraussetzung gegen $g\'(x)$ bzw. $f\'(x)$. Da alle Teilgrenzwerte existieren, dürfen wir den Grenzwert in Summe und Produkte hineinziehen.',
        },
        {
          id: 's5',
          title: 'Ergebnis sauber notieren',
          formulaLatex: "(f \\cdot g)'(x) = f'(x) \\cdot g(x) + f(x) \\cdot g'(x)",
          ruleTag: 'Fertig',
          whyDetail:
            'Durch die Kommutativität der Addition ($a + b = b + a$) schreiben wir den Ausdruck in der üblichen Schulreihenfolge auf.',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Zwei Zuwachsstreifen statt einem!',
      recapProblem: 'Warum gilt $(f \\cdot g)\' \\neq f\' \\cdot g\'$?',
      solutionStepsLatex: [
        "\\Delta A = f(x)\\cdot\\Delta g + g(x)\\cdot\\Delta f + \\Delta f\\cdot\\Delta g",
        "A'(x) = f'(x)\\cdot g(x) + f(x)\\cdot g'(x)",
      ],
      finalAnswer: 'Der Flächenzuwachs besteht aus zwei Streifen ($f\'g$ und $fg\'$); das kleine Eckquadrat $\\Delta f\\cdot\\Delta g$ verschwindet im Grenzwert.',
      takeaway: 'Die Produktregel funktioniert für jedes beliebige Produkt aus zwei differenzierbaren Funktionen.',
      animation: {
        scene: 'product-rule-area',
        controls: [{ id: 'h', label: 'Schrittweite h', min: 0.02, max: 1.0, step: 0.02, defaultValue: 0.04 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'calculation',
      title: 'Produktregel per Term-Chips anwenden',
      prompt: 'Leite $h(x) = x^2 \\cdot \\sin(x)$ mit der Produktregel ab:',
      interaction: {
        kind: 'term-chips',
        chips: ['2x', '\\cdot \\sin(x)', '+', 'x^2', '\\cdot \\cos(x)', '2x \\cdot \\cos(x)'],
        correctSequence: ['2x', '\\cdot \\sin(x)', '+', 'x^2', '\\cdot \\cos(x)'],
      },
      hint: 'Setze $f(x) = x^2$ (also $f\'(x) = 2x$) und $g(x) = \\sin(x)$ (also $g\'(x) = \\cos(x)$).',
      solutionExplanation: '$(x^2 \\cdot \\sin x)\' = 2x \\cdot \\sin x + x^2 \\cdot \\cos x$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Produktregel gemeistert',
      keyFormulasLatex: [
        { label: 'Produktregel', latex: "(f \\cdot g)' = f' \\cdot g + f \\cdot g'" },
      ],
      keyTakeaways: [
        'Geometrisch entsprechen $f\'g$ und $fg\'$ den beiden Zuwachsstreifen eines Rechtecks.',
        'Im Beweis nutzt man entscheidend, dass Differenzierbarkeit die Stetigkeit $\\lim_{h\\to 0}f(x+h)=f(x)$ garantiert.',
      ],
      pitfallWarning:
        'Der häufigste Fehler in Klausuren ist $(f \\cdot g)\' = f\' \\cdot g\'$! Prüfe es kurz an $x \\cdot x = x^2$: $(x^2)\' = 2x$, aber $1 \\cdot 1 = 1 \\neq 2x$.',
    },
  ],
};
