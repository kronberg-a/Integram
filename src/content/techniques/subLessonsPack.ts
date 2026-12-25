import type { Lesson, SubLesson } from '@/types/lesson';

/**
 * 18 mundgerechte Sub-Lektionen (je 3–4 Min., max. 1–2 Ideen) für die 8 anspruchsvollsten Themen:
 * Konturintegration (3), Gamma/Beta (3), Fourier/Parseval (2), Ramanujan (2),
 * Feynman (2), Nested/Fubini (2), Queen/Lobachevsky (2), Glasser (2).
 */
export const SUB_LESSONS_BY_PARENT_ID: Record<string, SubLesson[]> = {
  'tech-contour-residue': [
    {
      id: 'tech-contour-residue--p1',
      order: 1,
      title: 'Teil 1: Komplexe Pole & Residuum-Blitzformel',
      subtitle: 'Wie man Nullstellen im Nenner findet und Residuen in 1 Zeile berechnet',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'p1',
          type: 'problem',
          badge: 'Teil 1 von 3 · Komplexe Pole',
          title: 'Wo liegen die 4 Pole von $f(z) = \\dfrac{1}{z^4 + 1}$ in der komplexen Ebene?',
          story:
            'Im Reellen hat $x^4 + 1 = 0$ keine einzige Lösung. In $\\mathbb{C}$ dagegen liegen 4 symmetrische Pole auf dem Einheitskreis – und genau 2 davon sitzen in der oberen Halbebene ($\\operatorname{Im}(z) > 0$).',
          question:
            'Wie berechnet man an einem einfachen Pol $z_0$ das Residuum ohne Reihenentwicklung?',
          animation: {
            scene: 'contour-semicircle',
            controls: [{ id: 'r', label: 'Radius R', min: 0.5, max: 2.5, step: 0.1, defaultValue: 1.8 }],
          },
        },
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Die Blitzformel für einfache Pole',
          explanation:
            'Ist $z_0$ eine **einfache** Nullstelle des Nenners $Q(z)$ (also $Q(z_0) = 0$, aber $Q\'(z_0) \\neq 0$), dann ist das Residuum von $\\dfrac{P(z)}{Q(z)}$ einfach Zähler durch abgeleiteten Nenner!',
          formulaLatex:
            '\\operatorname{Res}\\!\\left(\\dfrac{P(z)}{Q(z)},\\, z_0\\right) = \\dfrac{P(z_0)}{Q\'(z_0)}',
          prerequisites: ['Komplexe Einheitswurzeln $e^{i\\theta}$', 'Ableitung von Polynomen'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Residuum-Übung',
          prompt: 'Berechne $\\operatorname{Res}\\!\\left(\\dfrac{1}{z^2 + 1},\\, i\\right)$ mit der Blitzformel $\\dfrac{P(z_0)}{Q\'(z_0)}$.',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\dfrac{1}{2i}' },
              { id: 'b', latex: '\\dfrac{1}{i}' },
              { id: 'c', latex: '2i' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Für $Q(z) = z^2 + 1$ ist $Q\'(z) = 2z$. Setze $z_0 = i$ ein!',
          solutionExplanation: '$P(i) = 1$ und $Q\'(i) = 2i$, also $\\operatorname{Res} = \\dfrac{1}{2i}$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: [
            'Löse $Q(z) = 0$ in $\\mathbb{C}$ und filtere die Pole mit $\\operatorname{Im}(z_k) > 0$.',
            'Für einfache Pole gilt $\\operatorname{Res}(P/Q, z_0) = \\dfrac{P(z_0)}{Q\'(z_0)}$.',
          ],
          keyFormulasLatex: [
            { label: 'Einfacher Pol', latex: '\\operatorname{Res}\\!\\left(\\dfrac{1}{z^4+1}, z_k\\right) = \\dfrac{1}{4z_k^3} = -\\dfrac{z_k}{4}' },
          ],
          pitfallWarning: 'Bei doppelten Polen wie $(z - i)^2$ gilt die einfache Formel NICHT – dort muss man zuerst ableiten!',
        },
      ],
    },
    {
      id: 'tech-contour-residue--p2',
      order: 2,
      title: 'Teil 2: Die Halbkreis-Kontur & Bogen-Abschätzung',
      subtitle: 'Warum der große Halbkreis für $R \\to \\infty$ verschwindet und nur das reelle Integral bleibt',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'p1',
          type: 'problem',
          badge: 'Teil 2 von 3 · Kontur-Geometrie',
          title: 'Wie verbindet eine geschlossene Schleife $\\gamma_R$ das reelle Integral mit den Polen?',
          story:
            'Wir laufen erst auf der reellen Achse von $-R$ nach $+R$ und schließen den Weg oben über einen großen Halbkreis $\\Gamma_R$ zurück nach $-R$.',
          question:
            'Wann geht der Beitrag des oberen Halbkreises $\\int_{\\Gamma_R} f(z)\\,dz$ für $R \\to \\infty$ sicher gegen $0$?',
          animation: {
            scene: 'contour-semicircle',
            controls: [{ id: 'r', label: 'Kontur-Radius R', min: 0.5, max: 2.8, step: 0.1, defaultValue: 2.2 }],
          },
        },
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'ML-Abschätzung für den Halbkreis',
          explanation:
            'Die Bogenlänge des Halbkreises ist $L = \\pi R$. Fällt $|f(z)|$ auf dem Bogen mindestens wie $\\dfrac{C}{R^2}$ ab (also $\\deg Q \\ge \\deg P + 2$), dann schrumpft das Bogenintegral wie $\\pi R \\cdot \\dfrac{C}{R^2} = \\dfrac{\\pi C}{R} \\to 0$!',
          formulaLatex:
            '\\left|\\int_{\\Gamma_R} f(z)\\,dz\\right| \\le \\max_{z \\in \\Gamma_R}|f(z)| \\cdot \\pi R \\xrightarrow{R \\to \\infty} 0 \\quad (\\text{falls } \\deg Q \\ge \\deg P + 2)',
          prerequisites: ['Bogenlänge $\\pi R$', 'Gradvergleich von Zähler und Nenner'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'edge-case',
          title: 'Bogen-Check',
          prompt: 'Bei welcher Funktion verschwindet das Halbkreis-Bogenintegral für $R \\to \\infty$ SICHER gegen $0$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: 'f(z) = \\dfrac{1}{z^4 + 1} \\quad (\\deg Q = 4 \\ge 0 + 2)' },
              { id: 'b', latex: 'f(z) = \\dfrac{z}{z^2 + 1} \\quad (\\deg Q = 2 < 1 + 2)' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Prüfe die Differenz $\\deg Q - \\deg P \\ge 2$!',
          solutionExplanation: 'Bei $\\dfrac{1}{z^4+1}$ fällt der Integrand wie $R^{-4}$, mal $\\pi R$ ergibt $\\pi R^{-3} \\to 0$!',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: [
            'Schleife $\\gamma_R = [-R, R] + \\Gamma_R$.',
            'Für $\\deg Q \\ge \\deg P + 2$ verschwindet $\\int_{\\Gamma_R} \\to 0$, also gilt $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 2\\pi i\\sum_{\\operatorname{Im}>0}\\operatorname{Res}$.',
          ],
          keyFormulasLatex: [
            { label: 'Residuensatz', latex: '\\int_{-\\infty}^{\\infty} f(x)\\,dx = 2\\pi i \\sum_{\\operatorname{Im}(z_k) > 0} \\operatorname{Res}(f, z_k)' },
          ],
          pitfallWarning: 'Kein Pol darf direkt auf der reellen Achse liegen!',
        },
      ],
    },
    {
      id: 'tech-contour-residue--p3',
      order: 3,
      title: 'Teil 3: Meister-Rechnung $\\int_{-\\infty}^{\\infty} \\dfrac{dx}{x^4 + 1}$',
      subtitle: 'Alles zusammenfügen und das exakte Ergebnis $\\dfrac{\\pi}{\\sqrt{2}}$ ernten',
      estimatedMinutes: 4,
      cards: [
        {
          id: 'd1',
          type: 'derivation',
          title: 'Vollständige Residuen-Rechnung für $\\int_{-\\infty}^{\\infty} \\dfrac{dx}{x^4+1}$',
          goalLatex: '\\int_{-\\infty}^{\\infty} \\dfrac{1}{x^4 + 1}\\,dx = \\dfrac{\\pi}{\\sqrt{2}}',
          intro: 'Jetzt kombinieren wir Teil 1 (Residuen) und Teil 2 (Halbkreis-Kontur).',
          steps: [
            {
              id: 's1',
              title: 'Obere Pole $z_1, z_2$ addieren',
              formulaLatex: 'z_1 = e^{i\\frac{\\pi}{4}}, \\; z_2 = e^{i\\frac{3\\pi}{4}} \\implies z_1 + z_2 = i\\sqrt{2}',
              ruleTag: 'Symmetrie',
              whyDetail: 'Die Realteile $+\\dfrac{\\sqrt{2}}{2}$ und $-\\dfrac{\\sqrt{2}}{2}$ heben sich auf; die Imaginärteile addieren sich zu $i\\sqrt{2}$.',
            },
            {
              id: 's2',
              title: 'Residuen mit $z_k^4 = -1$ vereinfachen',
              formulaLatex: '\\operatorname{Res}(z_1) + \\operatorname{Res}(z_2) = -\\dfrac{z_1 + z_2}{4} = -\\dfrac{i\\sqrt{2}}{4}',
              ruleTag: 'Teil 1 anwenden',
              whyDetail: 'Weil $\\dfrac{1}{4z_k^3} = \\dfrac{z_k}{4z_k^4} = -\\dfrac{z_k}{4}$ gilt, müssen wir keine dritten Potenzen ausrechnen.',
            },
            {
              id: 's3',
              title: 'Mit $2\\pi i$ multiplizieren',
              formulaLatex: 'I = 2\\pi i\\left(-\\dfrac{i\\sqrt{2}}{4}\\right) = \\dfrac{-2i^2\\pi\\sqrt{2}}{4} = \\dfrac{\\pi}{\\sqrt{2}}',
              ruleTag: 'Abschluss',
              whyDetail: 'Wegen $-i^2 = +1$ verschwindet das $i$ komplett und liefert exakt $\\dfrac{\\pi}{\\sqrt{2}}$!',
            },
          ],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Kontur-Check',
          prompt: 'Welchen Wert hat das halbe Integral $\\int_0^{\\infty} \\dfrac{1}{x^4 + 1}\\,dx$ wegen der geraden Symmetrie?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\dfrac{\\pi}{2\\sqrt{2}}' },
              { id: 'b', latex: '\\dfrac{\\pi}{\\sqrt{2}}' },
              { id: 'c', latex: '\\dfrac{\\pi}{4}' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Da $\\dfrac{1}{x^4 + 1}$ gerade ist, ist $\\int_0^{\\infty} = \\dfrac{1}{2}\\int_{-\\infty}^{\\infty}$.',
          solutionExplanation: 'Halbieren von $\\dfrac{\\pi}{\\sqrt{2}}$ liefert sofort $\\dfrac{\\pi}{2\\sqrt{2}}$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Boss besiegt: Konturintegration',
          keyTakeaways: ['Pole in oberer Halbebene $\\to$ Residuen $\\to$ mal $2\\pi i$ = reelles Integral!'],
          keyFormulasLatex: [{ label: 'Ergebnis', latex: '\\int_{-\\infty}^{\\infty} \\dfrac{dx}{x^4 + 1} = \\dfrac{\\pi}{\\sqrt{2}}' }],
          pitfallWarning: 'Das Endergebnis eines reellen Integrals muss am Ende immer rein reell sein – bleibt ein $i$ übrig, liegt ein Rechenfehler vor!',
        },
      ],
    },
  ],

  'tech-gamma-beta': [
    {
      id: 'tech-gamma-beta--p1',
      order: 1,
      title: 'Teil 1: Die Gamma-Funktion $\\Gamma(z)$',
      subtitle: 'Wie $\\Gamma(n+1) = n!$ die Fakultät auf alle reellen Zahlen ausdehnt',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Definition & Rekursion der Gamma-Funktion',
          explanation:
            'Die Gamma-Funktion ist für $z > 0$ als Integral definiert. Durch einmalige partielle Integration folgt die berühmte Rekursion $\\Gamma(z+1) = z\\,\\Gamma(z)$ – genau wie $(n)! = n\\cdot(n-1)!$!',
          formulaLatex:
            '\\Gamma(z) = \\int_0^{\\infty} t^{z-1} e^{-t}\\,dt \\;\\Longrightarrow\\; \\Gamma(n + 1) = n!, \\quad \\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}',
          prerequisites: ['Partielle Integration', 'Gauß-Integral'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Gamma-Werte ablesen',
          prompt: 'Welchen Wert hat $\\Gamma(5)$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '4! = 24' },
              { id: 'b', latex: '5! = 120' },
              { id: 'c', latex: '3! = 6' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Denke an die $-1$-Verschiebung: $\\Gamma(n) = (n - 1)!$.',
          solutionExplanation: '$\\Gamma(5) = (5 - 1)! = 4! = 24$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['$\\Gamma(n) = (n - 1)!$ und $\\Gamma(z + 1) = z\\Gamma(z)$ für alle $z > 0$.'],
          keyFormulasLatex: [{ label: 'Halbzahlig', latex: '\\Gamma\\!\\left(\\dfrac{3}{2}\\right) = \\dfrac{1}{2}\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\dfrac{\\sqrt{\\pi}}{2}' }],
          pitfallWarning: 'Nicht verwechseln: $\\Gamma(n)$ ist $(n-1)!$, nicht $n!$!',
        },
      ],
    },
    {
      id: 'tech-gamma-beta--p2',
      order: 2,
      title: 'Teil 2: Die Beta-Funktion $\\mathrm{B}(p, q)$',
      subtitle: 'Potenz- und Sinus/Kosinus-Integrale in 10 Sekunden als Fakultäts-Bruch lösen',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Beta-Funktion auf $[0, 1]$ und $[0, \\dfrac{\\pi}{2}]$',
          explanation:
            'Die Beta-Funktion verbindet zwei extrem häufige Integraltypen über denselben simplen Gamma-Bruch $\\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$.',
          formulaLatex:
            '\\mathrm{B}(p, q) = \\int_0^1 x^{p-1}(1-x)^{q-1}\\,dx = 2\\int_0^{\\frac{\\pi}{2}} \\sin^{2p-1}\\theta\\cos^{2q-1}\\theta\\,d\\theta = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}',
          prerequisites: ['Teil 1: Gamma-Funktion'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Beta-Blitzrechnung',
          prompt: 'Berechne $\\int_0^1 x^4 (1 - x)^3\\,dx = \\mathrm{B}(5, 4)$.',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\dfrac{4!\\,3!}{8!} = \\dfrac{1}{280}' },
              { id: 'b', latex: '\\dfrac{4!\\,3!}{7!} = \\dfrac{1}{35}' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Addiere $+1$ auf beide Exponenten: $p = 5, q = 4 \\implies p+q = 9 \\implies \\Gamma(9) = 8!$.',
          solutionExplanation: '$\\dfrac{24 \\cdot 6}{40320} = \\dfrac{1}{280}$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Bei $x^a(1-x)^b$ immer $p = a+1, q = b+1$ wählen!'],
          keyFormulasLatex: [{ label: 'Beta', latex: '\\mathrm{B}(p, q) = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}' }],
          pitfallWarning: 'Bei der Trig-Form den Faktor $\\dfrac{1}{2}$ nicht vergessen: $\\int_0^{\\pi/2} = \\dfrac{1}{2}\\mathrm{B}(\\dots)$!',
        },
      ],
    },
    {
      id: 'tech-gamma-beta--p3',
      order: 3,
      title: 'Teil 3: Eulers Reflexionsformel & Grenzen',
      subtitle: 'Wie $\\Gamma(z)\\Gamma(1-z) = \\dfrac{\\pi}{\\sin(\\pi z)}$ krumme Exponenten sofort knackt',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Eulers Reflexionsformel',
          explanation:
            'Für jedes $z \\in (0, 1)$ verknüpft die Reflexionsformel das Produkt $\\Gamma(z)\\Gamma(1-z)$ direkt mit $\\pi$ und $\\sin(\\pi z)$ – damit fällt z. B. sofort $\\Gamma(\\frac{1}{2})^2 = \\dfrac{\\pi}{\\sin(\\pi/2)} = \\pi$ heraus!',
          formulaLatex:
            '\\Gamma(z)\\,\\Gamma(1 - z) = \\dfrac{\\pi}{\\sin(\\pi z)} \\qquad (0 < z < 1)',
          prerequisites: ['Teil 1 & 2'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'edge-case',
          title: 'Konvergenz-Grenze',
          prompt: 'Wann konvergiert das Beta-Integral $\\int_0^1 x^{p-1}(1-x)^{q-1}\\,dx$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', text: 'Genau für $p > 0$ und $q > 0$' },
              { id: 'b', text: 'Für alle $p, q \\in \\mathbb{R}$' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Prüfe das $p$-Kriterium an beiden Rändern $x = 0$ und $x = 1$.',
          solutionExplanation: 'An beiden Rändern muss der Exponent strikt größer als $-1$ sein, also $p > 0$ und $q > 0$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 3',
          keyTakeaways: ['Reflexionsformel liefert sofort $\\Gamma(1/3)\\Gamma(2/3) = \\dfrac{2\\pi}{\\sqrt{3}}$ oder $\\Gamma(1/2) = \\sqrt{\\pi}$.'],
          keyFormulasLatex: [{ label: 'Reflexion', latex: '\\Gamma(z)\\Gamma(1-z) = \\dfrac{\\pi}{\\sin(\\pi z)}' }],
          pitfallWarning: 'Bei $z \\in \\mathbb{Z}$ hat $\\sin(\\pi z) = 0$ eine Polstelle – dort ist $\\Gamma$ nicht endlich!',
        },
      ],
    },
  ],

  'tech-fourier-parseval': [
    {
      id: 'tech-fourier-parseval--p1',
      order: 1,
      title: 'Teil 1: Orthogonalität & Fourier-Koeffizienten',
      subtitle: 'Wie man eine periodische Funktion sauber in $\\sin(nx)$ und $\\cos(nx)$ zerlegt',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Fourier-Koeffizienten auf $[-\\pi, \\pi]$',
          explanation:
            'Weil sich verschiedene Frequenzen $\\sin(mx)$ und $\\sin(nx)$ im Integral über $[-\\pi, \\pi]$ exakt zu $0$ auslöschen (Orthogonalität), filtert ein einziges Integral genau den $n$-ten Koeffizienten $b_n$ heraus!',
          formulaLatex:
            'b_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx, \\qquad f(x) = x \\implies b_n = \\dfrac{2(-1)^{n+1}}{n}',
          prerequisites: ['Partielle Integration', 'Parität (gerade/ungerade)'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Paritäts-Abkürzung',
          prompt: 'Warum sind alle Kosinus-Koeffizienten $a_n$ für $f(x) = x$ auf $[-\\pi, \\pi]$ gleich $0$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', text: 'Weil $x \\cdot \\cos(nx)$ eine ungerade Funktion auf dem symmetrischen Intervall $[-\\pi, \\pi]$ ist' },
              { id: 'b', text: 'Weil $\\cos(n\\pi) = 0$ ist' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Ungerade $\\times$ gerade = ungerade!',
          solutionExplanation: 'Das Integral jeder ungeraden Funktion über $[-\\pi, \\pi]$ ist sofort $0$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['Nutze immer zuerst Parität: ungerade Funktionen haben nur $b_n$, gerade nur $a_n$!'],
          keyFormulasLatex: [{ label: 'Sägezahn', latex: 'x \\sim \\sum_{n=1}^{\\infty} \\dfrac{2(-1)^{n+1}}{n}\\sin(nx)' }],
          pitfallWarning: 'Vergiss den Normierungsfaktor $\\dfrac{1}{\\pi}$ (bzw. $\\dfrac{2}{\\pi}$ auf $[0, \\pi]$) nicht!',
        },
      ],
    },
    {
      id: 'tech-fourier-parseval--p2',
      order: 2,
      title: 'Teil 2: Parseval-Identität & Basel-Beweis',
      subtitle: 'Wie der Satz des Pythagoras für Funktionen in 2 Zeilen $\\sum \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}$ beweist',
      estimatedMinutes: 4,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Parseval-Energie-Identität',
          explanation:
            'Quadriert man die Fourier-Reihe und integriert über $[-\\pi, \\pi]$, fallen alle gemischten Terme durch Orthogonalität weg. Es bleibt die Energie-Gleichung:',
          formulaLatex:
            '\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} |f(x)|^2\\,dx = \\dfrac{a_0^2}{2} + \\sum_{n=1}^{\\infty}(a_n^2 + b_n^2)',
          prerequisites: ['Teil 1: $b_n = \\dfrac{2(-1)^{n+1}}{n}$'],
          animation: {
            scene: 'series-integrand',
            controls: [{ id: 'n', label: 'Harmonische N', min: 1, max: 12, step: 1, defaultValue: 6 }],
          },
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Basel-Abschluss',
          prompt: 'Aus $\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2\\,dx = \\dfrac{2\\pi^2}{3}$ und $\\sum b_n^2 = \\sum \\dfrac{4}{n^2}$ folgt:',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}' },
              { id: 'b', latex: '\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{3}' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Teile $\\dfrac{2\\pi^2}{3}$ durch $4$!',
          solutionExplanation: '$\\dfrac{2\\pi^2}{3 \\cdot 4} = \\dfrac{\\pi^2}{6}$ – Eulers berühmtes Basel-Problem in 2 Zeilen bewiesen!',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Parseval übersetzt leichte Integrale direkt in exakte Reihenwerte wie $\\zeta(2) = \\dfrac{\\pi^2}{6}$ und $\\zeta(4) = \\dfrac{\\pi^4}{90}$.'],
          keyFormulasLatex: [{ label: 'Basel', latex: '\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2} = \\dfrac{\\pi^2}{6}' }],
          pitfallWarning: 'Achte bei $a_0 \\neq 0$ immer auf den Faktor $\\dfrac{1}{2}$ in $\\dfrac{a_0^2}{2}$!',
        },
      ],
    },
  ],

  'tech-ramanujan-master': [
    {
      id: 'tech-ramanujan-master--p1',
      order: 1,
      title: 'Teil 1: Taylor-Normalform $\\dfrac{\\varphi(k)}{k!}(-x)^k$ ablesen',
      subtitle: 'Der wichtigste Vorbereitungsschritt – inklusive der $k!$-Falle',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Die Ramanujan-Normalform',
          explanation:
            'Bevor man Ramanujan’s Master Theorem anwenden darf, muss die Taylor-Reihe exakt in die Form $\\sum_{k=0}^{\\infty} \\dfrac{\\varphi(k)}{k!}(-x)^k$ gebracht werden. Fehlt ein $k!$ im Nenner, erweitern wir einfach mit $\\dfrac{k!}{k!}$!',
          formulaLatex:
            'f(x) = \\sum_{k=0}^{\\infty} c_k (-x)^k = \\sum_{k=0}^{\\infty} \\dfrac{c_k \\cdot \\Gamma(k + 1)}{k!}(-x)^k \\implies \\varphi(k) = c_k\\,\\Gamma(k + 1)',
          prerequisites: ['Taylor-Reihen', '$k! = \\Gamma(k+1)$'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'edge-case',
          title: 'Die $k!$-Falle meistern',
          prompt: 'Was ist $\\varphi(k)$ für $f(x) = \\dfrac{1}{1 + x} = \\sum_{k=0}^{\\infty} (-x)^k$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\varphi(k) = \\Gamma(k + 1)' },
              { id: 'b', latex: '\\varphi(k) = 1' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Hier ist $c_k = 1$, aber es steht noch kein $k!$ im Nenner.',
          solutionExplanation: 'Durch Erweitern mit $\\dfrac{k!}{k!}$ wird $\\varphi(k) = k! = \\Gamma(k + 1)$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['Bringe jede Reihe zuerst exakt auf $\\sum \\dfrac{\\varphi(k)}{k!}(-x)^k$ und schreibe Fakultäten als $\\Gamma$.'],
          keyFormulasLatex: [{ label: 'Umrechnung', latex: '\\varphi(k) = c_k \\cdot \\Gamma(k + 1)' }],
          pitfallWarning: 'Niemals $(-1)^k$ oder $k!$ beim Ablesen von $\\varphi(k)$ vergessen!',
        },
      ],
    },
    {
      id: 'tech-ramanujan-master--p2',
      order: 2,
      title: 'Teil 2: Mellin-Integral $\\Gamma(s)\\,\\varphi(-s)$ anwenden',
      subtitle: 'Wie $k \\mapsto -s$ das gesamte uneigentliche Integral in einer Zeile löst',
      estimatedMinutes: 4,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Ramanujan’s Master Theorem',
          explanation:
            'Sobald $\\varphi(k)$ als glatte Gamma-Formel vorliegt, setzt man schlicht $k = -s$ ein und multipliziert mit $\\Gamma(s)$!',
          formulaLatex:
            '\\int_0^{\\infty} x^{s-1} f(x)\\,dx = \\Gamma(s)\\,\\varphi(-s)',
          prerequisites: ['Teil 1: $\\varphi(k)$ ablesen'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Sofort-Anwendung',
          prompt: 'Für $f(x) = \\dfrac{1}{1+x}$ war $\\varphi(k) = \\Gamma(k+1)$. Was ergibt $\\int_0^{\\infty} \\dfrac{x^{s-1}}{1+x}\\,dx$ ($0 < s < 1$)?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\Gamma(s)\\,\\Gamma(1 - s) = \\dfrac{\\pi}{\\sin(\\pi s)}' },
              { id: 'b', latex: '\\Gamma(s)\\,\\Gamma(1 + s)' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Setze $k = -s$ in $\\Gamma(k + 1)$ ein!',
          solutionExplanation: '$\\varphi(-s) = \\Gamma(1 - s)$, also $\\Gamma(s)\\Gamma(1-s) = \\dfrac{\\pi}{\\sin(\\pi s)}$!',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Einsetzen von $k = -s$ in $\\varphi(k)$ mal $\\Gamma(s)$ knackt Mellin-Integrale in einer Zeile.'],
          keyFormulasLatex: [{ label: 'Master-Formel', latex: '\\int_0^{\\infty} x^{s-1} f(x)\\,dx = \\Gamma(s)\\,\\varphi(-s)' }],
          pitfallWarning: 'Gilt nur bei konvergentem Integral und analytischem $\\varphi$ mit begrenztem Wachstum (Hardy-Bedingung).',
        },
      ],
    },
  ],

  'ex-02-feynman-trick': [
    {
      id: 'ex-02-feynman-trick--p1',
      order: 1,
      title: 'Teil 1: Parameter $\\alpha$ einführen & ableiten',
      subtitle: 'Wie die Leibniz-Regel den lästigen Nenner $\\ln(x)$ in einem Zug zerstört',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Die Leibniz-Regel (Ableiten unter dem Integral)',
          explanation:
            'Ersetzt man eine feste Zahl (z. B. $2$) durch einen Parameter $\\alpha$, entsteht eine Funktion $I(\\alpha)$. Leitet man nach $\\alpha$ ab, darf $\\dfrac{\\partial}{\\partial\\alpha}$ ins Integral hineinwandern – und weil $\\dfrac{\\partial}{\\partial\\alpha}(x^\\alpha) = x^\\alpha\\ln(x)$ ist, kürzt sich $\\ln(x)$ sofort weg!',
          formulaLatex:
            'I(\\alpha) = \\int_0^1 \\dfrac{x^\\alpha - 1}{\\ln x}\\,dx \\;\\Longrightarrow\\; I\'(\\alpha) = \\int_0^1 x^\\alpha\\,dx = \\dfrac{1}{\\alpha + 1}',
          prerequisites: ['Ableitung von $a^x$: $(x^\\alpha)\'_{\\alpha} = x^\\alpha \\ln x$'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Nach dem Parameter ableiten',
          prompt: 'Was ist $\\dfrac{\\partial}{\\partial \\alpha}\\left(\\dfrac{x^\\alpha - 1}{\\ln x}\\right)$ bei festem $x > 0$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: 'x^\\alpha' },
              { id: 'b', latex: '\\alpha\\,x^{\\alpha - 1}' },
            ],
            correctOptionId: 'a',
          },
          hint: '$x$ ist hier konstant und $\\alpha$ die Variable! Also $(x^\\alpha)\' = x^\\alpha\\ln x$.',
          solutionExplanation: '$\\dfrac{x^\\alpha \\ln x}{\\ln x} = x^\\alpha$ – der Nenner verschwindet komplett!',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['Führe $\\alpha$ so ein, dass $\\dfrac{\\partial}{\\partial\\alpha}$ genau den störenden Faktor wegkürzt!'],
          keyFormulasLatex: [{ label: 'Leibniz-Regel', latex: 'I\'(\\alpha) = \\int_a^b \\dfrac{\\partial f(x,\\alpha)}{\\partial \\alpha}\\,dx' }],
          pitfallWarning: 'Nicht verwechseln: Nach $\\alpha$ ableiten bedeutet, dass $x$ konstant bleibt!',
        },
      ],
    },
    {
      id: 'ex-02-feynman-trick--p2',
      order: 2,
      title: 'Teil 2: Rückintegrieren & Anfangswert $I(0)$',
      subtitle: 'Wie man von $I\'(\\alpha)$ zurück zu $I(\\alpha)$ kommt und die Konstante $C$ bestimmt',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Zurückintegrieren + Nullpunkt-Trick',
          explanation:
            'Aus $I\'(\\alpha) = \\dfrac{1}{\\alpha + 1}$ folgt $I(\\alpha) = \\ln(\\alpha + 1) + C$. Um $C$ zu finden, setzen wir einen leichten Wert ein (hier $\\alpha = 0$): $I(0) = \\int_0^1 0\\,dx = 0 \\implies C = 0$!',
          formulaLatex:
            'I(\\alpha) = \\ln(\\alpha + 1) + C, \\quad I(0) = 0 \\implies I(2) = \\ln(3)',
          prerequisites: ['Teil 1: $I\'(\\alpha) = \\dfrac{1}{\\alpha+1}$'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Konkreter Wert',
          prompt: 'Welchen exakten Wert hat $\\int_0^1 \\dfrac{x^4 - 1}{\\ln x}\\,dx$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\ln(5)' },
              { id: 'b', latex: '\\ln(4)' },
              { id: 'c', latex: '\\dfrac{1}{5}' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Setze $\\alpha = 4$ in $I(\\alpha) = \\ln(\\alpha + 1)$ ein!',
          solutionExplanation: '$I(4) = \\ln(4 + 1) = \\ln(5)$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Feynman hat immer 3 Schritte: (1) $I\'(\\alpha)$ lösen, (2) nach $\\alpha$ integrieren, (3) $C$ per leichtem Spezialwert (meist $\\alpha = 0$) fixieren.'],
          keyFormulasLatex: [{ label: 'Feynman-Ergebnis', latex: '\\int_0^1 \\dfrac{x^\\alpha - 1}{\\ln x}\\,dx = \\ln(\\alpha + 1)' }],
          pitfallWarning: 'Vergiss niemals die Bestimmung von $C$ – sonst fehlt oft ein ganzer konstanter Term!',
        },
      ],
    },
  ],

  'tech-nested-fubini': [
    {
      id: 'tech-nested-fubini--p1',
      order: 1,
      title: 'Teil 1: 1D $\\to$ 2D-Umschreibung (Nested Integral)',
      subtitle: 'Wie man den Faktor $\\dfrac{x^b - x^a}{\\ln x}$ als inneres Integral $\\int_a^b x^y\\,dy$ erkennt',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Einen Bruch rückwärts als Integral schreiben',
          explanation:
            'Bei festem $x \\in (0, 1)$ ist $\\dfrac{x^b - x^a}{\\ln x}$ genau der Hauptsatz angewendet auf $y \\mapsto x^y$! Damit wird aus dem 1D-Integral ein 2D-Integral über das Rechteck $[0, 1] \\times [a, b]$.',
          formulaLatex:
            '\\dfrac{x^b - x^a}{\\ln x} = \\int_a^b x^y\\,dy \\implies \\int_0^1 \\dfrac{x^b - x^a}{\\ln x}\\,dx = \\int_0^1\\!\\left(\\int_a^b x^y\\,dy\\right)dx',
          prerequisites: ['Hauptsatz in $y$'],
          animation: {
            scene: 'nested-fubini-2d',
            controls: [
              { id: 'mode', label: 'Richtung (0=dy, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 0 },
              { id: 'b', label: 'Obergrenze b', min: 2, max: 5, step: 1, defaultValue: 3 },
            ],
          },
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Nested erkennen',
          prompt: 'Welches innere Integral ergibt $\\dfrac{x^5 - x^2}{\\ln x}$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\int_2^5 x^y\\,dy' },
              { id: 'b', latex: '\\int_0^1 x^y\\,dy' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Die Exponenten $2$ und $5$ werden einfach die Grenzen für $y$!',
          solutionExplanation: '$\\left[\\dfrac{x^y}{\\ln x}\\right]_2^5 = \\dfrac{x^5 - x^2}{\\ln x}$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['Siehst du $\\dfrac{x^b - x^a}{\\ln x}$? Sofort als $\\int_a^b x^y\\,dy$ umschreiben!'],
          keyFormulasLatex: [{ label: '1D → 2D', latex: '\\dfrac{x^b - x^a}{\\ln x} = \\int_a^b x^y\\,dy' }],
          pitfallWarning: 'Achte darauf, welche Variable beim inneren Integral fest bleibt ($x$) und welche läuft ($y$)!',
        },
      ],
    },
    {
      id: 'tech-nested-fubini--p2',
      order: 2,
      title: 'Teil 2: Fubini-Tausch & das Gegenbeispiel',
      subtitle: 'Wie $dy\\,dx \\to dx\\,dy$ das Integral löst – und wann Tauschen verboten ist',
      estimatedMinutes: 4,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Tauschen von $dx$ und $dy$ (Tonelli / Fubini)',
          explanation:
            'Da $x^y \\ge 0$ auf dem Rechteck ist, erlaubt der Satz von Tonelli das Vertauschen. Das innere Integral $\\int_0^1 x^y\\,dx = \\dfrac{1}{y+1}$ ist plötzlich kinderleicht!',
          formulaLatex:
            '\\int_a^b \\!\\left(\\int_0^1 x^y\\,dx\\right) dy = \\int_a^b \\dfrac{1}{y + 1}\\,dy = \\ln\\!\\left(\\dfrac{b + 1}{a + 1}\\right)',
          prerequisites: ['Teil 1: 1D → 2D'],
          animation: {
            scene: 'nested-fubini-2d',
            controls: [
              { id: 'mode', label: 'Richtung (0=dy, 1=dx)', min: 0, max: 1, step: 1, defaultValue: 1 },
              { id: 'b', label: 'Obergrenze b', min: 2, max: 5, step: 1, defaultValue: 3 },
            ],
          },
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'edge-case',
          title: 'Wann ist Fubini verboten?',
          prompt: 'Welche Bedingung garantiert, dass man $dx$ und $dy$ sicher vertauschen darf?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', text: '$f(x, y) \\ge 0$ (Tonelli) ODER $\\iint |f(x, y)|\\,dx\\,dy < \\infty$ (Fubini)' },
              { id: 'b', text: 'Man darf zwei Integrale immer vertauschen' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Denke an das Gegenbeispiel $\\dfrac{x^2 - y^2}{(x^2+y^2)^2}$ auf $[0,1]^2$!',
          solutionExplanation: 'Bei wechselndem Vorzeichen und unendlicher Betragsfläche liefert $dx\\,dy$ ein anderes Ergebnis als $dy\\,dx$!',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Erst $f \\ge 0$ oder $\\iint |f| < \\infty$ prüfen, dann $dx \\leftrightarrow dy$ tauschen!'],
          keyFormulasLatex: [{ label: 'Ergebnis', latex: '\\int_0^1 \\dfrac{x^b - x^a}{\\ln x}\\,dx = \\ln\\!\\left(\\dfrac{b+1}{a+1}\\right)' }],
          pitfallWarning: 'Bei Singularitäten mit Vorzeichenwechsel niemals blind tauschen!',
        },
      ],
    },
  ],

  'tech-queens-lobachevsky': [
    {
      id: 'tech-queens-lobachevsky--p1',
      order: 1,
      title: 'Teil 1: Queen’s Property (Intervall halbieren)',
      subtitle: 'Wie man ein symmetrisches Integral über $[0, 2a]$ in der Mitte zusammenfaltet',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Die Falt-Regel (Queen’s Property)',
          explanation:
            'Spaltet man $[0, 2a]$ in $[0, a]$ und $[a, 2a]$ und spiegelt die rechte Hälfte per $u = 2a - x$ auf $[0, a]$ zurück, entsteht $\\int_0^a (f(x) + f(2a-x))\\,dx$. Bei Symmetrie $f(2a-x) = f(x)$ verdoppelt sich einfach das halbe Integral!',
          formulaLatex:
            '\\int_0^{2a} f(x)\\,dx = \\int_0^a \\bigl(f(x) + f(2a - x)\\bigr)\\,dx',
          prerequisites: ['King’s Property'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Symmetrie erkennen',
          prompt: 'Weil $\\sin(\\pi - x) = \\sin(x)$ gilt, vereinfacht sich $\\int_0^{\\pi} \\ln(\\sin x)\\,dx$ zu:',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '2\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx' },
              { id: 'b', latex: '0' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Setze $2a = \\pi$ (also $a = \\dfrac{\\pi}{2}$) in Queen’s Property ein!',
          solutionExplanation: 'Da beide Hälften identisch sind, ist das Integral über $[0, \\pi]$ genau doppelt so groß wie über $[0, \\frac{\\pi}{2}]$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['Symmetrie zur Mitte ($f(2a-x)=f(x)$) $\\implies \\int_0^{2a} = 2\\int_0^a$; Antisymmetrie $\\implies 0$.'],
          keyFormulasLatex: [{ label: 'Queen’s Property', latex: '\\int_0^{2a} f(x)\\,dx = \\int_0^a \\bigl(f(x)+f(2a-x)\\bigr)\\,dx' }],
          pitfallWarning: 'Nicht mit King’s Property verwechseln: Queen halbiert das Intervall auf $[0, a]$!',
        },
      ],
    },
    {
      id: 'tech-queens-lobachevsky--p2',
      order: 2,
      title: 'Teil 2: Eulers $\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx$',
      subtitle: 'King + Doppelwinkel + Queen erzeugen die magische Gleichung $2I = I - \\dfrac{\\pi}{2}\\ln(2)$',
      estimatedMinutes: 4,
      cards: [
        {
          id: 'd1',
          type: 'derivation',
          title: 'Eulers 3-Zeilen-Geniestreich',
          goalLatex: 'I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)',
          intro: 'Wir addieren $I$ und sein King-Spiegelbild und wenden Queen’s Property an.',
          steps: [
            {
              id: 's1',
              title: 'King’s Property & Doppelwinkel',
              formulaLatex: '2I = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x\\cos x)\\,dx = \\int_0^{\\frac{\\pi}{2}} \\ln(\\sin 2x)\\,dx - \\dfrac{\\pi}{2}\\ln(2)',
              ruleTag: 'King + $\\sin 2x$',
              whyDetail: '$\\sin x\\cos x = \\dfrac{\\sin 2x}{2}$ und $\\ln(A/2) = \\ln A - \\ln 2$.',
            },
            {
              id: 's2',
              title: '$u = 2x$ und Queen’s Property aus Teil 1',
              formulaLatex: '\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin 2x)\\,dx = \\dfrac{1}{2}\\int_0^{\\pi} \\ln(\\sin u)\\,du = \\dfrac{1}{2}\\cdot 2I = I',
              ruleTag: 'Queen’s Property',
              whyDetail: 'Aus Teil 1 wissen wir $\\int_0^\\pi = 2\\int_0^{\\pi/2} = 2I$. Damit steht rechts wieder exakt $I$!',
            },
            {
              id: 's3',
              title: 'Nach $I$ auflösen',
              formulaLatex: '2I = I - \\dfrac{\\pi}{2}\\ln(2) \\implies I = -\\dfrac{\\pi}{2}\\ln(2)',
              ruleTag: 'Abschluss',
              whyDetail: 'Einmal $I$ subtrahieren – fertig!',
            },
          ],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Folgerung',
          prompt: 'Was ist $\\int_0^{\\frac{\\pi}{2}} \\ln(\\cos x)\\,dx$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '-\\dfrac{\\pi}{2}\\ln(2)' },
              { id: 'b', latex: '+\\dfrac{\\pi}{2}\\ln(2)' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Per King’s Property ist es exakt gleich $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx$!',
          solutionExplanation: 'Beide Integrale haben denselben Wert $-\\dfrac{\\pi}{2}\\ln(2)$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Selbstähnliche Gleichung $2I = I - \\dfrac{\\pi}{2}\\ln 2$ ist der Klassiker für $\\ln(\\sin x)$.'],
          keyFormulasLatex: [{ label: 'Euler', latex: '\\int_0^{\\frac{\\pi}{2}} \\ln(\\sin x)\\,dx = -\\dfrac{\\pi}{2}\\ln(2)' }],
          pitfallWarning: 'Vor dem Auflösen von $2I = I + c$ immer sicherstellen, dass $I$ endlich konvergiert!',
        },
      ],
    },
  ],

  'tech-glasser-master': [
    {
      id: 'tech-glasser-master--p1',
      order: 1,
      title: 'Teil 1: Glasser’s Master Theorem anwenden',
      subtitle: 'Warum $x - \\dfrac{a}{x}$ über $(-\\infty, \\infty)$ einfach zu $u$ kollabiert',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Die Glasser-Invarianz ($a > 0$)',
          explanation:
            'In jedem konvergenten Integral über ganz $\\mathbb{R}$ darfst du den Ausdruck $x - \\dfrac{a}{x}$ (mit $a > 0$) direkt durch eine einfache Variable $u$ ersetzen!',
          formulaLatex:
            '\\int_{-\\infty}^{\\infty} f\\!\\left(x - \\dfrac{a}{x}\\right)dx = \\int_{-\\infty}^{\\infty} f(u)\\,du \\qquad (a > 0)',
          prerequisites: ['Uneigentliche Integrale über $(-\\infty, \\infty)$'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'calculation',
          title: 'Sofort-Anwendung',
          prompt: 'Berechne $\\int_{-\\infty}^{\\infty} \\dfrac{1}{1 + \\left(x - \\frac{7}{x}\\right)^2}\\,dx$.',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', latex: '\\pi' },
              { id: 'b', latex: '7\\pi' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Ersetze $x - \\dfrac{7}{x}$ durch $u$ und berechne $\\int_{-\\infty}^{\\infty} \\dfrac{du}{1+u^2}$!',
          solutionExplanation: '$\\Big[\\arctan u\\Big]_{-\\infty}^{\\infty} = \\dfrac{\\pi}{2} - \\left(-\\dfrac{\\pi}{2}\\right) = \\pi$.',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 1',
          keyTakeaways: ['Bei $(-\\infty, \\infty)$ und $x - \\dfrac{a}{x}$ ($a > 0$): sofort auf $u$ kollabieren!'],
          keyFormulasLatex: [{ label: 'Glasser', latex: '\\int_{-\\infty}^{\\infty} f\\!\\left(x - \\dfrac{a}{x}\\right)dx = \\int_{-\\infty}^{\\infty} f(u)\\,du' }],
          pitfallWarning: 'Gilt nur für das gesamte Intervall $(-\\infty, \\infty)$ (bzw. halbieren bei geradem $f$ auf $(0, \\infty)$)!',
        },
      ],
    },
    {
      id: 'tech-glasser-master--p2',
      order: 2,
      title: 'Teil 2: Der 2-Äste-Beweis & die Plus-Falle',
      subtitle: 'Warum sich die Wurzeln wegheben – und warum $x + \\dfrac{a}{x}$ NICHT funktioniert',
      estimatedMinutes: 3,
      cards: [
        {
          id: 'c1',
          type: 'concept',
          conceptIndex: 1,
          title: 'Warum die beiden Äste zusammen genau $1$ ergeben',
          explanation:
            'Löst man $u = x - \\dfrac{a}{x}$ auf, erhält man $x_{1,2}(u) = \\dfrac{u \\pm \\sqrt{u^2 + 4a}}{2}$. Addiert man ihre Ableitungen $\\dfrac{dx_1}{du} + \\dfrac{dx_2}{du}$, heben sich die Wurzelbrüche exakt auf – es bleibt $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$!',
          formulaLatex:
            '\\dfrac{dx_1}{du} + \\dfrac{dx_2}{du} = \\left(\\dfrac{1}{2} + \\dfrac{u}{2\\sqrt{u^2+4a}}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{u}{2\\sqrt{u^2+4a}}\\right) = 1',
          prerequisites: ['Teil 1: Glasser-Regel'],
        },
        {
          id: 'e1',
          type: 'exercise',
          category: 'edge-case',
          title: 'Die Plus-Zeichen-Falle',
          prompt: 'Warum scheitert Glasser bei $x + \\dfrac{1}{x}$?',
          interaction: {
            kind: 'multiple-choice',
            options: [
              { id: 'a', text: 'Weil $\\left|x + \\dfrac{1}{x}\\right| \\ge 2$ gilt – das ganze Intervall $(-2, 2)$ fehlt im Wertebereich!' },
              { id: 'b', text: 'Weil $x + \\dfrac{1}{x}$ nicht differenzierbar ist' },
            ],
            correctOptionId: 'a',
          },
          hint: 'Kann $x + \\dfrac{1}{x}$ jemals gleich $0$ oder $1$ sein?',
          solutionExplanation: 'Bei $x + \\dfrac{a}{x}$ entsteht eine Lücke $(-2\\sqrt{a}, 2\\sqrt{a})$ – deshalb ist das Integral dort strikt kleiner!',
        },
        {
          id: 's1',
          type: 'summary',
          title: 'Merksatz Teil 2',
          keyTakeaways: ['Zwei Äste $(-\\infty, 0)$ und $(0, \\infty)$ ergänzen sich im Differential exakt zu $1$.'],
          keyFormulasLatex: [{ label: 'Bedingung', latex: 'a > 0 \\text{ (Minuszeichen in } x - \\dfrac{a}{x}\\text{!)}' }],
          pitfallWarning: 'Niemals bei $x + \\dfrac{a}{x}$ anwenden!',
        },
      ],
    },
  ],
};

/** Wandelt eine Sub-Lektion in ein abspielbares Lesson-Objekt für LessonPlayerPage um */
export function subLessonToLesson(parent: Lesson, sub: SubLesson): Lesson {
  return {
    ...parent,
    id: sub.id,
    title: `${parent.title} · ${sub.title}`,
    subtitle: sub.subtitle,
    estimatedMinutes: sub.estimatedMinutes,
    cards: sub.cards,
    subLessons: undefined,
  };
}
