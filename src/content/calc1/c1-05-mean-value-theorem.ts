import type { Lesson } from '@/types/lesson';

export const LESSON_C1_MVT: Lesson = {
  id: 'c1-05-mean-value-theorem',
  courseId: 'calc1',
  moduleId: 'c1-m3-applications',
  order: 1,
  title: 'Der Mittelwertsatz (MWS)',
  subtitle: 'Warum jede Durchschnittsgeschwindigkeit mindestens einmal exakt erreicht wird',
  estimatedMinutes: 6,
  concepts: ['Satz von Rolle', 'Mittelwertsatz der Differentialrechnung'],
  keywords: ['Mittelwertsatz', 'MWS', 'Rolle', 'Sekante', 'Tangente', 'parallel'],
  cards: [
    {
      id: 'p1',
      type: 'problem',
      badge: 'Einstiegsproblem · Verkehrskontrolle',
      title: 'Überführt ohne Blitzer?',
      story:
        'Ein Auto fährt auf einer Autobahnabschnitt-Kontrolle $120\\,\\text{km}$ in exakt $1\\,\\text{Stunde}$ (Durchschnitt $120\\,\\text{km/h}$), obwohl durchgehend Tempo $100$ gilt.',
      question:
        'Muss der Tacho unterwegs mindestens einmal exakt $120\\,\\text{km/h}$ angezeigt haben – egal wie das Auto zwischendurch beschleunigt oder gebremst hat?',
      animation: {
        scene: 'mean-value-theorem',
        controls: [{ id: 'c', label: 'Stelle c', min: 0.1, max: 1.9, step: 0.02, defaultValue: 0.5 }],
      },
    },
    {
      id: 'c1',
      type: 'concept',
      conceptIndex: 1,
      title: 'Der Mittelwertsatz (MWS)',
      explanation:
        'Ist $f$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar, so gibt es mindestens eine Zwischenstelle $c \\in (a, b)$, an der die Tangente exakt parallel zur Sekante durch $(a, f(a))$ und $(b, f(b))$ liegt.',
      formulaLatex: "\\exists\\, c \\in (a, b): \\quad f'(c) = \\dfrac{f(b) - f(a)}{b - a}",
      prerequisites: ['$f$ stetig auf $[a, b]$', '$f$ differenzierbar auf $(a, b)$'],
      animation: {
        scene: 'mean-value-theorem',
        controls: [{ id: 'c', label: 'Stelle c ziehen', min: 0.1, max: 1.9, step: 0.02, defaultValue: 1.15 }],
      },
    },
    {
      id: 'd1',
      type: 'derivation',
      title: 'Herleitung des MWS über den Satz von Rolle',
      goalLatex: "f'(c) = \\dfrac{f(b) - f(a)}{b - a}",
      intro: 'Wir führen den schrägen Mittelwertsatz auf den waagerechten Spezialfall (Satz von Rolle: $h(a) = h(b) = 0$) zurück.',
      steps: [
        {
          id: 's1',
          title: 'Sekantengleichung $s(x)$ aufstellen',
          formulaLatex: 's(x) = f(a) + \\dfrac{f(b) - f(a)}{b - a} \\cdot (x - a)',
          ruleTag: 'Geradengleichung',
          whyDetail:
            'Das ist die Punkt-Steigungs-Form der Sekante durch $(a, f(a))$ und $(b, f(b))$. Setzt man $x = a$ ein, fällt $(x - a) = 0$ weg und man erhält $s(a) = f(a)$. Setzt man $x = b$ ein, kürzt sich $(b - a)$ weg und man erhält $s(b) = f(b)$.',
        },
        {
          id: 's2',
          title: 'Differenzfunktion $h(x)$ definieren',
          formulaLatex: 'h(x) := f(x) - s(x) = f(x) - f(a) - \\dfrac{f(b) - f(a)}{b - a} \\cdot (x - a)',
          ruleTag: 'Hilfsfunktion',
          whyDetail:
            '$h(x)$ misst an jeder Stelle $x$ den senkrechten Abstand zwischen Kurve und Sekante. Da $f$ und die Gerade $s$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar sind, gilt dasselbe auch für ihre Differenz $h$.',
        },
        {
          id: 's3',
          title: 'Randwerte $h(a)$ und $h(b)$ prüfen',
          formulaLatex: 'h(a) = f(a) - s(a) = 0 \\quad \\text{und} \\quad h(b) = f(b) - s(b) = 0',
          ruleTag: 'Randwerte',
          whyDetail:
            'Weil die Sekante den Graphen an beiden Endpunkten schneidet, ist der Abstand dort exakt $0$. Damit sind alle Voraussetzungen des Satzes von Rolle erfüllt!',
        },
        {
          id: 's4',
          title: 'Satz von Rolle liefert waagerechte Tangente $h\'(c) = 0$',
          formulaLatex: "\\exists\\, c \\in (a, b): \\quad h'(c) = 0",
          ruleTag: 'Satz von Rolle',
          whyDetail:
            'Wenn $h$ konstant $0$ ist, gilt $h\'(c) = 0$ überall. Andernfalls nimmt die stetige Funktion $h$ auf $[a, b]$ ein Maximum oder Minimum im Inneren $(a, b)$ an – und an einem inneren Extremum einer differenzierbaren Funktion ist die Ableitung $0$.',
        },
        {
          id: 's5',
          title: '$h(x)$ ableiten & nach $f\'(c)$ auflösen',
          formulaLatex: "h'(c) = f'(c) - \\dfrac{f(b) - f(a)}{b - a} = 0 \\;\\Longrightarrow\\; f'(c) = \\dfrac{f(b) - f(a)}{b - a}",
          ruleTag: 'Ableiten',
          whyDetail:
            'Die Konstante $f(a)$ fällt beim Ableiten weg. Die Gerade $m \\cdot (x - a)$ hat die konstante Ableitung $m = \\dfrac{f(b)-f(a)}{b-a}$. Bringt man den Bruch auf die rechte Seite, steht exakt der Mittelwertsatz da!',
        },
      ],
    },
    {
      id: 'r1',
      type: 'resolution',
      title: 'Eindeutig überführt!',
      recapProblem: 'Musste das Auto mindestens einmal exakt $120\\,\\text{km/h}$ fahren?',
      solutionStepsLatex: [
        "\\exists\\, t_0 \\in (0, 1): \\quad v(t_0) = s'(t_0) = \\dfrac{120 - 0}{1 - 0} = 120\\,\\text{km/h}",
      ],
      finalAnswer: 'Ja! Da die Weg-Zeit-Funktion $s(t)$ stetig und differenzierbar ist, garantiert der MWS mindestens einen Moment mit exakt $120\\,\\text{km/h}$.',
      takeaway: 'Aus dem MWS folgen fast alle großen Sätze der Analysis: Monotoniekriterium, Konstanzsatz und L’Hôpital.',
      animation: {
        scene: 'mean-value-theorem',
        controls: [{ id: 'c', label: 'Stelle c', min: 0.1, max: 1.9, step: 0.02, defaultValue: 1.15 }],
      },
    },
    {
      id: 'e1',
      type: 'exercise',
      category: 'edge-case',
      title: 'Voraussetzungs-Check: $f(x) = |x|$ auf $[-1, 1]$',
      prompt:
        'Auf $[-1, 1]$ gilt $\\dfrac{f(1)-f(-1)}{1-(-1)} = 0$. Gibt es für $f(x) = |x|$ eine Stelle $c \\in (-1, 1)$ mit $f\'(c) = 0$?',
      interaction: {
        kind: 'multiple-choice',
        options: [
          { id: 'a', text: 'Ja, bei $c = 0$' },
          { id: 'b', text: 'Nein – weil $|x|$ bei $x = 0$ nicht differenzierbar ist, greift der MWS nicht!' },
        ],
        correctOptionId: 'b',
      },
      hint: 'Prüfe, ob die Voraussetzung „differenzierbar auf $(-1, 1)$“ für $|x|$ erfüllt ist.',
      solutionExplanation: 'Bei $x = 0$ hat $|x|$ einen Knick (nicht differenzierbar); überall sonst ist die Steigung $-1$ oder $+1$, niemals $0$.',
    },
    {
      id: 'sum1',
      type: 'summary',
      title: 'Mittelwertsatz gemeistert',
      keyFormulasLatex: [
        { label: 'Mittelwertsatz', latex: "f'(c) = \\dfrac{f(b) - f(a)}{b - a}" },
      ],
      keyTakeaways: [
        'Geometrisch gibt es immer eine Tangente parallel zur Verbindungssekante.',
        'Der Beweis dreht das Problem über $h(x) = f(x) - s(x)$ auf den Satz von Rolle zurück.',
      ],
      pitfallWarning:
        'Ohne Differenzierbarkeit auf dem gesamten offenen Intervall $(a, b)$ kann der MWS scheitern (Gegenbeispiel: $f(x) = |x|$).',
    },
  ],
};
