import type { Lesson } from '@/types/lesson';

export const GEOMETRY_WAVE2_LESSONS: Lesson[] = [
  // =========================================================================
  // 4. SATZ VON MENELAOS
  // =========================================================================
  {
    id: 'geo-04-menelaus',
    courseId: 'geometry',
    moduleId: 'geo-m1-triangles',
    order: 4,
    title: 'Satz von Menelaos',
    subtitle: 'Wann drei Punkte auf den Dreiecksseiten (und ihrer Verlängerung) auf einer Geraden liegen',
    estimatedMinutes: 6,
    concepts: ['Gerichtete Teilverhältnisse', 'Hilfsparallele & Strahlensatz'],
    keywords: ['Menelaos', 'Kollinearität', 'Strahlensatz', 'Ceva-Dual', 'Transversale'],
    cards: [
      {
        id: 'geo-men-problem',
        type: 'problem',
        badge: 'Duales Gegenstück zu Ceva',
        title: 'Drei Punkte, eine gerade Linie',
        story:
          'Eine Gerade schneidet zwei Seiten eines Dreiecks innen ($F \\in AB$, $E \\in AC$) und trifft die verlängerte Grundseite $BC$ außen im Punkt $D$. Ziehe $F$ und $E$ herum!',
        question:
          'Beim Satz von Ceva ergab das Produkt der drei Seitenverhältnisse $+1$. Warum ergibt es bei einer schneidenden Geraden mit gerichteten Strecken immer exakt $-1$?',
        animation: {
          scene: 'geo-menelaus-line',
          controls: [
            { id: 'tF', label: 'Position F auf AB', min: 0.16, max: 0.68, step: 0.02, defaultValue: 0.38 },
            { id: 'tE', label: 'Position E auf AC', min: 0.32, max: 0.84, step: 0.02, defaultValue: 0.64 },
          ],
        },
      },
      {
        id: 'geo-men-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Menelaos',
        explanation:
          'Drei Punkte $F, D, E$ auf den (verlängerten) Seiten $AB, BC, CA$ eines Dreiecks $ABC$ sind **genau dann kollinear** (liegen auf einer Geraden), wenn das Produkt der gerichteten Teilverhältnisse gleich $-1$ ist.',
        formulaLatex: '\\dfrac{\\vec{AF}}{\\vec{FB}}\\cdot\\dfrac{\\vec{BD}}{\\vec{DC}}\\cdot\\dfrac{\\vec{CE}}{\\vec{EA}} = -1',
        prerequisites: ['WW-Ähnlichkeit'],
        sideCards: [
          {
            id: 'geo-men-ceva-dual',
            tabLabel: 'Ceva vs. Menelaos',
            kind: 'deep-dive',
            title: 'Warum +1 (Ceva) und −1 (Menelaos)?',
            body: 'Eine gerichtete Strecke $\\vec{BD}/\\vec{DC}$ ist positiv, wenn $D$ **innen** liegt, und negativ, wenn $D$ **außen** liegt. Bei einer Geraden schneidet sie ein Dreieck entweder in 2 inneren + 1 äußerem Punkt (1 Minus → $-1$) oder in 3 äußeren Punkten (3 Minus → $-1$)!',
            formulaLatex: '(+)\\cdot(-)\\cdot(+) = -1 \\quad\\text{und}\\quad (-)\\cdot(-)\\cdot(-) = -1',
          },
        ],
      },
      {
        id: 'geo-men-derivation',
        type: 'derivation',
        title: 'Strahlensatz-Beweis mit Hilfsparallele',
        goalLatex: '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = 1 \\;(\\text{Beträge})',
        intro:
          'Eine einzige Hilfslinie durch $C$ parallel zu $AB$ erzeugt zwei Paare ähnlicher Dreiecke, in denen sich die neue Hilfsstrecke $CK$ sofort wieder wegkürzt!',
        steps: [
          {
            id: 'geo-men-s0',
            title: 'Hilfsparallele durch C zu AB zeichnen',
            formulaLatex: 'CK \\parallel AB \\quad \\text{mit } K = \\text{Schnittpunkt auf der Geraden } FE',
            ruleTag: 'Hilfskonstruktion',
            whyDetail:
              'Durch den Eckpunkt $C$ ziehen wir die Parallele zur Seite $AB$ und schneiden sie mit unserer Transversale $FED$ im Hilfspunkt $K$.',
            highlightAction: 'expand',
            animation: {
              scene: 'geo-menelaus-line',
              params: { stage: 0 },
              controls: [
                { id: 'tF', label: 'tF', min: 0.16, max: 0.68, step: 0.02, defaultValue: 0.38 },
                { id: 'tE', label: 'tE', min: 0.32, max: 0.84, step: 0.02, defaultValue: 0.64 },
              ],
            },
          },
          {
            id: 'geo-men-s1',
            title: 'Ähnlichkeit #1 am Punkt D (Strahlensatz)',
            formulaLatex: '\\triangle DBF \\sim \\triangle DCK \\;\\Longrightarrow\\; \\dfrac{BD}{DC} = \\dfrac{FB}{CK}',
            ruleTag: 'WW-Ähnlichkeit',
            whyDetail:
              'Da $CK \\parallel FB$ ist, sind die Stufenwinkel gleich groß — die Dreiecke $\\triangle DBF$ und $\\triangle DCK$ sind ähnlich.',
            highlightAction: 'substitute',
            animation: {
              scene: 'geo-menelaus-line',
              params: { stage: 1 },
            },
          },
          {
            id: 'geo-men-s2',
            title: 'Ähnlichkeit #2 am Punkt E (Scheitelwinkel)',
            formulaLatex: '\\triangle EAF \\sim \\triangle ECK \\;\\Longrightarrow\\; \\dfrac{CE}{EA} = \\dfrac{CK}{AF}',
            ruleTag: 'WW-Ähnlichkeit',
            whyDetail:
              'Am Schnittpunkt $E$ entstehen Scheitelwinkel und Wechselwinkel an den Parallelen $AF \\parallel CK$. Also gilt $\\triangle EAF \\sim \\triangle ECK$.',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Was passiert mit der Hilfsstrecke $CK$, wenn wir die beiden Brüche multiplizieren?',
              options: [
                { id: 'cancel', labelText: 'CK steht einmal im Nenner und einmal im Zähler und kürzt sich vollständig weg!' },
                { id: 'sq', labelText: 'Es entsteht CK² im Zähler.' },
                { id: 'add', labelText: 'Wir müssen CK noch über Pythagoras bestimmen.' },
              ],
              correctOptionId: 'cancel',
              explanation:
                'Genau! $\\dfrac{FB}{CK}\\cdot\\dfrac{CK}{AF} = \\dfrac{FB}{AF}$ — die Hilfskonstruktion verschwindet spurlos.',
            },
            animation: {
              scene: 'geo-menelaus-line',
              params: { stage: 2 },
            },
          },
          {
            id: 'geo-men-s3',
            title: 'Einsetzen, kürzen & Vorzeichen berücksichtigen',
            formulaLatex: '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = \\dfrac{AF}{FB}\\cdot\\dfrac{FB}{CK}\\cdot\\dfrac{CK}{AF} = 1 \\;\\xrightarrow{\\text{gerichtet}}\\; -1',
            ruleTag: 'Kürzen',
            whyDetail:
              'Alle Strecken $AF, FB, CK$ kürzen sich exakt zu $1$. Mit gerichteten Strecken liefert der äußere Schnittpunkt $D$ das Minuszeichen → Produkt $= -1$.',
            highlightAction: 'cancel',
            animation: {
              scene: 'geo-menelaus-line',
              params: { stage: 3 },
            },
          },
        ],
      },
      {
        id: 'geo-men-resolution',
        type: 'resolution',
        title: 'Auflösung: Ein Minuszeichen trennt Ceva und Menelaos',
        recapProblem: 'Warum ist das gerichtete Produkt bei einer schneidenden Geraden immer $-1$?',
        solutionStepsLatex: [
          '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = \\dfrac{AF}{FB}\\cdot\\dfrac{FB}{CK}\\cdot\\dfrac{CK}{AF} = 1',
          '\\text{Gerichtet (1 äußerer Punkt } D\\text{): Produkt} = -1',
        ],
        finalAnswer: 'Die Hilfsparallele $CK \\parallel AB$ koppelt beide Verhältnisse über den Strahlensatz, und der äußere Schnittpunkt $D$ dreht das Vorzeichen.',
        takeaway: 'Ceva ($+1$) testet Schnittpunkt in einem Punkt; Menelaos ($-1$) testet Lage auf einer Geraden!',
        animation: { scene: 'geo-menelaus-line', params: { stage: 3 } },
      },
      {
        id: 'geo-men-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Äußeres Verhältnis bestimmen',
        prompt: 'Eine Menelaos-Gerade teilt $AB$ innen im Verhältnis $\\dfrac{AF}{FB} = 2$ und $AC$ innen im Verhältnis $\\dfrac{CE}{EA} = \\dfrac{3}{4}$. Wie groß ist der Betrag $\\dfrac{BD}{DC}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ans', latex: '\\dfrac{2}{3}' },
            { id: 'b', latex: '\\dfrac{3}{2}' },
            { id: 'c', latex: '\\dfrac{1}{2}' },
          ],
          correctOptionId: 'ans',
        },
        hint: 'Setze in $2\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{3}{4} = 1$ ein.',
        solutionExplanation: '$2\\cdot\\dfrac{3}{4} = \\dfrac{3}{2}$, also muss $\\dfrac{BD}{DC} = \\dfrac{2}{3}$ sein.',
      },
      {
        id: 'geo-men-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Wie viele äußere Schnittpunkte sind möglich?',
        prompt: 'Kann eine Gerade (die keine Ecke trifft) alle drei Dreiecksseiten **innen** schneiden?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'no', text: 'Nein (Axiom von Pasch): Entweder 2 innen & 1 außen, oder alle 3 außen.' },
            { id: 'yes', text: 'Ja, wenn das Dreieck sehr stumpfwinklig ist.' },
          ],
          correctOptionId: 'no',
        },
        hint: 'Betritt eine Gerade das Dreieck durch eine Seite, muss sie es durch genau eine andere Seite wieder verlassen.',
        solutionExplanation: 'Eine Gerade tritt durch eine Seite ein und durch eine zweite aus; die dritte Seite kann sie nur außerhalb in der Verlängerung treffen.',
      },
      {
        id: 'geo-men-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Gerade parallel zur Grundseite BC',
        prompt: 'Was passiert im Menelaos-Satz, wenn die Gerade $FE$ exakt parallel zu $BC$ ist?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'inf', text: 'D wandert ins Unendliche; der Grenzwert BD/DC geht gegen −1 und AF/FB = AE/EC (Strahlensatz!).' },
            { id: 'zero', text: 'Der Satz wird komplett falsch und hat keinen Grenzfall.' },
          ],
          correctOptionId: 'inf',
        },
        hint: 'Für $D \\to \\infty$ unterscheiden sich $|BD|$ und $|DC|$ nur noch um die feste Länge $BC$, also $\\dfrac{BD}{DC} \\to -1$.',
        solutionExplanation: 'Mit $\\dfrac{BD}{DC} \\to -1$ vereinfacht sich Menelaos direkt zum klassischen 1. Strahlensatz $\\dfrac{AF}{FB} = \\dfrac{AE}{EC}$!',
      },
      {
        id: 'geo-men-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Menelaos',
        keyTakeaways: [
          'Drei Punkte auf den (verlängerten) Dreiecksseiten sind genau dann kollinear, wenn das gerichtete Verhältnisprodukt $-1$ ergibt.',
          'Der Beweis gelingt mit einer einzigen Hilfsparallelen und zweimaliger WW-Ähnlichkeit.',
          'Menelaos ($-1$) ist das exakte projektive Gegenstück zu Ceva ($+1$).',
        ],
        keyFormulasLatex: [
          { label: 'Menelaos-Kriterium', latex: '\\dfrac{\\vec{AF}}{\\vec{FB}}\\cdot\\dfrac{\\vec{BD}}{\\vec{DC}}\\cdot\\dfrac{\\vec{CE}}{\\vec{EA}} = -1' },
        ],
        pitfallWarning:
          'Wenn du ohne Vorzeichen (nur mit Beträgen $= 1$) rechnest, musst du zusätzlich prüfen, dass **genau 1 oder 3** Punkte außerhalb der Seiten liegen — sonst landest du bei Ceva!',
      },
    ],
  },

  // =========================================================================
  // 5. SATZ VON NAPOLEON
  // =========================================================================
  {
    id: 'geo-05-napoleon',
    courseId: 'geometry',
    moduleId: 'geo-m1-triangles',
    order: 5,
    title: 'Satz von Napoleon',
    subtitle: 'Warum aus jedem schiefen Dreieck immer ein perfektes gleichseitiges Dreieck entsteht',
    estimatedMinutes: 6,
    concepts: ['Symmetrie-Invariante über den Kosinussatz', 'Drehung um 60° / 120°'],
    keywords: ['Napoleon', 'gleichseitiges Dreieck', 'Kosinussatz', 'Symmetrie', 'Rotation'],
    cards: [
      {
        id: 'geo-nap-problem',
        type: 'problem',
        badge: 'Symmetrie aus Chaos',
        title: 'Perfektion aus jedem beliebigen Dreieck',
        story:
          'Errichte auf jeder Seite eines völlig schiefen Dreiecks $ABC$ nach außen ein gleichseitiges Dreieck und verbinde deren drei Mittelpunkte $O_1, O_2, O_3$. Ziehe Ecke $A$ wild umher!',
        question:
          'Egal wie extrem du das Dreieck $ABC$ verziehst — warum bleibt das goldene Dreieck $\\triangle O_1 O_2 O_3$ immer perfekt gleichseitig?',
        animation: {
          scene: 'geo-napoleon-triangles',
          controls: [
            { id: 'ax', label: 'Ecke A (x)', min: 0.24, max: 0.74, step: 0.02, defaultValue: 0.44 },
            { id: 'ay', label: 'Ecke A (y)', min: 0.18, max: 0.52, step: 0.02, defaultValue: 0.34 },
          ],
        },
      },
      {
        id: 'geo-nap-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Napoleon',
        explanation:
          'Die Mittelpunkte $O_1, O_2, O_3$ der drei außen (oder aller drei innen) auf den Seiten eines beliebigen Dreiecks $ABC$ errichteten gleichseitigen Dreiecke bilden stets ein **gleichseitiges Dreieck**.',
        formulaLatex: '\\overline{O_1 O_2}^2 = \\dfrac{a^2 + b^2 + c^2}{6} + \\dfrac{2}{\\sqrt{3}}\\cdot A_{\\triangle ABC}',
        prerequisites: ['Kosinussatz'],
        sideCards: [
          {
            id: 'geo-nap-complex',
            tabLabel: 'Komplexe Zahlen',
            kind: 'deep-dive',
            title: 'Eleganter Beweis #2 mit Rotation e^{iπ/3}',
            body: 'In der komplexen Ebene ist ein Dreieck $(z_1, z_2, z_3)$ genau dann gleichseitig, wenn $z_1 + \\omega z_2 + \\omega^2 z_3 = 0$ mit $\\omega = e^{2\\pi i/3}$ gilt. Setzt man die Mittelpunkte $O_k$ der äußeren Dreiecke ein, kürzen sich $A, B, C$ dank $1 + \\omega + \\omega^2 = 0$ exakt zu $0$ weg!',
            formulaLatex: 'O_1 + \\omega\\,O_2 + \\omega^2\\,O_3 = 0 \\quad (\\omega = e^{2\\pi i/3})',
          },
        ],
      },
      {
        id: 'geo-nap-derivation',
        type: 'derivation',
        title: 'Kosinussatz-Beweis (Symmetrie-Meisterstück)',
        goalLatex: '\\overline{O_1 O_2}^2 \\text{ ist vollkommen symmetrisch in } (a, b, c)',
        intro:
          'Wenn wir zeigen, dass $\\overline{O_1 O_2}^2$ nur von der symmetrischen Summe $a^2+b^2+c^2$ und der Fläche $A$ abhängt, müssen alle drei Seiten automatisch gleich lang sein!',
        steps: [
          {
            id: 'geo-nap-s0',
            title: 'Abstand vom Mittelpunkt zur Dreiecksecke',
            formulaLatex: '\\overline{B O_1} = \\dfrac{c}{\\sqrt{3}}, \\qquad \\overline{B O_2} = \\dfrac{a}{\\sqrt{3}}',
            ruleTag: 'Gleichseitiges Dreieck',
            whyDetail:
              'Im gleichseitigen Dreieck mit Seite $c$ ist der Umkreisradius (Abstand Mittelpunkt → Ecke) gleich $\\dfrac{2}{3}\\cdot\\dfrac{\\sqrt{3}}{2}c = \\dfrac{c}{\\sqrt{3}}$, und die Strecke bildet $30^\\circ$ zur Seite.',
            highlightAction: 'expand',
            animation: { scene: 'geo-napoleon-triangles', params: { stage: 1 } },
          },
          {
            id: 'geo-nap-s1',
            title: 'Eingeschlossener Winkel bei Ecke B',
            formulaLatex: '\\angle O_1 B O_2 = \\beta + 30^\\circ + 30^\\circ = \\beta + 60^\\circ',
            ruleTag: 'Winkel-Addition',
            whyDetail:
              'Zwischen $BA$ und $BO_1$ liegen $30^\\circ$, zwischen $BC$ und $BO_2$ ebenfalls $30^\\circ$, dazwischen liegt der Innenwinkel $\\beta$ des Dreiecks $ABC$.',
            highlightAction: 'substitute',
            animation: { scene: 'geo-napoleon-triangles', params: { stage: 1 } },
          },
          {
            id: 'geo-nap-s2',
            title: 'Kosinussatz in △O₁BO₂ + Additionstheorem',
            formulaLatex: '\\overline{O_1 O_2}^2 = \\dfrac{c^2 + a^2}{3} - \\dfrac{2ac}{3}\\cdot\\left(\\dfrac{1}{2}\\cos\\beta - \\dfrac{\\sqrt{3}}{2}\\sin\\beta\\right)',
            ruleTag: 'Kosinussatz',
            whyDetail:
              'Mit $\\cos(\\beta + 60^\\circ) = \\cos\\beta\\cos 60^\\circ - \\sin\\beta\\sin 60^\\circ = \\dfrac{1}{2}\\cos\\beta - \\dfrac{\\sqrt{3}}{2}\\sin\\beta$ zerfällt der Kosinusterm in zwei bekannte geometrische Größen.',
            highlightAction: 'expand',
            checkpoint: {
              prompt: 'Durch welche bekannten Dreiecksgrößen ersetzen wir $ac\\cos\\beta$ und $ac\\sin\\beta$?',
              options: [
                { id: 'both', labelLatex: '2ac\\cos\\beta = a^2 + c^2 - b^2 \\;\\text{ und }\\; ac\\sin\\beta = 2 A_{\\triangle ABC}' },
                { id: 'only', labelLatex: 'ac\\cos\\beta = b^2 \\;\\text{ und }\\; ac\\sin\\beta = a + c' },
              ],
              correctOptionId: 'both',
              explanation:
                'Perfekt! Der Kosinussatz im Dreieck $ABC$ liefert $ac\\cos\\beta$, und die Sinus-Flächenformel $A = \\dfrac{1}{2}ac\\sin\\beta$ liefert $ac\\sin\\beta = 2A$.',
            },
            animation: { scene: 'geo-napoleon-triangles', params: { stage: 2 } },
          },
          {
            id: 'geo-nap-s3',
            title: 'Vollständige Symmetrie → alle 3 Seiten gleich!',
            formulaLatex: '\\overline{O_1 O_2}^2 = \\dfrac{a^2 + b^2 + c^2}{6} + \\dfrac{2}{\\sqrt{3}}\\cdot A_{\\triangle ABC}',
            ruleTag: 'Symmetrie',
            whyDetail:
              'Einsetzen von $-\\dfrac{1}{3}ac\\cos\\beta = \\dfrac{b^2 - a^2 - c^2}{6}$ ergibt $\\dfrac{a^2 + b^2 + c^2}{6} + \\dfrac{2}{\\sqrt{3}}A$. Da diese Formel völlig symmetrisch in $a, b, c$ ist, erhalten $\\overline{O_2 O_3}^2$ und $\\overline{O_3 O_1}^2$ exakt denselben Wert!',
            highlightAction: 'cancel',
            animation: { scene: 'geo-napoleon-triangles', params: { stage: 3 } },
          },
        ],
      },
      {
        id: 'geo-nap-resolution',
        type: 'resolution',
        title: 'Auflösung: Symmetrie erzwingt Gleichseitigkeit',
        recapProblem: 'Warum blieb $\\triangle O_1 O_2 O_3$ beim Ziehen von $A$ immer gleichseitig?',
        solutionStepsLatex: [
          '\\overline{O_1 O_2}^2 = \\overline{O_2 O_3}^2 = \\overline{O_3 O_1}^2 = \\dfrac{a^2 + b^2 + c^2}{6} + \\dfrac{2}{\\sqrt{3}}\\cdot A',
        ],
        finalAnswer: 'Jede Seitenlänge des Napoleon-Dreiecks hängt nur von der symmetrischen Kombination aus $a^2+b^2+c^2$ und der Dreiecksfläche $A$ ab.',
        takeaway: 'Symmetrie-Argumente sparen zwei Drittel der Arbeit: Eine Formel beweist alle drei Seiten gleichzeitig!',
        animation: { scene: 'geo-napoleon-triangles', params: { stage: 3 } },
      },
      {
        id: 'geo-nap-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Spezialfall: Ausgangsdreieck selbst gleichseitig',
        prompt: 'Starte mit einem gleichseitigen Dreieck der Seite $a = 1$ (Fläche $A = \\dfrac{\\sqrt{3}}{4}$). Wie groß ist $\\overline{O_1 O_2}^2$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '1', latex: '1' },
            { id: '2', latex: '2' },
            { id: 'half', latex: '\\dfrac{1}{2}' },
          ],
          correctOptionId: '1',
        },
        hint: 'Setze $a=b=c=1$ und $A = \\dfrac{\\sqrt{3}}{4}$ in $\\dfrac{a^2+b^2+c^2}{6} + \\dfrac{2}{\\sqrt{3}}A$ ein.',
        solutionExplanation: '$\\dfrac{3}{6} + \\dfrac{2}{\\sqrt{3}}\\cdot\\dfrac{\\sqrt{3}}{4} = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$. Das Napoleon-Dreieck ist kongruent zum Ausgangsdreieck!',
      },
      {
        id: 'geo-nap-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Inneres Napoleon-Dreieck',
        prompt: 'Was passiert, wenn wir die drei gleichseitigen Dreiecke nach **innen** statt nach außen klappen?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'also', text: 'Auch die inneren Mittelpunkte bilden wieder ein gleichseitiges Dreieck!' },
            { id: 'never', text: 'Nach innen klappt die Symmetrie nicht mehr.' },
          ],
          correctOptionId: 'also',
        },
        hint: 'Im Beweis ändert sich nur $\\beta + 60^\\circ$ zu $|\\beta - 60^\\circ|$, sodass vor $\\dfrac{2}{\\sqrt{3}}A$ ein Minus steht — immer noch völlig symmetrisch!',
        solutionExplanation: 'Die Formel wird zu $\\dfrac{a^2+b^2+c^2}{6} - \\dfrac{2}{\\sqrt{3}}A$ — wieder symmetrisch in $a, b, c$! Außerdem gilt $A_{\\text{außen}} - A_{\\text{innen}} = A_{\\triangle ABC}$!',
      },
      {
        id: 'geo-nap-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Entartetes Dreieck (Fläche A = 0)',
        prompt: 'Liegt Ecke $A$ genau auf der Strecke $BC$ ($A_{\\triangle ABC} = 0$), bleibt das äußere Napoleon-Dreieck trotzdem gleichseitig?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'yes', text: 'Ja! Mit A = 0 bleibt s² = (a²+b²+c²)/6 > 0 — ein echtes gleichseitiges Dreieck.' },
            { id: 'no', text: 'Nein, es schrumpft ebenfalls auf Fläche 0.' },
          ],
          correctOptionId: 'yes',
        },
        hint: 'Setze $A = 0$ in die exakte Formel für $\\overline{O_1 O_2}^2$ ein.',
        solutionExplanation: 'Selbst wenn $A, B, C$ auf einer Geraden liegen ($A = 0$), gilt $s^2 = \\dfrac{a^2+b^2+c^2}{6} > 0$: Das äußere Napoleon-Dreieck bleibt perfekt gleichseitig!',
      },
      {
        id: 'geo-nap-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Napoleon',
        keyTakeaways: [
          'Die Mittelpunkte der außen (oder innen) aufgesetzten gleichseitigen Dreiecke bilden immer ein gleichseitiges Dreieck.',
          'Der Kosinussatz liefert einen vollständig symmetrischen Ausdruck in $(a, b, c)$ und der Fläche $A$.',
          'Die Flächendifferenz von äußerem und innerem Napoleon-Dreieck ist exakt $A_{\\triangle ABC}$.',
        ],
        keyFormulasLatex: [
          { label: 'Napoleon-Seite²', latex: 's^2 = \\dfrac{a^2 + b^2 + c^2}{6} \\pm \\dfrac{2}{\\sqrt{3}}\\cdot A_{\\triangle ABC}' },
        ],
        pitfallWarning:
          'Alle drei gleichseitigen Dreiecke müssen konsistent **entweder alle nach außen oder alle nach innen** zeigen — mischt man außen und innen, bricht die Symmetrie!',
      },
    ],
  },

  // =========================================================================
  // 6. POTENZ EINES PUNKTES
  // =========================================================================
  {
    id: 'geo-06-power-of-point',
    courseId: 'geometry',
    moduleId: 'geo-m2-circles',
    order: 6,
    title: 'Potenz eines Punktes',
    subtitle: 'Wie Sehnen-, Sekanten- und Tangentensatz zu einer einzigen Formel verschmelzen',
    estimatedMinutes: 5,
    concepts: ['Umfangswinkelsatz & ähnliche Dreiecke', 'Kreispotenz d² − R²'],
    keywords: ['Potenz eines Punktes', 'Sehnensatz', 'Sekantensatz', 'Tangentensatz', 'Umfangswinkelsatz'],
    cards: [
      {
        id: 'geo-pow-problem',
        type: 'problem',
        badge: 'Kreis-Invariante',
        title: 'Ein Satz regiert sie alle',
        story:
          'Ziehe Punkt $P$ frei nach innen oder außen bezüglich des Kreises mit Radius $R$. Egal in welchem Winkel eine Gerade durch $P$ den Kreis in $A$ und $B$ schneidet: Das Produkt $PA\\cdot PB$ bleibt immer gleich!',
        question:
          'Warum liefern Sehnensatz (innen), Sekantensatz (außen) und Tangentensatz ($PT^2$) alle dieselbe Größe $|d^2 - R^2|$?',
        animation: {
          scene: 'geo-power-of-point',
          controls: [
            { id: 'px', label: 'P (x / R)', min: -1.6, max: 1.8, step: 0.05, defaultValue: 1.45 },
            { id: 'py', label: 'P (y / R)', min: -0.9, max: 0.9, step: 0.05, defaultValue: 0.25 },
          ],
        },
      },
      {
        id: 'geo-pow-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Potenz eines Punktes bezüglich eines Kreises',
        explanation:
          'Hat Punkt $P$ den Abstand $d = \\overline{PM}$ vom Kreismittelpunkt $M$ (Radius $R$), so ist für **jede** Gerade durch $P$, die den Kreis in $A, B$ schneidet, das Produkt konstant:',
        formulaLatex: 'PA\\cdot PB = PC\\cdot PD = |d^2 - R^2|',
        prerequisites: ['Umfangswinkelsatz', 'WW-Ähnlichkeit'],
        sideCards: [
          {
            id: 'geo-pow-tangent',
            tabLabel: 'Tangentensatz',
            kind: 'deep-dive',
            title: 'Spezialfall Tangente: PT² = d² − R²',
            body: 'Dreht man die Sekante so weit nach außen, bis $A$ und $B$ im Berührpunkt $T$ zusammenfallen, wird $PA\\cdot PB$ zu $PT^2$. Gleichzeitig steht der Radius $MT$ senkrecht auf der Tangente → Pythagoras im rechtwinkligen $\\triangle PMT$ liefert direkt $PT^2 = d^2 - R^2$!',
            formulaLatex: 'PT^2 = d^2 - R^2',
          },
        ],
      },
      {
        id: 'geo-pow-derivation',
        type: 'derivation',
        title: 'Beweis über Ähnlichkeit & Durchmesser',
        goalLatex: 'PA\\cdot PB = |d^2 - R^2|',
        intro:
          'Wir zeigen zuerst $PA\\cdot PB = PC\\cdot PD$ für zwei beliebige Geraden durch $P$ und wählen dann als zweite Gerade den Durchmesser durch $M$!',
        steps: [
          {
            id: 'geo-pow-s0',
            title: 'Ähnliche Dreiecke über den Umfangswinkelsatz',
            formulaLatex: '\\angle PAD = \\angle PCB \\;\\text{ und }\\; \\angle P \\text{ gemeinsam} \\;\\Longrightarrow\\; \\triangle PAD \\sim \\triangle PCB',
            ruleTag: 'Umfangswinkelsatz',
            whyDetail:
              'Sowohl für $P$ innen (Scheitelwinkel + Umfangswinkel über $BD$) als auch für $P$ außen (gemeinsamer Winkel bei $P$ + Umfangswinkel über $BD$) stimmen zwei Winkel überein.',
            highlightAction: 'expand',
            animation: { scene: 'geo-power-of-point', params: { stage: 0 } },
          },
          {
            id: 'geo-pow-s1',
            title: 'Seitenverhältnis über Kreuz multiplizieren',
            formulaLatex: '\\dfrac{PA}{PC} = \\dfrac{PD}{PB} \\;\\Longrightarrow\\; PA\\cdot PB = PC\\cdot PD',
            ruleTag: 'WW-Ähnlichkeit',
            whyDetail:
              'Aus der Ähnlichkeit folgt die Unabhängigkeit von der Richtung der Geraden: Jede Sekante oder Sehne durch $P$ ergibt exakt dasselbe Produkt!',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Welche spezielle Gerade durch $P$ wählen wir jetzt, um den Wert direkt mit $d$ und $R$ zu berechnen?',
              options: [
                { id: 'diam', labelText: 'Die Gerade durch den Kreismittelpunkt M (Durchmesser).' },
                { id: 'horiz', labelText: 'Immer eine waagerechte Linie.' },
              ],
              correctOptionId: 'diam',
              explanation:
                'Genau! Auf der Geraden durch $M$ sind die beiden Schnittpunktabstände einfach $|d - R|$ und $d + R$.',
            },
            animation: { scene: 'geo-power-of-point', params: { stage: 1 } },
          },
          {
            id: 'geo-pow-s2',
            title: '3. Binomische Formel auf den Durchmesser anwenden',
            formulaLatex: 'PA\\cdot PB = |d - R|\\cdot(d + R) = |d^2 - R^2|',
            ruleTag: 'Binomische Formel',
            whyDetail:
              'Für $P$ außen sind die Abstände zum Kreisrand $d - R$ und $d + R$; für $P$ innen sind sie $R - d$ und $R + d$. In beiden Fällen entsteht $|d^2 - R^2|$!',
            highlightAction: 'cancel',
            animation: { scene: 'geo-power-of-point', params: { stage: 2 } },
          },
        ],
      },
      {
        id: 'geo-pow-resolution',
        type: 'resolution',
        title: 'Auflösung: Eine Formel für innen, außen & Tangente',
        recapProblem: 'Warum ist $PA\\cdot PB$ unabhängig vom Winkel der Geraden?',
        solutionStepsLatex: [
          '\\triangle PAD \\sim \\triangle PCB \\implies PA\\cdot PB = PC\\cdot PD',
          '\\text{Spezialfall Durchmesser: } PA\\cdot PB = |d - R|(d + R) = |d^2 - R^2|',
        ],
        finalAnswer: 'Die Potenz $\\Pi(P) = d^2 - R^2$ hängt nur vom Punkt $P$ und dem Kreis ab, nicht von der gewählten Sekante.',
        takeaway: 'Wenn zwei Sehnen oder Sekanten sich schneiden, denke sofort an $PA\\cdot PB = PC\\cdot PD$!',
        animation: { scene: 'geo-power-of-point', params: { stage: 2 } },
      },
      {
        id: 'geo-pow-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Sehnensatz anwenden',
        prompt: 'Zwei Sehnen schneiden sich im Kreisinneren in $P$. Gegeben sind $PA = 3$, $PB = 8$ und $PC = 4$. Wie lang ist $PD$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '6', latex: '6' },
            { id: '7', latex: '7' },
            { id: '9', latex: '9' },
          ],
          correctOptionId: '6',
        },
        hint: '$3\\cdot 8 = 4\\cdot PD$.',
        solutionExplanation: '$24 = 4\\cdot PD \\implies PD = 6$.',
      },
      {
        id: 'geo-pow-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Tangentenlänge berechnen',
        prompt: 'Ein Punkt $P$ hat den Abstand $d = 5$ zum Mittelpunkt eines Kreises mit Radius $R = 3$. Wie lang ist die Tangente $PT$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '4', latex: '4' },
            { id: '2', latex: '2' },
            { id: '16', latex: '16' },
          ],
          correctOptionId: '4',
        },
        hint: '$PT^2 = d^2 - R^2 = 25 - 9 = 16$.',
        solutionExplanation: '$PT = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$.',
      },
      {
        id: 'geo-pow-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Punkt P liegt direkt auf dem Kreis',
        prompt: 'Welchen Wert hat die Potenz $\\Pi(P) = d^2 - R^2$, wenn $P$ exakt auf der Kreislinie liegt?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '0', latex: '0' },
            { id: 'r2', latex: 'R^2' },
            { id: 'neg', latex: '-R^2' },
          ],
          correctOptionId: '0',
        },
        hint: 'Auf der Kreislinie gilt $d = R$.',
        solutionExplanation: 'Für $d = R$ ist $\\Pi(P) = R^2 - R^2 = 0$: Positiv = außen, $0$ = auf dem Kreis, negativ = innen!',
      },
      {
        id: 'geo-pow-summary',
        type: 'summary',
        title: 'Merksatz: Potenz eines Punktes',
        keyTakeaways: [
          'Sehnen-, Sekanten- und Tangentensatz sind Spezialfälle von $PA\\cdot PB = |d^2 - R^2|$.',
          'Die gerichtete Potenz $\\Pi(P) = d^2 - R^2$ ist außen $>0$, auf dem Kreis $=0$ und innen $<0$.',
        ],
        keyFormulasLatex: [
          { label: 'Potenzformel', latex: 'PA\\cdot PB = PC\\cdot PD = |d^2 - R^2|' },
          { label: 'Tangentensatz', latex: 'PT^2 = d^2 - R^2' },
        ],
        pitfallWarning:
          'Beim Sekantensatz (P außen) misst man immer **ab P bis zum ersten und bis zum zweiten Schnittpunkt** ($PA\\cdot PB$), NICHT $PA\\cdot AB$!',
      },
    ],
  },

  // =========================================================================
  // 7. EULER-GERADE & FEUERBACH-KREIS
  // =========================================================================
  {
    id: 'geo-07-euler-line',
    courseId: 'geometry',
    moduleId: 'geo-m2-circles',
    order: 7,
    title: 'Euler-Gerade & Feuerbach-Kreis',
    subtitle: 'Warum Umkreismittelpunkt U, Schwerpunkt S und Höhenschnittpunkt H immer auf einer Linie liegen',
    estimatedMinutes: 6,
    concepts: ['Mittendreieck & zentrische Streckung (−1/2)', '9-Punkte-Kreis (Feuerbach)'],
    keywords: ['Euler-Gerade', 'Feuerbach-Kreis', 'Zentrische Streckung', 'Höhenschnittpunkt', 'Schwerpunkt'],
    cards: [
      {
        id: 'geo-eul-problem',
        type: 'problem',
        badge: 'Eulers Meisterstück (1765)',
        title: 'Drei völlig verschiedene Punkte auf einer Linie',
        story:
          'Der Umkreismittelpunkt $U$ (Mittelsenkrechten), der Schwerpunkt $S$ (Seitenhalbierende) und der Höhenschnittpunkt $H$ (Höhen) werden völlig unterschiedlich konstruiert. Ziehe Ecke $A$ umher!',
        question:
          'Warum liegen $U$, $S$ und $H$ in **jedem** Dreieck auf einer einzigen Geraden — und warum ist $H$ immer exakt doppelt so weit von $S$ entfernt wie $U$?',
        animation: {
          scene: 'geo-euler-line',
          controls: [
            { id: 'ax', label: 'Ecke A (x)', min: 0.18, max: 0.80, step: 0.02, defaultValue: 0.34 },
            { id: 'ay', label: 'Ecke A (y)', min: 0.12, max: 0.54, step: 0.02, defaultValue: 0.18 },
          ],
        },
      },
      {
        id: 'geo-eul-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Die Euler-Gerade',
        explanation:
          'In jedem nicht-gleichseitigen Dreieck liegen $U$, $S$ und $H$ auf einer gemeinsamen Geraden — der **Euler-Geraden** — mit dem exakten Vektorverhältnis:',
        formulaLatex: '\\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU} \\quad\\Longleftrightarrow\\quad \\overline{HS} : \\overline{SU} = 2 : 1',
        prerequisites: ['WW-Ähnlichkeit'],
        sideCards: [
          {
            id: 'geo-eul-feuerbach',
            tabLabel: 'Feuerbach-Kreis',
            kind: 'deep-dive',
            title: 'Der 9-Punkte-Kreis (Feuerbach-Kreis)',
            body: 'Genau in der Mitte zwischen $U$ und $H$ liegt der Mittelpunkt $N = \\dfrac{U+H}{2}$ eines Kreises mit Radius $\\dfrac{R}{2}$, der durch **9 besondere Punkte** läuft: die 3 Seitenmitten, die 3 Höhenfußpunkte und die 3 Mitten zwischen $H$ und den Ecken $A, B, C$!',
            formulaLatex: 'N = \\dfrac{U + H}{2}, \\qquad r_9 = \\dfrac{R}{2}',
          },
        ],
      },
      {
        id: 'geo-eul-derivation',
        type: 'derivation',
        title: 'Eleganter Beweis per zentrischer Streckung',
        goalLatex: '\\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU}',
        intro:
          'Statt seitenlanger Koordinatenrechnung genügt eine einzige geometrische Abbildung: die zentrische Streckung am Schwerpunkt $S$ mit Faktor $-\\dfrac{1}{2}$!',
        steps: [
          {
            id: 'geo-eul-s0',
            title: 'Streckung an S mit Faktor −1/2 bildet ABC auf das Mittendreieck ab',
            formulaLatex: '\\sigma_{S,\\,-1/2}(A) = M_a, \\quad \\sigma(B) = M_b, \\quad \\sigma(C) = M_c',
            ruleTag: 'Zentrische Streckung',
            whyDetail:
              'Der Schwerpunkt $S$ teilt jede Seitenhalbierende $AM_a$ im Verhältnis $2:1$ (mit $S$ zwischen $A$ und $M_a$). Eine Streckung um $-\\dfrac{1}{2}$ an $S$ spiegelt und halbiert also jede Ecke exakt auf die gegenüberliegende Seitenmitte!',
            highlightAction: 'expand',
            animation: { scene: 'geo-euler-line', params: { stage: 0 } },
          },
          {
            id: 'geo-eul-s1',
            title: 'Höhen von △ABC werden zu Mittelsenkrechten von △MₐM_bM_c',
            formulaLatex: '\\text{Höhe durch } A \\perp BC \\;\\xrightarrow{\\;\\sigma\\;}\\; \\text{Senkrechte durch } M_a \\perp M_b M_c',
            ruleTag: 'Parallelität',
            whyDetail:
              'Eine zentrische Streckung bildet jede Gerade auf eine parallele Gerade ab. Da $M_b M_c \\parallel BC$ ist, landet die Höhe durch $A$ auf der Geraden durch $M_a$ senkrecht zu $BC$ — das ist exakt die **Mittelsenkrechte** von $BC$!',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Wo schneiden sich die drei Mittelsenkrechten des ursprünglichen Dreiecks $ABC$?',
              options: [
                { id: 'u', labelText: 'Im Umkreismittelpunkt U!' },
                { id: 'i', labelText: 'Im Inkreismittelpunkt I.' },
                { id: 's', labelText: 'Im Schwerpunkt S.' },
              ],
              correctOptionId: 'u',
              explanation:
                'Genau! Die drei Höhen von $\\triangle ABC$ werden auf die drei Mittelsenkrechten abgebildet — also landet ihr Schnittpunkt $H$ exakt auf $U$!',
            },
            animation: { scene: 'geo-euler-line', params: { stage: 1 } },
          },
          {
            id: 'geo-eul-s2',
            title: 'Bild des Höhenschnittpunkts H ist U!',
            formulaLatex: '\\sigma_{S,\\,-1/2}(H) = U \\;\\Longrightarrow\\; \\overrightarrow{SU} = -\\dfrac{1}{2}\\cdot\\overrightarrow{SH}',
            ruleTag: 'Streckungsfaktor',
            whyDetail:
              'Da alle drei Höhen in $H$ zusammenlaufen, laufen ihre drei Bilder (die Mittelsenkrechten) im Bildpunkt $\\sigma(H)$ zusammen — also ist $\\sigma(H) = U$.',
            highlightAction: 'factor',
            animation: { scene: 'geo-euler-line', params: { stage: 2 } },
          },
          {
            id: 'geo-eul-s3',
            title: 'Kollinearität & Verhältnis 2 : 1 ablesen',
            formulaLatex: '\\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU} \\;\\Longrightarrow\\; U, S, H \\text{ kollinear und } \\overline{HS} = 2\\cdot\\overline{SU}',
            ruleTag: 'Kürzen',
            whyDetail:
              'Weil $\\overrightarrow{SH}$ ein skalares Vielfaches von $\\overrightarrow{SU}$ ist, liegen $U, S, H$ zwingend auf einer Geraden, $S$ liegt zwischen $U$ und $H$, und $HS$ ist exakt doppelt so lang wie $SU$!',
            highlightAction: 'cancel',
            animation: { scene: 'geo-euler-line', params: { stage: 3 } },
          },
        ],
      },
      {
        id: 'geo-eul-resolution',
        type: 'resolution',
        title: 'Auflösung: Eine einzige Streckung beweist alles',
        recapProblem: 'Warum liegen $U, S, H$ immer im Verhältnis $2:1$ auf einer Geraden?',
        solutionStepsLatex: [
          '\\sigma_{S,\\,-1/2}(\\triangle ABC) = \\triangle M_a M_b M_c',
          '\\sigma_{S,\\,-1/2}(H) = U \\implies \\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU}',
        ],
        finalAnswer: 'Die Streckung an $S$ mit Faktor $-\\dfrac{1}{2}$ schickt die Höhen direkt auf die Mittelsenkrechten und damit $H$ auf $U$.',
        takeaway: 'Geometrische Transformationen (Streckungen, Drehungen) machen scheinbar tiefe Sätze oft zu 3-Zeilen-Beweisen.',
        animation: { scene: 'geo-euler-line', params: { stage: 3 } },
      },
      {
        id: 'geo-eul-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Abstand auf der Euler-Geraden',
        prompt: 'In einem Dreieck ist der Abstand vom Umkreismittelpunkt $U$ zum Schwerpunkt $S$ gleich $3{,}5\\,\\text{cm}$. Wie groß ist der gesamte Abstand $\\overline{UH}$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '105', latex: '10{,}5\\,\\text{cm}' },
            { id: '7', latex: '7{,}0\\,\\text{cm}' },
            { id: '525', latex: '5{,}25\\,\\text{cm}' },
          ],
          correctOptionId: '105',
        },
        hint: '$S$ liegt zwischen $U$ und $H$ mit $\\overline{HS} = 2\\cdot\\overline{SU}$, also $\\overline{UH} = 3\\cdot\\overline{SU}$.',
        solutionExplanation: '$\\overline{HS} = 2\\cdot 3{,}5 = 7{,}0\\,\\text{cm}$, zusammen $\\overline{UH} = 3{,}5 + 7{,}0 = 10{,}5\\,\\text{cm}$.',
      },
      {
        id: 'geo-eul-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Wo liegt der Feuerbach-Mittelpunkt N?',
        prompt: 'Der Mittelpunkt $N$ des 9-Punkte-Kreises liegt exakt in der Mitte zwischen $U$ und $H$. Auf welcher Seite von $S$ liegt er?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'sh', text: 'Zwischen S und H (im Abstand 1/2 · SU von S).' },
            { id: 'us', text: 'Zwischen U und S.' },
            { id: 'out', text: 'Außerhalb der Strecke UH.' },
          ],
          correctOptionId: 'sh',
        },
        hint: 'Setze $U = 0$, $S = 1$, $H = 3$ auf der Zahlengeraden: Wo liegt die Mitte von $0$ und $3$?',
        solutionExplanation: 'Die Mitte von $0$ und $3$ ist $1{,}5$ — also exakt zwischen $S = 1$ und $H = 3$!',
      },
      {
        id: 'geo-eul-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Gleichseitiges Dreieck',
        prompt: 'Was passiert mit der Euler-Geraden in einem **gleichseitigen** Dreieck?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'collapse', text: 'U, S und H fallen alle in einem einzigen Punkt zusammen — die Euler-Gerade ist nicht eindeutig bestimmt!' },
            { id: 'vert', text: 'Sie verläuft immer senkrecht.' },
          ],
          correctOptionId: 'collapse',
        },
        hint: 'Im gleichseitigen Dreieck sind Höhen, Mittelsenkrechten und Seitenhalbierende identisch!',
        solutionExplanation: 'Da $U = S = H$ gilt, gibt es unendlich viele Geraden durch diesen einen Punkt — die Euler-Gerade ist nur für nicht-gleichseitige Dreiecke eindeutig.',
      },
      {
        id: 'geo-eul-summary',
        type: 'summary',
        title: 'Merksatz: Euler-Gerade & Feuerbach-Kreis',
        keyTakeaways: [
          'In jedem Dreieck liegen $U, S, H$ auf einer Geraden mit $\\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU}$.',
          'Der elegante Beweis nutzt die zentrische Streckung an $S$ mit Faktor $-\\dfrac{1}{2}$.',
          'Der Mittelpunkt des 9-Punkte-Kreises (Feuerbach) halbiert die Strecke $UH$ und hat Radius $\\dfrac{R}{2}$.',
        ],
        keyFormulasLatex: [
          { label: 'Euler-Relation', latex: '\\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU}' },
          { label: 'Feuerbach-Kreis', latex: 'N = \\dfrac{U + H}{2}, \\quad r_9 = \\dfrac{R}{2}' },
        ],
        pitfallWarning:
          'Der **Inkreismittelpunkt $I$** liegt im Allgemeinen **NICHT** auf der Euler-Geraden (nur in gleichschenkligen Dreiecken!).',
      },
    ],
  },
];
