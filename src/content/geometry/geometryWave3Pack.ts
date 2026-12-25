import type { Lesson } from '@/types/lesson';

export const GEOMETRY_WAVE3_LESSONS: Lesson[] = [
  // =========================================================================
  // 8. SATZ VON STEWART
  // =========================================================================
  {
    id: 'geo-08-stewart',
    courseId: 'geometry',
    moduleId: 'geo-m3-master',
    order: 8,
    title: 'Satz von Stewart',
    subtitle: 'Die Master-Formel b²m + c²n = a(d² + mn) für jede beliebige Ecktransversale',
    estimatedMinutes: 6,
    concepts: ['Nebenwinkel-Kosinussatz', 'Apollonios-Spezialfall (Seitenhalbierende)'],
    keywords: ['Stewart', 'Apollonios', 'Ecktransversale', 'Kosinussatz', 'Seitenhalbierende'],
    cards: [
      {
        id: 'geo-stew-problem',
        type: 'problem',
        badge: 'Universal-Werkzeug',
        title: 'Wie lang ist eine beliebige Strecke quer durchs Dreieck?',
        story:
          'Ziehe den Punkt $D$ auf der Grundseite $BC$ hin und her. Er teilt die Seite $a$ in $m$ und $n$, und die Ceviane $AD$ hat die Länge $d$.',
        question:
          'Wie berechnet man die Länge $d$ direkt aus den Seiten $a, b, c$ und der Teilung $m, n$ — ganz ohne Winkel oder Höhen zu kennen?',
        animation: {
          scene: 'geo-stewart-cevian',
          controls: [
            { id: 't', label: 'Teilung D auf BC', min: 0.12, max: 0.88, step: 0.02, defaultValue: 0.42 },
          ],
        },
      },
      {
        id: 'geo-stew-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Stewart (1746)',
        explanation:
          'Teilt ein Punkt $D$ auf $BC$ die Seite $a = m + n$ in die Abschnitte $m = BD$ und $n = DC$, so erfüllt die Ecktransversale $d = AD$ exakt die Identität (*Merkspruch: „man + dad = bmb + cnc“*):',
        formulaLatex: 'b^2\\cdot m + c^2\\cdot n = a\\cdot(d^2 + m\\cdot n)',
        prerequisites: ['Kosinussatz'],
        sideCards: [
          {
            id: 'geo-stew-apollonios',
            tabLabel: 'Apollonios',
            kind: 'deep-dive',
            title: 'Satz des Apollonios (Seitenhalbierende) in 2 Sekunden',
            body: 'Liegt $D$ exakt in der Mitte ($m = n = \\dfrac{a}{2}$), teilt man Stewart durch $\\dfrac{a}{2}$ und erhält direkt die berühmte **Apollonios-Formel** für die Länge der Seitenhalbierenden $s_a$:',
            formulaLatex: 'b^2 + c^2 = 2\\cdot s_a^2 + \\dfrac{1}{2}\\cdot a^2',
          },
        ],
      },
      {
        id: 'geo-stew-derivation',
        type: 'derivation',
        title: 'Beweis über zwei Kosinussätze',
        goalLatex: 'b^2 m + c^2 n = a(d^2 + mn)',
        intro:
          'An Punkt $D$ stoßen die Nebenwinkel $\\theta$ und $180^\\circ - \\theta$ aneinander — und weil $\\cos(180^\\circ - \\theta) = -\\cos\\theta$ gilt, können wir den unbekannten Winkel komplett eliminieren!',
        steps: [
          {
            id: 'geo-stew-s0',
            title: 'Kosinussatz links (△ABD) und rechts (△ACD)',
            formulaLatex: 'c^2 = d^2 + m^2 - 2 d m\\cos(180^\\circ - \\theta), \\qquad b^2 = d^2 + n^2 - 2 d n\\cos\\theta',
            ruleTag: 'Kosinussatz',
            whyDetail:
              'Mit $\\cos(180^\\circ - \\theta) = -\\cos\\theta$ wird die linke Gleichung zu $c^2 = d^2 + m^2 + 2 d m\\cos\\theta$ — exakt entgegengesetztes Vorzeichen!',
            highlightAction: 'expand',
            animation: { scene: 'geo-stewart-cevian', params: { stage: 0 } },
          },
          {
            id: 'geo-stew-s1',
            title: 'Kreuzweise mit n und m multiplizieren',
            formulaLatex: 'c^2 n = d^2 n + m^2 n + 2 d m n\\cos\\theta, \\qquad b^2 m = d^2 m + n^2 m - 2 d m n\\cos\\theta',
            ruleTag: 'Distributivgesetz',
            whyDetail:
              'Multiplizieren wir die erste Gleichung mit $n$ und die zweite mit $m$, entsteht in beiden Gleichungen der exakt gleiche Mischterm $\\pm 2 d m n\\cos\\theta$.',
            highlightAction: 'factor',
            checkpoint: {
              prompt: 'Was passiert, wenn wir die beiden neuen Gleichungen jetzt **addieren**?',
              options: [
                { id: 'elim', labelText: '+2dmn·cos θ und −2dmn·cos θ heben sich exakt zu 0 weg!' },
                { id: 'double', labelText: 'Sie verdoppeln sich zu 4dmn·cos θ.' },
              ],
              correctOptionId: 'elim',
              explanation: 'Genau! Der unbekannte Winkel $\\theta$ verschwindet spurlos aus der Gleichung.',
            },
            animation: { scene: 'geo-stewart-cevian', params: { stage: 1 } },
          },
          {
            id: 'geo-stew-s2',
            title: 'Addieren & a = m + n ausklammern',
            formulaLatex: 'b^2 m + c^2 n = d^2(m + n) + mn(m + n) = a\\cdot(d^2 + m\\cdot n)',
            ruleTag: 'Kürzen',
            whyDetail:
              'Sowohl bei $d^2$ als auch bei $mn$ lässt sich $(m + n) = a$ ausklammern — damit steht der Satz von Stewart fertig da!',
            highlightAction: 'cancel',
            animation: { scene: 'geo-stewart-cevian', params: { stage: 2 } },
          },
        ],
      },
      {
        id: 'geo-stew-resolution',
        type: 'resolution',
        title: 'Auflösung: Winkel weg, Länge da',
        recapProblem: 'Wie findet man jede Cevianenlänge $d$ ohne Winkel?',
        solutionStepsLatex: [
          'b^2 m + c^2 n = a(d^2 + mn)',
          'd = \\sqrt{\\dfrac{b^2 m + c^2 n}{a} - m\\cdot n}',
        ],
        finalAnswer: 'Durch gewichtetes Addieren der beiden Nebenwinkel-Kosinussätze fällt $\\cos\\theta$ exakt heraus.',
        takeaway: 'Stewart ist das Schweizer Taschenmesser für Längen im Dreieck (inkl. Apollonios & Winkelhalbierendenlänge)!',
        animation: { scene: 'geo-stewart-cevian', params: { stage: 2 } },
      },
      {
        id: 'geo-stew-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Seitenhalbierende per Stewart',
        prompt: 'Ein Dreieck hat die Seiten $a = 6$, $b = 5$, $c = 7$. Wie lang ist die Seitenhalbierende $d$ auf $a$ ($m = n = 3$)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'sq28', latex: '\\sqrt{28} = 2\\sqrt{7}' },
            { id: 'sq37', latex: '\\sqrt{37}' },
            { id: '5', latex: '5' },
          ],
          correctOptionId: 'sq28',
        },
        hint: '$25\\cdot 3 + 49\\cdot 3 = 6(d^2 + 9) \\implies 74\\cdot 3 = 6(d^2 + 9) \\implies 37 = d^2 + 9$.',
        solutionExplanation: '$d^2 = 37 - 9 = 28 \\implies d = \\sqrt{28} = 2\\sqrt{7}$.',
      },
      {
        id: 'geo-stew-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Gleichschenkliges Dreieck (b = c)',
        prompt: 'Vereinfache Stewart für ein gleichschenkliges Dreieck ($b = c$): Was wird aus $d^2$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ok', latex: 'd^2 = b^2 - m\\cdot n' },
            { id: 'w1', latex: 'd^2 = b^2 + m\\cdot n' },
          ],
          correctOptionId: 'ok',
        },
        hint: 'Links steht $b^2(m + n) = b^2 a$. Teile durch $a$!',
        solutionExplanation: '$b^2 a = a(d^2 + mn) \\implies d^2 = b^2 - mn$. (Für $m=n$ ist das direkt der Satz des Pythagoras!)',
      },
      {
        id: 'geo-stew-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Punkt D außerhalb der Strecke BC',
        prompt: 'Gilt Stewart auch, wenn $D$ auf der **Verlängerung** von $BC$ liegt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'yes', text: 'Ja! Wenn man m, n und a mit gerichteten Vorzeichen (a + m + n = 0) einsetzt.' },
            { id: 'no', text: 'Nein, außerhalb existiert keine Formel.' },
          ],
          correctOptionId: 'yes',
        },
        hint: 'Die gerichtete Form lautet $b^2 m + c^2 n + a d^2 + a m n = 0$ (mit $m + n + a = 0$).',
        solutionExplanation: 'Mit gerichteten Strecken bleibt die Kosinussatz-Elimination identisch gültig!',
      },
      {
        id: 'geo-stew-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Stewart',
        keyTakeaways: [
          'Für jede Ecktransversale $d$ mit $a = m + n$ gilt $b^2 m + c^2 n = a(d^2 + mn)$.',
          'Der Beweis eliminiert $\\cos\\theta$ durch Addition zweier gewichteter Kosinussätze.',
        ],
        keyFormulasLatex: [
          { label: 'Stewart', latex: 'b^2 m + c^2 n = a(d^2 + mn)' },
          { label: 'Apollonios (m = n)', latex: 'b^2 + c^2 = 2 s_a^2 + \\dfrac{1}{2}a^2' },
        ],
        pitfallWarning:
          'Achte auf die **Überkreuz-Zuordnung**: Seite $b$ (rechts) wird mit dem **gegenüberliegenden** Abschnitt $m$ (links) multipliziert, und $c$ (links) mit $n$ (rechts)!',
      },
    ],
  },

  // =========================================================================
  // 9. SIMSON-GERADE
  // =========================================================================
  {
    id: 'geo-09-simson',
    courseId: 'geometry',
    moduleId: 'geo-m3-master',
    order: 9,
    title: 'Simson-Gerade',
    subtitle: 'Warum die drei Lotfußpunkte genau dann auf einer Geraden liegen, wenn P auf dem Umkreis ist',
    estimatedMinutes: 6,
    concepts: ['Thales-Sehnenvierecke an Lotfußpunkten', 'Umkreis-Charakterisierung'],
    keywords: ['Simson-Gerade', 'Wallace-Simson', 'Umkreis', 'Sehnenviereck', 'Lotfußpunkt'],
    cards: [
      {
        id: 'geo-sim-problem',
        type: 'problem',
        badge: 'Umkreis-Detektor',
        title: 'Drei Lote in perfekter Linie',
        story:
          'Ziehe Punkt $P$ entlang des Umkreises von $\\triangle ABC$. Wir fällen die drei Lote von $P$ auf alle drei (verlängerten) Dreiecksseiten → Fußpunkte $X, Y, Z$.',
        question:
          'Warum bilden die drei Lotfußpunkte $X, Y, Z$ immer eine exakte gerade Linie (die **Simson-Gerade**) — aber nur dann, wenn $P$ auf dem Umkreis liegt?',
        animation: {
          scene: 'geo-simson-line',
          controls: [
            { id: 'angP', label: 'Position P auf Umkreis', min: 0, max: 6.28, step: 0.08, defaultValue: 0.72 },
          ],
        },
      },
      {
        id: 'geo-sim-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Satz von Wallace–Simson',
        explanation:
          'Die drei Fußpunkte $X, Y, Z$ der Lote von einem Punkt $P$ auf die drei Seitengeraden eines Dreiecks $ABC$ sind **genau dann kollinear**, wenn $P$ auf dem **Umkreis** von $\\triangle ABC$ liegt.',
        formulaLatex: 'X, Y, Z \\text{ kollinear} \\iff P \\in \\text{Umkreis}(\\triangle ABC)',
        prerequisites: ['Sehnenviereck', 'Umfangswinkelsatz'],
      },
      {
        id: 'geo-sim-derivation',
        type: 'derivation',
        title: 'Winkeljagd über 3 Sehnenvierecke',
        goalLatex: '\\angle PXY + \\angle PXZ = 180^\\circ \\;(\\text{bzw. } \\angle YXC = \\angle ZXB)',
        intro:
          'Da bei $X, Y, Z$ rechte Winkel ($90^\\circ$) liegen, liefert der Satz des Thales uns **zwei versteckte Hilfs-Sehnenvierecke**!',
        steps: [
          {
            id: 'geo-sim-s0',
            title: 'Zwei Thales-Sehnenvierecke entdecken',
            formulaLatex: '\\angle PXC = \\angle PYC = 90^\\circ \\implies PXCY \\text{ Sehnenviereck}; \\quad \\angle PXB = \\angle PZB = 90^\\circ \\implies PXBZ \\text{ Sehnenviereck}',
            ruleTag: 'Sehnenviereck',
            whyDetail:
              'Über dem Durchmesser $PC$ liegen sowohl $X$ als auch $Y$ auf dem Thaleskreis → $PXCY$ ist ein Sehnenviereck! Genauso liegen $X$ und $Z$ auf dem Thaleskreis über $PB$ → $PXBZ$ ist ein Sehnenviereck!',
            highlightAction: 'expand',
            animation: { scene: 'geo-simson-line', params: { stage: 0 } },
          },
          {
            id: 'geo-sim-s1',
            title: 'Winkel über die zwei Thaleskreise transportieren',
            formulaLatex: '\\angle YXC = \\angle YPC \\quad\\text{und}\\quad \\angle ZXB = \\angle ZPB',
            ruleTag: 'Umfangswinkelsatz',
            whyDetail:
              'Im Sehnenviereck $PXCY$ sind $\\angle YXC$ und $\\angle YPC$ Umfangswinkel über $YC$. Analog gilt in $PXBZ$: $\\angle ZXB = \\angle ZPB$.',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Wo nutzen wir jetzt die entscheidende Voraussetzung, dass $P$ auf dem **Umkreis** von $\\triangle ABC$ liegt?',
              options: [
                { id: 'abpc', labelText: 'Dann ist ABPC ein Sehnenviereck → ∠PAC = ∠PBC (und Gegenwinkel = 180°), was ∠YPC = ∠ZPB erzwingt!' },
                { id: 'eq', labelText: 'Dann sind alle drei Lote gleich lang.' },
              ],
              correctOptionId: 'abpc',
              explanation:
                'Volltreffer! Erst das große Sehnenviereck $ABPC$ koppelt die beiden kleinen Thales-Sehnenvierecke über $\\angle YPC = \\angle ZPB$!',
            },
            animation: { scene: 'geo-simson-line', params: { stage: 1 } },
          },
          {
            id: 'geo-sim-s2',
            title: 'Scheitelwinkel-Gleichheit → X, Y, Z auf einer Geraden!',
            formulaLatex: '\\angle YXC = \\angle YPC = \\angle ZPB = \\angle ZXB \\;\\Longrightarrow\\; X, Y, Z \\text{ kollinear!}',
            ruleTag: 'Scheitelwinkel',
            whyDetail:
              'Da $B, X, C$ auf einer Geraden liegen und die Winkel $\\angle YXC$ und $\\angle ZXB$ auf gegenüberliegenden Seiten gleich groß sind, bilden $Y, X, Z$ eine einzige gerade Linie!',
            highlightAction: 'cancel',
            animation: { scene: 'geo-simson-line', params: { stage: 2 } },
          },
        ],
      },
      {
        id: 'geo-sim-resolution',
        type: 'resolution',
        title: 'Auflösung: Drei Kreise erzwingen eine Gerade',
        recapProblem: 'Warum liegen $X, Y, Z$ genau auf dem Umkreis in einer Linie?',
        solutionStepsLatex: [
          'PXCY,\\; PXBZ \\text{ (Thales)} + ABPC \\text{ (Umkreis)} \\implies \\angle YXC = \\angle ZXB',
        ],
        finalAnswer: 'Die beiden $90^\\circ$-Thaleskreise übertragen die Umkreis-Winkelbedingung direkt auf die Scheitelwinkel bei $X$.',
        takeaway: 'Wenn in einem Beweis zwei rechte Winkel über derselben Strecke auftauchen: Sofort Sehnenviereck rufen!',
        animation: { scene: 'geo-simson-line' },
      },
      {
        id: 'geo-sim-ex-1',
        type: 'exercise',
        category: 'visual',
        title: 'Spezialfall: P = Ecke A',
        prompt: 'Was ist die Simson-Gerade, wenn $P$ direkt auf der Dreiecksecke $A$ liegt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'alt', text: 'Die Höhe h_a durch A auf die Grundseite BC!' },
            { id: 'side', text: 'Die Grundseite BC.' },
          ],
          correctOptionId: 'alt',
        },
        hint: 'Die Lote von $A$ auf $AB$ und $AC$ fallen direkt auf $A$ selbst ($Y = Z = A$), und das Lot auf $BC$ ist der Höhenfußpunkt $X$.',
        solutionExplanation: 'Die Gerade durch $A$ und den Höhenfußpunkt $X$ ist exakt die Höhe $h_a$!',
      },
      {
        id: 'geo-sim-ex-2',
        type: 'exercise',
        category: 'calculation',
        title: 'Wie viele Sehnenvierecke trägt der Beweis?',
        prompt: 'Welche drei Sehnenvierecke verknüpfen wir im Beweis der Simson-Geraden?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '3', text: 'Zwei Thales-Sehnenvierecke (aus den 90°-Loten) + das große Umkreis-Viereck ABPC.' },
            { id: '1', text: 'Nur ein einziges Rechteck.' },
          ],
          correctOptionId: '3',
        },
        hint: 'Jedes Paar aus zwei rechten Winkeln liefert einen Thaleskreis.',
        solutionExplanation: 'Genau diese 3 Sehnenvierecke bilden die perfekte Brücke für die Winkeljagd.',
      },
      {
        id: 'geo-sim-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: P außerhalb des Umkreises',
        prompt: 'Ziehen wir $P$ vom Umkreis weg (rote Grafik). Was gilt dann für das Fußpunktdreieck $\\triangle XYZ$?',
        animation: { scene: 'geo-simson-line', params: { offCircleScale: 1.32 } },
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'pos', text: 'X, Y, Z sind nicht mehr kollinear — ihre Fläche ist proportional zu |d² − R²| (Potenz von P!).' },
            { id: 'still', text: 'X, Y, Z bleiben trotzdem kollinear.' },
          ],
          correctOptionId: 'pos',
        },
        hint: 'Die Fläche von $\\triangle XYZ$ ist tatsächlich exakt $A_{\\triangle XYZ} = \\dfrac{|d^2 - R^2|}{4 R^2}\\cdot A_{\\triangle ABC}$!',
        solutionExplanation: 'Genau dann, wenn $d = R$ (also $P$ auf dem Umkreis liegt), verschwindet die Fläche $|d^2 - R^2| = 0$ → Simson-Gerade!',
      },
      {
        id: 'geo-sim-summary',
        type: 'summary',
        title: 'Merksatz: Simson-Gerade',
        keyTakeaways: [
          'Die Lotfußpunkte $X, Y, Z$ von $P$ liegen genau dann auf einer Geraden, wenn $P$ auf dem Umkreis von $\\triangle ABC$ liegt.',
          'Der Beweis kombiniert zwei $90^\\circ$-Thales-Sehnenvierecke mit dem Umkreis-Sehnenviereck.',
        ],
        keyFormulasLatex: [
          { label: 'Simson-Kriterium', latex: 'X, Y, Z \\text{ kollinear} \\iff P \\in \\text{Umkreis}(\\triangle ABC)' },
        ],
        pitfallWarning:
          'Die Lote werden auf die **unendlichen Seitengeraden** gefällt — mindestens ein Lotfußpunkt liegt dabei immer außerhalb der eigentlichen Dreiecksseite!',
      },
    ],
  },

  // =========================================================================
  // 10. SATZ VON PICK
  // =========================================================================
  {
    id: 'geo-10-pick',
    courseId: 'geometry',
    moduleId: 'geo-m3-master',
    order: 10,
    title: 'Satz von Pick',
    subtitle: 'Warum man die Fläche jedes Gitterpolygons allein durch Punkte-Zählen bestimmen kann',
    estimatedMinutes: 6,
    concepts: ['Gitterpunkte (I innen, B Rand)', 'Additivität & Elementardreiecke (Fläche ½)'],
    keywords: ['Satz von Pick', 'Gitterpolygon', 'Triangulierung', 'Euler-Formel', 'Fläche'],
    cards: [
      {
        id: 'geo-pick-problem',
        type: 'problem',
        badge: 'Diskrete Geometrie',
        title: 'Fläche messen — ohne Lineal, nur durch Zählen!',
        story:
          'Ziehe die orange Ecke $P$ von Gitterpunkt zu Gitterpunkt. Die App zählt live alle **grünen inneren Punkte ($I$)** und alle **blauen Randpunkte ($B$)**.',
        question:
          'Warum ergibt $I + \\dfrac{B}{2} - 1$ für **jedes** beliebige einfache Gitterpolygon immer exakt den Flächeninhalt $A$?',
        animation: {
          scene: 'geo-pick-lattice',
          controls: [
            { id: 'px', label: 'Ecke P (x)', min: 2, max: 6, step: 1, defaultValue: 4 },
            { id: 'py', label: 'Ecke P (y)', min: 2, max: 4, step: 1, defaultValue: 4 },
          ],
        },
      },
      {
        id: 'geo-pick-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Pick (1899)',
        explanation:
          'Für jedes einfache Polygon ohne Löcher, dessen Ecken auf ganzzahligen Gitterpunkten $\\mathbb{Z}^2$ liegen, gilt mit $I$ inneren und $B$ Rand-Gitterpunkten:',
        formulaLatex: 'A = I + \\dfrac{B}{2} - 1',
        prerequisites: ['Flächen-Additivität'],
        sideCards: [
          {
            id: 'geo-pick-det',
            tabLabel: 'Determinanten-Brücke',
            kind: 'deep-dive',
            title: 'Warum jedes Elementardreieck Fläche ½ hat',
            body: 'Ein Gitterdreieck ohne weitere Gitterpunkte innen oder auf dem Rand ($I=0, B=3$) wird von zwei Vektoren $\\vec{u}, \\vec{v} \\in \\mathbb{Z}^2$ aufgespannt. Weil sein Parallelogramm keine inneren Gitterpunkte enthält, erzeugen $\\vec{u}, \\vec{v}$ das gesamte Gitter $\\mathbb{Z}^2$ → $|\\det(\\vec{u}, \\vec{v})| = 1$ → Dreiecksfläche $= \\dfrac{1}{2}|\\det| = \\dfrac{1}{2}$!',
            formulaLatex: 'A_{\\text{elem}} = \\dfrac{1}{2}\\cdot|\\det(\\vec{u}, \\vec{v})| = \\dfrac{1}{2}',
          },
        ],
      },
      {
        id: 'geo-pick-derivation',
        type: 'derivation',
        title: 'Beweis über Additivität & Elementardreiecke',
        goalLatex: 'P(G) := I + \\dfrac{B}{2} - 1 = A(G)',
        intro:
          'Wir definieren die Pick-Zahl $P(G) = I + \\dfrac{B}{2} - 1$, zeigen dass sie sich beim Zusammenkleben zweier Polygone exakt **addiert**, und prüfen das kleinste Atom: ein Elementardreieck!',
        steps: [
          {
            id: 'geo-pick-s0',
            title: 'Additivität beim Zusammenkleben an einer gemeinsamen Kante',
            formulaLatex: 'I = I_1 + I_2 + (k - 2), \\qquad B = B_1 + B_2 - 2k + 2',
            ruleTag: 'Flächen-Additivität',
            whyDetail:
              'Kleben wir zwei Polygone $G_1, G_2$ entlang einer Kante mit $k$ Gitterpunkten zusammen, wandern die $(k-2)$ inneren Kantenpunkte vom Rand ins Innere, während die 2 Endpunkte auf dem Rand bleiben (nur noch einfach statt doppelt gezählt).',
            highlightAction: 'expand',
            animation: { scene: 'geo-pick-lattice', params: { stage: 0 } },
          },
          {
            id: 'geo-pick-s1',
            title: 'Pick-Zahl addiert sich exakt wie Fläche!',
            formulaLatex: 'P(G_1 \\cup G_2) = \\big(I_1 + I_2 + k - 2\\big) + \\dfrac{B_1 + B_2 - 2k + 2}{2} - 1 = P(G_1) + P(G_2)',
            ruleTag: 'Kürzen',
            whyDetail:
              'Das $+k$ aus dem Inneren und das $-\\dfrac{2k}{2} = -k$ vom Rand heben sich exakt weg, und $-2 + 1 - 1 = -2 = (-1) + (-1)$ verteilt sich sauber auf $P(G_1) + P(G_2)$!',
            highlightAction: 'cancel',
            checkpoint: {
              prompt: 'Welchen Wert hat die Pick-Zahl $P(\\triangle) = I + \\dfrac{B}{2} - 1$ für ein **Elementardreieck** ($I = 0$, $B = 3$)?',
              options: [
                { id: 'half', labelLatex: '0 + \\dfrac{3}{2} - 1 = \\dfrac{1}{2} = A_{\\text{elem}}' },
                { id: 'one', labelLatex: '1' },
              ],
              correctOptionId: 'half',
              explanation: 'Exakt $\\dfrac{1}{2}$ — genau die Fläche jedes Elementardreiecks!',
            },
            animation: { scene: 'geo-pick-lattice', params: { stage: 1 } },
          },
          {
            id: 'geo-pick-s2',
            title: 'Zerlegung jedes Polygons in Elementardreiecke',
            formulaLatex: 'A(G) = \\sum_{j=1}^{m} A(\\triangle_j) = \\sum_{j=1}^{m} P(\\triangle_j) = P(G) = I + \\dfrac{B}{2} - 1',
            ruleTag: 'Triangulierung',
            whyDetail:
              'Jedes einfache Gitterpolygon lässt sich vollständig in Elementardreiecke ($I=0, B=3$) zerlegen. Da sowohl $A$ als auch $P$ additiv sind und auf jedem Elementardreieck übereinstimmen, gilt $A = P$ für alle Gitterpolygone!',
            highlightAction: 'substitute',
            animation: { scene: 'geo-pick-lattice', params: { stage: 2 } },
          },
        ],
      },
      {
        id: 'geo-pick-resolution',
        type: 'resolution',
        title: 'Auflösung: Jeder Punkt trägt exakt 1 Flächeneinheit bei',
        recapProblem: 'Warum zählt jeder innere Punkt ganz ($1$) und jeder Randpunkt halb ($\\tfrac{1}{2}$)?',
        solutionStepsLatex: [
          'A = I + \\dfrac{B}{2} - 1',
        ],
        finalAnswer: 'Ein innerer Punkt spendet seinen vollen $360^\\circ$-Kreis an das Polygon, ein Randpunkt im Schnitt nur $180^\\circ$ (die Hälfte), und die $-1$ korrigiert den Umlaufwinkel $360^\\circ$ aller Ecken!',
        takeaway: 'Additivität + atomare Bausteine (Elementardreiecke) ist eine der mächtigsten Beweisstrategien der gesamten Mathematik.',
        animation: { scene: 'geo-pick-lattice' },
      },
      {
        id: 'geo-pick-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Fläche nach Pick berechnen',
        prompt: 'Ein Gitterpolygon hat $I = 7$ innere Gitterpunkte und $B = 10$ Randpunkte. Wie groß ist seine Fläche $A$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '11', latex: '11' },
            { id: '12', latex: '12' },
            { id: '16', latex: '16' },
          ],
          correctOptionId: '11',
        },
        hint: '$A = 7 + \\dfrac{10}{2} - 1$.',
        solutionExplanation: '$A = 7 + 5 - 1 = 11$.',
      },
      {
        id: 'geo-pick-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Kann ein gleichseitiges Dreieck auf Gitterpunkten liegen?',
        prompt: 'Kann man ein **gleichseitiges Dreieck** so zeichnen, dass alle 3 Ecken auf ganzzahligen Gitterpunkten $\\mathbb{Z}^2$ liegen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: 'Nein! Nach Pick ist A immer rational (Halbzahl), aber a²·√3/4 ist für ganzzahliges a² irrational!' },
            { id: 'yes', text: 'Ja, wenn das Dreieck groß genug ist.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Nach Pythagoras ist $a^2 = (\\Delta x)^2 + (\\Delta y)^2 \\in \\mathbb{N}$, also wäre $A = \\dfrac{\\sqrt{3}}{4}a^2$ irrational — Widerspruch zu Pick ($A \\in \\dfrac{1}{2}\\mathbb{Z}$)!',
        solutionExplanation: 'Ein genialer 2-Zeilen-Unmöglichkeitsbeweis direkt aus dem Satz von Pick!',
      },
      {
        id: 'geo-pick-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Gilt Pick auch in 3D (Reeve-Tetraeder)?',
        prompt: 'Kann man das Volumen eines 3D-Gitterpolyeders genauso einfach allein aus $I$ und $B$ bestimmen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no3d', text: 'Nein! In 3D gibt es Tetraeder mit I = 0, B = 4 und beliebig großem Volumen (Reeve-Tetraeder)!' },
            { id: 'yes3d', text: 'Ja, mit V = I + B/3 − 1.' },
          ],
          correctOptionId: 'no3d',
        },
        hint: 'Das Tetraeder mit Ecken $(0,0,0), (1,0,0), (0,1,0), (1,1,r)$ hat für **jedes** $r \\in \\mathbb{N}$ nur $I=0, B=4$, aber Volumen $\\dfrac{r}{6}$!',
        solutionExplanation: 'Deshalb ist der Satz von Pick eine echte 2D-Besonderheit — in 3D braucht man Ehrhart-Polynome!',
      },
      {
        id: 'geo-pick-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Pick',
        keyTakeaways: [
          'Für jedes einfache Gitterpolygon ohne Löcher gilt $A = I + \\dfrac{B}{2} - 1$.',
          'Die Fläche eines Gitterpolygons ist immer ein ganzzahliges Vielfaches von $\\dfrac{1}{2}$.',
          'In 3D existiert kein direktes Analogon (Reeve-Tetraeder!).',
        ],
        keyFormulasLatex: [
          { label: 'Satz von Pick', latex: 'A = I + \\dfrac{B}{2} - 1' },
        ],
        pitfallWarning:
          'Hat das Polygon $h$ **Löcher**, ändert sich die Konstante zu $A = I + \\dfrac{B}{2} - 1 + h$!',
      },
    ],
  },

  // =========================================================================
  // 11. SATZ VON MORLEY
  // =========================================================================
  {
    id: 'geo-11-morley',
    courseId: 'geometry',
    moduleId: 'geo-m3-master',
    order: 11,
    title: 'Satz von Morley',
    subtitle: 'Das Winkeldrittelungs-Wunder — und John Conways genialer Rückwärts-Beweis',
    estimatedMinutes: 6,
    concepts: ['Winkeldrittelnde im beliebigen Dreieck', 'Conways Rückwärts-Konstruktion'],
    keywords: ['Morley', 'Winkeldrittelung', 'Conway', 'gleichseitiges Dreieck', 'Meister-Theorem'],
    cards: [
      {
        id: 'geo-mor-problem',
        type: 'problem',
        badge: 'Boss-Level Geometrie (1899)',
        title: 'Ein verborgenes gleichseitiges Dreieck in jedem Dreieck',
        story:
          'Drittle alle drei Innenwinkel eines völlig beliebigen Dreiecks $ABC$ und schneide jeweils die benachbarten Winkeldrittelnden in $P, Q, R$. Ziehe Ecke $A$ wild herum!',
        question:
          'Erst 1899 entdeckt (nach über 2000 Jahren Euklid!): Warum ist das goldene innere Dreieck $\\triangle PQR$ immer perfekt gleichseitig?',
        animation: {
          scene: 'geo-morley-trisectors',
          controls: [
            { id: 'ax', label: 'Ecke A (x)', min: 0.16, max: 0.82, step: 0.02, defaultValue: 0.34 },
            { id: 'ay', label: 'Ecke A (y)', min: 0.12, max: 0.52, step: 0.02, defaultValue: 0.16 },
          ],
        },
      },
      {
        id: 'geo-mor-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Morleys Winkeldrittelungssatz',
        explanation:
          'In **jedem** beliebigen Dreieck $ABC$ bilden die drei Schnittpunkte $P, Q, R$ der jeweils benachbarten Innenwinkeldrittelnden ein **gleichseitiges Dreieck** mit Seitenlänge:',
        formulaLatex: '\\overline{PQ} = \\overline{QR} = \\overline{RP} = 8 R\\cdot\\sin\\!\\dfrac{\\alpha}{3}\\cdot\\sin\\!\\dfrac{\\beta}{3}\\cdot\\sin\\!\\dfrac{\\gamma}{3}',
        prerequisites: ['WW-Ähnlichkeit'],
        sideCards: [
          {
            id: 'geo-mor-why-late',
            tabLabel: 'Warum erst 1899?',
            kind: 'deep-dive',
            title: 'Warum die Griechen Morley nie entdeckten',
            body: 'Mit Zirkel und Lineal allein lässt sich ein allgemeiner Winkel **nicht** dritteln (bewiesen erst 1837 von Wantzel!). Da die antiken Geometer nur konstruierbare Objekte betrachteten, tauchten Winkeldrittelnde in der klassischen Euklidischen Geometrie schlicht nie auf.',
          },
        ],
      },
      {
        id: 'geo-mor-derivation',
        type: 'derivation',
        title: 'John Conways genialer Rückwärts-Beweis',
        goalLatex: '\\triangle PQR \\text{ ist gleichseitig}',
        intro:
          'Vorwärts zu rechnen ist brutal — deshalb drehte John Conway den Beweis einfach um: Wir **starten** mit einem gleichseitigen Dreieck $\\triangle PQR$ und bauen aus 6 Puzzlestücken genau das vorgegebene Dreieck $\\triangle ABC$ drumherum!',
        steps: [
          {
            id: 'geo-mor-s0',
            title: 'Winkeldrittel definieren: α + β + γ = 60°',
            formulaLatex: 'a := \\dfrac{\\alpha}{3}, \\quad b := \\dfrac{\\beta}{3}, \\quad c := \\dfrac{\\gamma}{3} \\;\\Longrightarrow\\; a + b + c = 60^\\circ',
            ruleTag: 'Winkelsumme',
            whyDetail:
              'Da $\\alpha + \\beta + \\gamma = 180^\\circ$ im Dreieck $ABC$ gilt, summieren sich die drei gedrittelten Winkel exakt zu $60^\\circ$. Wir schreiben abkürzend $x^+ := x + 60^\\circ$.',
            highlightAction: 'expand',
            animation: { scene: 'geo-morley-trisectors', params: { stage: 0 } },
          },
          {
            id: 'geo-mor-s1',
            title: 'Starte mit einem gleichseitigen Kern △PQR (Seiten = 1)',
            formulaLatex: '\\text{An die 3 Seiten von } \\triangle PQR \\text{ kleben wir 3 Dreiecke mit Winkeln } (a, b^+, c^+),\\; (b, c^+, a^+),\\; (c, a^+, b^+)',
            ruleTag: 'Rückwärts-Konstruktion',
            whyDetail:
              'Prüfe die Winkelsumme eines solchen Flügel-Dreiecks: $a + (b+60^\\circ) + (c+60^\\circ) = (a+b+c) + 120^\\circ = 60^\\circ + 120^\\circ = 180^\\circ$ — passt exakt!',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Welcher Winkel bleibt an einem Eckpunkt (z. B. $P$) zwischen dem $60^\\circ$-Kern und den zwei anliegenden Flügeln ($b^+$ und $c^+$) noch frei?',
              options: [
                { id: 'free', labelLatex: '360^\\circ - 60^\\circ - (b+60^\\circ) - (c+60^\\circ) = 180^\\circ - (b+c) = 120^\\circ + a' },
                { id: '90', labelLatex: '90^\\circ' },
              ],
              correctOptionId: 'free',
              explanation: 'Genau $120^\\circ + a = a^{++}$! Und in diese Lücke passt exakt ein Dreieck mit Winkeln $(a^{++}, b, c)$!',
            },
            animation: { scene: 'geo-morley-trisectors', params: { stage: 1 } },
          },
          {
            id: 'geo-mor-s2',
            title: 'Die 3 Eck-Dreiecke schließen die Figur nahtlos zu △ABC',
            formulaLatex: '\\text{An jeder Ecke } A, B, C \\text{ stoßen } 3 \\text{ Winkel } a, a, a \\;(\\text{bzw. } b,b,b \\text{ und } c,c,c) \\text{ zusammen!}',
            ruleTag: 'WW-Ähnlichkeit',
            whyDetail:
              'Über den Sinussatz prüft man sofort, dass alle aneinanderstoßenden Kanten exakt gleich lang sind! Es entsteht ein zu $\\triangle ABC$ ähnliches Dreieck, dessen Winkeldrittelnde sich genau in unserem gleichseitigen Kern $\\triangle PQR$ schneiden — skaliert man auf $\\triangle ABC$, bleibt $\\triangle PQR$ gleichseitig!',
            highlightAction: 'cancel',
            animation: { scene: 'geo-morley-trisectors', params: { stage: 2 } },
          },
        ],
      },
      {
        id: 'geo-mor-resolution',
        type: 'resolution',
        title: 'Auflösung: Rückwärts-Puzzeln schlägt rohe Trigonometrie',
        recapProblem: 'Wie konnte man ein 2000 Jahre unentdecktes Theorem in 3 Schritten beweisen?',
        solutionStepsLatex: [
          'a + b + c = 60^\\circ \\implies \\text{7 Puzzlestücke rund um } \\triangle PQR \\text{ ergeben exakt } \\triangle ABC',
        ],
        finalAnswer: 'Conways Rückwärts-Konstruktion baut $\\triangle ABC$ direkt aus dem gleichseitigen Kern $\\triangle PQR$ heraus auf.',
        takeaway: 'Wenn ein direkter Beweis in Rechnerei explodiert, prüfe immer: Kann ich das Zielobjekt als Startpunkt nehmen und rückwärts bauen?',
        animation: { scene: 'geo-morley-trisectors' },
      },
      {
        id: 'geo-mor-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Winkelsumme der gedrittelten Winkel',
        prompt: 'In einem Dreieck mit $\\alpha = 72^\\circ$ und $\\beta = 63^\\circ$: Wie groß ist $c = \\dfrac{\\gamma}{3}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '15', latex: '15^\\circ' },
            { id: '45', latex: '45^\\circ' },
            { id: '20', latex: '20^\\circ' },
          ],
          correctOptionId: '15',
        },
        hint: '$\\gamma = 180^\\circ - 72^\\circ - 63^\\circ = 45^\\circ$, dann durch $3$ teilen.',
        solutionExplanation: '$\\gamma = 45^\\circ \\implies c = \\dfrac{45^\\circ}{3} = 15^\\circ$. Probe: $24^\\circ + 21^\\circ + 15^\\circ = 60^\\circ$.',
      },
      {
        id: 'geo-mor-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Symmetrie der Seitenlängen-Formel',
        prompt: 'Warum sieht man der Formel $8R\\sin\\frac{\\alpha}{3}\\sin\\frac{\\beta}{3}\\sin\\frac{\\gamma}{3}$ sofort an, dass $\\triangle PQR$ gleichseitig ist?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'sym', text: 'Weil sie vollkommen symmetrisch in α, β und γ ist — alle 3 Seiten liefern denselben Wert!' },
            { id: 'r', text: 'Weil der Faktor 8 vorkommt.' },
          ],
          correctOptionId: 'sym',
        },
        hint: 'Genau wie beim Satz von Napoleon!',
        solutionExplanation: 'Vertauscht man $\\alpha, \\beta, \\gamma$ beliebig, bleibt das Produkt der drei Sinuswerte unverändert.',
      },
      {
        id: 'geo-mor-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Außenwinkel-Drittelung',
        prompt: 'Was entsteht, wenn man zusätzlich auch die **Außenwinkel** drittelt und alle Schnittpunkte betrachtet?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '18', text: 'Ganze 18 weitere gleichseitige Morley-Dreiecke, deren Seiten paarweise parallel zueinander sind!' },
            { id: 'only1', text: 'Es gibt immer nur das eine innere Dreieck.' },
          ],
          correctOptionId: '18',
        },
        hint: 'Morleys ursprünglicher Satz handelte sogar von einer ganzen Familie aus 18 gleichseitigen Dreiecken!',
        solutionExplanation: 'Insgesamt verstecken sich in jedem Dreieck 18 gleichseitige Morley-Dreiecke — ein echtes Wunderwerk der Geometrie.',
      },
      {
        id: 'geo-mor-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Morley',
        keyTakeaways: [
          'Die benachbarten Winkeldrittelnden jedes Dreiecks bilden immer ein gleichseitiges Dreieck.',
          'Conways Beweis baut das große Dreieck rückwärts um einen gleichseitigen Kern herum auf.',
        ],
        keyFormulasLatex: [
          { label: 'Morley-Seite', latex: 's = 8 R\\cdot\\sin\\!\\dfrac{\\alpha}{3}\\cdot\\sin\\!\\dfrac{\\beta}{3}\\cdot\\sin\\!\\dfrac{\\gamma}{3}' },
        ],
        pitfallWarning:
          'Wichtig: Es müssen immer die **benachbarten** Winkeldrittelnden (nächste an jeder Seite) geschnitten werden — nicht die gegenüberliegenden!',
      },
    ],
  },
];
