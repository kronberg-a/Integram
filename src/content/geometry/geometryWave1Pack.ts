import type { Lesson } from '@/types/lesson';

export const GEOMETRY_WAVE1_LESSONS: Lesson[] = [
  // =========================================================================
  // 1. SATZ VON VIVIANI
  // =========================================================================
  {
    id: 'geo-01-viviani',
    courseId: 'geometry',
    moduleId: 'geo-m1-triangles',
    order: 1,
    title: 'Satz von Viviani',
    subtitle: 'Warum die Summe der drei Lotabstände im gleichseitigen Dreieck immer konstant bleibt',
    estimatedMinutes: 5,
    concepts: ['Lotabstand & Flächenzerlegung', 'Invarianz durch Ausklammern'],
    keywords: ['Viviani', 'gleichseitiges Dreieck', 'Lotabstand', 'Flächenbeweis', 'Invarianz'],
    cards: [
      {
        id: 'geo-viv-problem',
        type: 'problem',
        badge: 'Invarianz-Wunder',
        title: 'Die unerschütterliche Summe',
        story:
          'Wähle einen beliebigen Punkt $P$ im Inneren eines gleichseitigen Dreiecks mit Höhe $H$ und fälle die drei Lote $d_1, d_2, d_3$ auf die Seiten. Ziehe $P$ mit dem Finger herum und beobachte den gestapelten Balken rechts!',
        question:
          'Die drei Lote $d_1, d_2, d_3$ ändern sich ständig — doch warum bleibt ihre Summe $d_1 + d_2 + d_3$ immer exakt gleich der Dreieckshöhe $H$?',
        animation: {
          scene: 'geo-viviani-triangle',
          controls: [
            { id: 'px', label: 'x-Position von P', min: -0.4, max: 0.4, step: 0.02, defaultValue: 0.08 },
            { id: 'py', label: 'y-Position von P', min: 0.05, max: 0.85, step: 0.02, defaultValue: 0.34 },
          ],
        },
      },
      {
        id: 'geo-viv-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Viviani',
        explanation:
          'In jedem **gleichseitigen** Dreieck $ABC$ mit Höhe $H$ ist die Summe der drei senkrechten Abstände (Lote) eines beliebigen inneren Punktes $P$ zu den drei Seiten konstant und gleich $H$.',
        formulaLatex: 'd_1 + d_2 + d_3 = H = \\dfrac{\\sqrt{3}}{2}\\cdot a',
        prerequisites: ['Flächen-Additivität'],
        sideCards: [
          {
            id: 'geo-viv-vector-bridge',
            tabLabel: 'Vektor-Beweis',
            kind: 'deep-dive',
            title: 'Beweis #2: Warum Viviani sogar für reguläre n-Ecke gilt',
            body: 'Zeigen $\\vec{n}_1, \\vec{n}_2, \\vec{n}_3$ als Einheitsnormalenvektoren senkrecht nach außen, so gilt aus Symmetriegründen $\\vec{n}_1 + \\vec{n}_2 + \\vec{n}_3 = \\vec{0}$. Beim Summieren der Abstände $d_i = (\\vec{a}_i - \\vec{p})\\cdot\\vec{n}_i$ fällt der Ortsvektor $\\vec{p}$ mit $-\\vec{p}\\cdot(\\sum \\vec{n}_i) = 0$ komplett heraus — das funktioniert für jedes reguläre $n$-Eck!',
            formulaLatex: '\\sum_{i=1}^{n} d_i = \\sum_{i=1}^{n} \\vec{a}_i\\cdot\\vec{n}_i - \\vec{p}\\cdot\\underbrace{\\sum_{i=1}^{n}\\vec{n}_i}_{=\\,\\vec{0}} = \\text{konst.}',
          },
        ],
      },
      {
        id: 'geo-viv-derivation',
        type: 'derivation',
        title: 'Lückenloser Flächenbeweis',
        goalLatex: 'd_1 + d_2 + d_3 = H',
        intro:
          'Statt kompliziert mit Winkeln zu rechnen, zerlegen wir das große Dreieck von $P$ aus in drei kleine Teildreiecke und vergleichen die Gesamtfläche.',
        steps: [
          {
            id: 'geo-viv-s0',
            title: 'Zerlegung in drei Teildreiecke',
            formulaLatex: 'A_{\\triangle ABC} = A_{\\triangle PAB} + A_{\\triangle PBC} + A_{\\triangle PCA}',
            ruleTag: 'Flächen-Additivität',
            whyDetail:
              'Verbinden wir den inneren Punkt $P$ mit den drei Ecken $A, B, C$, zerfällt das Dreieck $ABC$ lückenlos und überlappungsfrei in die drei Teildreiecke $\\triangle PAB$, $\\triangle PBC$ und $\\triangle PCA$.',
            highlightAction: 'expand',
            animation: {
              scene: 'geo-viviani-triangle',
              params: { stage: 0 },
              controls: [
                { id: 'px', label: 'x von P', min: -0.4, max: 0.4, step: 0.02, defaultValue: 0.08 },
                { id: 'py', label: 'y von P', min: 0.05, max: 0.85, step: 0.02, defaultValue: 0.34 },
              ],
            },
          },
          {
            id: 'geo-viv-s1',
            title: 'Dreiecksformel auf jedes Teildreieck anwenden',
            formulaLatex: 'A_{\\triangle ABC} = \\dfrac{1}{2}\\cdot a\\cdot d_1 + \\dfrac{1}{2}\\cdot a\\cdot d_2 + \\dfrac{1}{2}\\cdot a\\cdot d_3',
            ruleTag: 'Dreiecksfläche',
            whyDetail:
              'In jedem Teildreieck bildet eine Seite des ursprünglichen Dreiecks die Grundseite und das zugehörige Lot $d_i$ steht senkrecht darauf — es ist also exakt die Höhe dieses Teildreiecks. Da das Dreieck gleichseitig ist, haben alle drei Grundseiten dieselbe Länge $a$.',
            highlightAction: 'substitute',
            animation: {
              scene: 'geo-viviani-triangle',
              params: { stage: 1 },
            },
          },
          {
            id: 'geo-viv-s2',
            title: 'Gemeinsamen Faktor ausklammern',
            formulaLatex: 'A_{\\triangle ABC} = \\dfrac{1}{2}\\cdot a\\cdot (d_1 + d_2 + d_3)',
            ruleTag: 'Distributivgesetz',
            whyDetail:
              'Nur weil alle drei Seitenlängen identisch gleich $a$ sind, steht in jedem Summanden derselbe Vorfaktor $\\dfrac{1}{2}\\cdot a$ und lässt sich ausklammern.',
            highlightAction: 'factor',
            checkpoint: {
              prompt: 'Welche Voraussetzung des Dreiecks erlaubt genau diesen Ausklammer-Schritt?',
              options: [
                { id: 'eq', labelText: 'Alle drei Seiten sind gleich lang (a = b = c).' },
                { id: 'right', labelText: 'Das Dreieck besitzt einen rechten Winkel.' },
                { id: 'center', labelText: 'P liegt exakt im Schwerpunkt des Dreiecks.' },
              ],
              correctOptionId: 'eq',
              explanation:
                'Genau! Bei unterschiedlichen Seiten $a, b, c$ entstünde $\\dfrac{1}{2}(a d_1 + b d_2 + c d_3)$, sodass man keine gemeinsame Konstante ausklammern könnte.',
            },
            animation: {
              scene: 'geo-viviani-triangle',
              params: { stage: 2 },
            },
          },
          {
            id: 'geo-viv-s3',
            title: 'Mit Gesamthöhe H gleichsetzen und kürzen',
            formulaLatex: '\\dfrac{1}{2}\\cdot a\\cdot (d_1 + d_2 + d_3) = \\dfrac{1}{2}\\cdot a\\cdot H \\;\\Longrightarrow\\; d_1 + d_2 + d_3 = H',
            ruleTag: 'Kürzen (a > 0)',
            whyDetail:
              'Andererseits ist die Gesamtfläche des Dreiecks gleich $\\dfrac{1}{2}\\cdot a\\cdot H$. Da die Seitenlänge $a > 0$ ist, darf man beide Seiten durch $\\dfrac{1}{2}\\cdot a$ dividieren und erhält unmittelbar den Satz von Viviani.',
            highlightAction: 'cancel',
            animation: {
              scene: 'geo-viviani-triangle',
              params: { stage: 3 },
            },
          },
        ],
      },
      {
        id: 'geo-viv-resolution',
        type: 'resolution',
        title: 'Auflösung: Fläche bleibt Fläche',
        recapProblem: 'Warum blieb der gestapelte Balken $d_1 + d_2 + d_3$ beim Ziehen von $P$ unbeweglich auf Höhe $H$?',
        solutionStepsLatex: [
          'A_{\\text{ges}} = \\dfrac{1}{2}\\cdot a\\cdot d_1 + \\dfrac{1}{2}\\cdot a\\cdot d_2 + \\dfrac{1}{2}\\cdot a\\cdot d_3',
          '\\dfrac{1}{2}\\cdot a\\cdot H = \\dfrac{1}{2}\\cdot a\\cdot (d_1 + d_2 + d_3)',
          'd_1 + d_2 + d_3 = H',
        ],
        finalAnswer: 'Die Summe der drei Lote codiert die konstante Gesamtfläche des gleichseitigen Dreiecks.',
        takeaway: 'Flächenzerlegung verwandelt ein 2D-Geometrieproblem in eine einzige Zeile Algebra.',
        animation: {
          scene: 'geo-viviani-triangle',
          params: { stage: 3 },
          controls: [
            { id: 'px', label: 'x von P', min: -0.4, max: 0.4, step: 0.02, defaultValue: 0.0 },
            { id: 'py', label: 'y von P', min: 0.05, max: 0.85, step: 0.02, defaultValue: 0.33 },
          ],
        },
      },
      {
        id: 'geo-viv-ex-1',
        type: 'exercise',
        category: 'visual',
        title: 'Sonderfall am Rand',
        prompt: 'Ein Punkt $P$ liegt direkt auf der Grundseite $AB$ (also $d_1 = 0$) eines gleichseitigen Dreiecks mit Höhe $H = 6\\,\\text{cm}$. Wie groß ist $d_2 + d_3$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'a', latex: '6\\,\\text{cm}' },
            { id: 'b', latex: '3\\,\\text{cm}' },
            { id: 'c', latex: '4\\,\\text{cm}' },
            { id: 'd', text: 'Hängt davon ab, wo P auf AB liegt' },
          ],
          correctOptionId: 'a',
        },
        hint: 'Setze $d_1 = 0$ in $d_1 + d_2 + d_3 = H$ ein — der Satz gilt auch auf dem Rand!',
        solutionExplanation: 'Mit $d_1 = 0$ ergibt sich $0 + d_2 + d_3 = H = 6\\,\\text{cm}$, unabhängig davon, wo $P$ auf der Seite $AB$ liegt.',
      },
      {
        id: 'geo-viv-ex-2',
        type: 'exercise',
        category: 'calculation',
        title: 'Bausteine des Flächenbeweises',
        prompt: 'Setze die Gleichung für die Gesamtfläche aus den drei Teildreiecken zusammen:',
        interaction: {
          kind: 'term-chips',
          chips: ['\\dfrac{1}{2}\\cdot a', '\\cdot', '(d_1 + d_2 + d_3)', '=', '\\dfrac{1}{2}\\cdot a\\cdot H', '+\\,a^2'],
          correctSequence: ['\\dfrac{1}{2}\\cdot a', '\\cdot', '(d_1 + d_2 + d_3)', '=', '\\dfrac{1}{2}\\cdot a\\cdot H'],
        },
        hint: 'Links steht das ausgeklammerte Produkt aus Grundseite und Lotsumme, rechts die Gesamtfläche.',
        solutionExplanation: 'Beide Seiten beschreiben $A_{\\triangle ABC}$. Division durch $\\dfrac{1}{2}\\cdot a > 0$ liefert sofort $d_1 + d_2 + d_3 = H$.',
      },
      {
        id: 'geo-viv-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Punkt P außerhalb des Dreiecks',
        prompt: 'Ziehe $P$ unter die Grundseite $AB$ nach außen. Gilt der Satz von Viviani dort noch?',
        animation: {
          scene: 'geo-viviani-triangle',
          controls: [
            { id: 'px', label: 'x von P', min: -0.5, max: 0.5, step: 0.02, defaultValue: 0.05 },
            { id: 'py', label: 'y von P (auch < 0!)', min: -0.22, max: 0.85, step: 0.02, defaultValue: -0.14 },
          ],
        },
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'signed', text: 'Ja, wenn das äußere Lot negativ gezählt wird (vorzeichenbehaftete Abstände).' },
            { id: 'never', text: 'Nein, außerhalb gibt es gar keinen Zusammenhang mehr.' },
            { id: 'abs', text: 'Ja, auch mit rein positiven Beträgen |d₁| + |d₂| + |d₃| = H.' },
          ],
          correctOptionId: 'signed',
        },
        hint: 'Beobachte im Canvas das rot gestrichelte Lot $d_1 < 0$: Die Fläche $\\triangle PAB$ liegt nun außerhalb und muss subtrahiert werden.',
        solutionExplanation:
          'Liegt $P$ außerhalb, muss die überstehende Teilfläche abgezogen werden: $A_{ABC} = A_{PBC} + A_{PCA} - A_{PAB}$. Mit vorzeichenbehafteten Abständen gilt $d_1 + d_2 + d_3 = H$ weiterhin exakt!',
      },
      {
        id: 'geo-viv-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Viviani',
        keyTakeaways: [
          'Im gleichseitigen Dreieck ist die Summe der drei Lotabstände jedes inneren Punkts $P$ konstant gleich der Höhe $H$.',
          'Der Beweis nutzt nur Flächen-Additivität und das Ausklammern der gleichen Seitenlänge $a$.',
          'Außerhalb des Dreiecks gilt der Satz weiter, wenn man überstehende Abstände negativ zählt.',
        ],
        keyFormulasLatex: [
          { label: 'Viviani-Invarianz', latex: 'd_1 + d_2 + d_3 = H = \\dfrac{\\sqrt{3}}{2}\\cdot a' },
          { label: 'Vektor-Verallgemeinerung', latex: '\\sum_{i=1}^{n} \\vec{n}_i = \\vec{0} \\implies \\sum_{i=1}^{n} d_i = \\text{konst.}' },
        ],
        pitfallWarning:
          'Der Satz gilt NICHT für beliebige ungleichseitige Dreiecke: Ohne $a = b = c$ lässt sich die Seitenlänge nicht mehr aus der Flächensumme ausklammern.',
      },
    ],
  },

  // =========================================================================
  // 2. SATZ VON CEVA
  // =========================================================================
  {
    id: 'geo-02-ceva',
    courseId: 'geometry',
    moduleId: 'geo-m1-triangles',
    order: 2,
    title: 'Satz von Ceva',
    subtitle: 'Wann sich drei Ecktransversalen in einem einzigen Punkt schneiden',
    estimatedMinutes: 6,
    concepts: ['Ecktransversalen (Cevianen)', 'Flächenverhältnisse & Teleskopprodukt'],
    keywords: ['Ceva', 'Ecktransversale', 'Schwerpunkt', 'Höhenschnittpunkt', 'Flächenverhältnis'],
    cards: [
      {
        id: 'geo-ceva-problem',
        type: 'problem',
        badge: 'Dreiecks-Konkurrenz',
        title: 'Drei Linien, ein Treffpunkt',
        story:
          'Ziehe den gemeinsamen Schnittpunkt $P$ im Dreieck $ABC$ frei umher. Die drei Ecktransversalen $AD, BE, CF$ teilen jede Dreiecksseite in einen blauen und einen orangen Abschnitt.',
        question:
          'Alle sechs Teilstrecken verändern sich wild — doch warum ergibt das Produkt der drei Seitenverhältnisse immer exakt $1$?',
        animation: {
          scene: 'geo-ceva-triangle',
          controls: [
            { id: 'u', label: 'Gewicht A (u)', min: 0.1, max: 0.75, step: 0.02, defaultValue: 0.34 },
            { id: 'v', label: 'Gewicht B (v)', min: 0.1, max: 0.75, step: 0.02, defaultValue: 0.32 },
          ],
        },
      },
      {
        id: 'geo-ceva-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Ceva (1678)',
        explanation:
          'Die drei Ecktransversalen $AD, BE, CF$ eines Dreiecks $ABC$ schneiden sich **genau dann** in einem gemeinsamen Punkt $P$ (oder sind parallel), wenn das zyklische Produkt der Teilverhältnisse gleich $1$ ist.',
        formulaLatex: '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = 1',
        prerequisites: ['Flächen-Additivität'],
        sideCards: [
          {
            id: 'geo-ceva-special-points',
            tabLabel: '3 Klassiker',
            kind: 'deep-dive',
            title: 'Schwerpunkt, Inkreis & Höhenschnittpunkt in 10 Sekunden',
            body: '1) **Seitenhalbierende:** Jedes Verhältnis ist $1$, also $1\\cdot 1\\cdot 1 = 1$ → Schwerpunkt existiert! 2) **Winkelhalbierende:** Nach dem Winkelhalbierendensatz gilt $\\dfrac{BD}{DC} = \\dfrac{c}{b}$, zyklisch multipliziert $\\dfrac{c}{b}\\cdot\\dfrac{a}{c}\\cdot\\dfrac{b}{a} = 1$ → Inkreismittelpunkt existiert! 3) **Höhen:** $BD = c\\cos\\beta$ usw. → Höhenschnittpunkt existiert!',
            formulaLatex: '\\dfrac{c}{b}\\cdot\\dfrac{a}{c}\\cdot\\dfrac{b}{a} = 1',
          },
        ],
      },
      {
        id: 'geo-ceva-derivation',
        type: 'derivation',
        title: 'Flächen- & Teleskopbeweis',
        goalLatex: '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = 1',
        intro:
          'Wir übersetzen jedes Längenverhältnis auf dem Rand in das Verhältnis zweier Dreiecksflächen im Inneren — danach kürzt sich alles zyklisch weg!',
        steps: [
          {
            id: 'geo-ceva-s0',
            title: 'Gleiche Höhe → Längenverhältnis = Flächenverhältnis',
            formulaLatex: '\\dfrac{BD}{DC} = \\dfrac{A_{\\triangle ABD}}{A_{\\triangle ACD}} \\quad\\text{und}\\quad \\dfrac{BD}{DC} = \\dfrac{A_{\\triangle PBD}}{A_{\\triangle PCD}}',
            ruleTag: 'Flächen-Additivität',
            whyDetail:
              'Die Dreiecke $\\triangle ABD$ und $\\triangle ACD$ teilen dieselbe Höhe $h_A$ von $A$ auf die Gerade $BC$. Daher kürzt sich $\\dfrac{1}{2}\\cdot h_A$ heraus. Exakt dasselbe gilt für $\\triangle PBD$ und $\\triangle PCD$ mit gemeinsamer Höhe $h_P$.',
            highlightAction: 'expand',
            animation: {
              scene: 'geo-ceva-triangle',
              params: { stage: 0 },
              controls: [
                { id: 'u', label: 'u', min: 0.1, max: 0.75, step: 0.02, defaultValue: 0.34 },
                { id: 'v', label: 'v', min: 0.1, max: 0.75, step: 0.02, defaultValue: 0.32 },
              ],
            },
          },
          {
            id: 'geo-ceva-s1',
            title: 'Subtraktion der Teilflächen (Proportionalitäts-Trick)',
            formulaLatex: '\\dfrac{BD}{DC} = \\dfrac{A_{\\triangle ABD} - A_{\\triangle PBD}}{A_{\\triangle ACD} - A_{\\triangle PCD}} = \\dfrac{A_{\\triangle ABP}}{A_{\\triangle ACP}}',
            ruleTag: 'Verhältnis-Differenz',
            whyDetail:
              'Gilt $\\dfrac{x}{y} = \\dfrac{u}{v} = k$, so ist $x - u = k y - k v = k(y - v)$, also $\\dfrac{x-u}{y-v} = k$. Zieht man $\\triangle PBD$ von $\\triangle ABD$ ab, bleibt exakt $\\triangle ABP$ übrig; rechts bleibt $\\triangle ACP$.',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Welche zwei inneren Dreiecke bleiben nach dem Abziehen von $\\triangle PBD$ und $\\triangle PCD$ übrig?',
              options: [
                { id: 'abp', labelLatex: '\\triangle ABP \\text{ und } \\triangle ACP' },
                { id: 'bcp', labelLatex: '\\triangle BCP \\text{ und } \\triangle ABC' },
                { id: 'def', labelLatex: '\\triangle DEF \\text{ und } \\triangle PBF' },
              ],
              correctOptionId: 'abp',
              explanation:
                'Genau! Die Strecke $AD$ läuft durch $P$, also zerfällt $\\triangle ABD$ in $\\triangle ABP$ und $\\triangle PBD$.',
            },
            animation: {
              scene: 'geo-ceva-triangle',
              params: { stage: 1 },
            },
          },
          {
            id: 'geo-ceva-s2',
            title: 'Zyklisch wiederholen & teleskopartig kürzen',
            formulaLatex: '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = \\dfrac{A_{\\triangle CAP}}{A_{\\triangle CBP}}\\cdot\\dfrac{A_{\\triangle ABP}}{A_{\\triangle ACP}}\\cdot\\dfrac{A_{\\triangle BCP}}{A_{\\triangle BAP}} = 1',
            ruleTag: 'Teleskop-Kürzung',
            whyDetail:
              'Da jede der drei inneren Flächen $A_{\\triangle ABP}$, $A_{\\triangle BCP}$ und $A_{\\triangle CAP}$ genau einmal im Zähler und einmal im Nenner auftaucht (und alle $> 0$ sind), kürzt sich das gesamte Produkt zu exakt $1$.',
            highlightAction: 'cancel',
            animation: {
              scene: 'geo-ceva-triangle',
              params: { stage: 2 },
            },
          },
          {
            id: 'geo-ceva-s3',
            title: 'Rückrichtung durch Eindeutigkeit des Teilpunkts',
            formulaLatex: '\\dfrac{AF\'}{F\'B} = \\dfrac{AF}{FB} \\;\\Longrightarrow\\; F\' = F',
            ruleTag: 'Eindeutigkeit',
            whyDetail:
              'Gilt umgekehrt das Produkt $= 1$, definieren wir $P = AD \\cap BE$ und schneiden die Gerade $CP$ mit $AB$ im Punkt $F\'$. Nach der Hinrichtung erfüllt $F\'$ dasselbe Verhältnis wie $F$ auf der Strecke $AB$ — folglich fallen $F\'$ und $F$ zusammen!',
            highlightAction: 'limit',
            animation: {
              scene: 'geo-ceva-triangle',
              params: { stage: 3 },
            },
          },
        ],
      },
      {
        id: 'geo-ceva-resolution',
        type: 'resolution',
        title: 'Auflösung: Ein geschlossener Flächenkreis',
        recapProblem: 'Warum blieb das Produkt der drei Seitenverhältnisse immer $1{,}00$?',
        solutionStepsLatex: [
          '\\dfrac{BD}{DC} = \\dfrac{A_{\\triangle ABP}}{A_{\\triangle ACP}},\\quad \\dfrac{CE}{EA} = \\dfrac{A_{\\triangle BCP}}{A_{\\triangle BAP}},\\quad \\dfrac{AF}{FB} = \\dfrac{A_{\\triangle CAP}}{A_{\\triangle CBP}}',
          '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = 1',
        ],
        finalAnswer: 'Jede der drei inneren Dreiecksflächen steht einmal im Zähler und einmal im Nenner und kürzt sich exakt heraus.',
        takeaway: 'Mit Ceva beweist man die Existenz fast aller „merkwürdigen Punkte“ im Dreieck in 2 Zeilen.',
        animation: {
          scene: 'geo-ceva-triangle',
          params: { stage: 2 },
          controls: [
            { id: 'u', label: 'u', min: 0.1, max: 0.75, step: 0.02, defaultValue: 0.33 },
            { id: 'v', label: 'v', min: 0.1, max: 0.75, step: 0.02, defaultValue: 0.33 },
          ],
        },
      },
      {
        id: 'geo-ceva-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Fehlendes Verhältnis berechnen',
        prompt: 'Drei Cevianen schneiden sich in $P$. Gegeben sind $\\dfrac{AF}{FB} = \\dfrac{2}{3}$ und $\\dfrac{BD}{DC} = \\dfrac{3}{4}$. Wie groß muss $\\dfrac{CE}{EA}$ sein?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'two', latex: '\\dfrac{2}{1} = 2' },
            { id: 'half', latex: '\\dfrac{1}{2}' },
            { id: 'one', latex: '1' },
            { id: 'four', latex: '\\dfrac{4}{3}' },
          ],
          correctOptionId: 'two',
        },
        hint: 'Setze in $\\dfrac{2}{3}\\cdot\\dfrac{3}{4}\\cdot\\dfrac{CE}{EA} = 1$ ein und kürze die $3$.',
        solutionExplanation: '$\\dfrac{2}{3}\\cdot\\dfrac{3}{4} = \\dfrac{1}{2}$. Damit das Gesamtprodukt $1$ ergibt, muss $\\dfrac{CE}{EA} = 2$ sein.',
      },
      {
        id: 'geo-ceva-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Schwerpunkt als Spezialfall',
        prompt: 'Wähle die Gewichte $u = v = \\dfrac{1}{3}$ (Mitte). Welches Seitenverhältnis gilt dann an jeder der drei Seiten?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: '1', latex: '1 : 1' },
            { id: '2', latex: '2 : 1' },
            { id: '3', latex: '3 : 1' },
          ],
          correctOptionId: '1',
        },
        hint: 'Die Seitenhalbierenden treffen jede Seite genau in ihrem Mittelpunkt.',
        solutionExplanation: 'Bei $u = v = w = \\dfrac{1}{3}$ ist $P$ der Schwerpunkt; $D, E, F$ sind die Seitenmitten, also gilt jedes Verhältnis $= 1$.',
      },
      {
        id: 'geo-ceva-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Vorzeichen beim Satz von Menelaos',
        prompt: 'Was ändert sich an der Ceva-Bedingung, wenn drei Punkte $D, E, F$ statt konkurrierender Cevianen auf **einer gemeinsamen Geraden** liegen (Satz von Menelaos)?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'neg', text: 'Mit gerichteten Strecken wird das Produkt zu −1 statt +1.' },
            { id: 'zero', text: 'Das Produkt wird immer 0.' },
            { id: 'same', text: 'Es bleibt identisch +1 mit genau denselben Vorzeichen.' },
          ],
          correctOptionId: 'neg',
        },
        hint: 'Eine Gerade, die durch ein Dreieck geht, schneidet zwei Seiten innen und die dritte Seite nur in ihrer Verlängerung außen (1 negatives Teilverhältnis!).',
        solutionExplanation:
          'Bei gerichteten Strecken hat ein äußerer Teilpunkt negatives Vorzeichen. Beim Satz von Menelaos ist das Produkt daher $-1$, während es bei Ceva $+1$ ist.',
      },
      {
        id: 'geo-ceva-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Ceva',
        keyTakeaways: [
          'Drei Ecktransversalen treffen sich genau dann in einem Punkt, wenn $\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = 1$.',
          'Der Beweis ersetzt Seitenverhältnisse durch Verhältnisse innerer Dreiecksflächen, die sich zyklisch wegkürzen.',
          'Die Rückrichtung folgt aus der Eindeutigkeit des Teilpunkts auf einer Strecke.',
        ],
        keyFormulasLatex: [
          { label: 'Ceva-Kriterium', latex: '\\dfrac{AF}{FB}\\cdot\\dfrac{BD}{DC}\\cdot\\dfrac{CE}{EA} = 1' },
        ],
        pitfallWarning:
          'Achte auf die **zyklische Umlaufrichtung** $A \\to F \\to B \\to D \\to C \\to E \\to A$! Vertauscht man Zähler und Nenner bei nur einem Bruch, stimmt das Produkt nicht mehr.',
      },
    ],
  },

  // =========================================================================
  // 3. SATZ VON PTOLEMÄUS
  // =========================================================================
  {
    id: 'geo-03-ptolemy',
    courseId: 'geometry',
    moduleId: 'geo-m2-circles',
    order: 3,
    title: 'Satz von Ptolemäus',
    subtitle: 'Die magische Diagonalen-Identität ac + bd = ef im Sehnenviereck',
    estimatedMinutes: 6,
    concepts: ['Sehnenviereck & Umfangswinkelsatz', 'Hilfspunkt-Konstruktion & Ähnlichkeit'],
    keywords: ['Ptolemäus', 'Sehnenviereck', 'Umfangswinkelsatz', 'Ähnlichkeit', 'Pythagoras'],
    cards: [
      {
        id: 'geo-ptol-problem',
        type: 'problem',
        badge: 'Kreis-Juwel',
        title: 'Gegenseiten gegen Diagonalen',
        story:
          'Vier Punkte $A, B, C, D$ liegen auf einem gemeinsamen Umkreis. Ziehe die Ecken $B$ und $D$ entlang des Kreises und beobachte die beiden Balken rechts!',
        question:
          'Warum ist die Summe der Produkte gegenüberliegender Seiten $a\\cdot c + b\\cdot d$ immer exakt gleich dem Produkt der beiden Diagonalen $e\\cdot f$?',
        animation: {
          scene: 'geo-ptolemy-cyclic',
          controls: [
            { id: 'angB', label: 'Winkel Ecke B', min: 2.95, max: 4.6, step: 0.05, defaultValue: 3.85 },
            { id: 'angD', label: 'Winkel Ecke D', min: 0.2, max: 2.0, step: 0.05, defaultValue: 0.92 },
          ],
        },
      },
      {
        id: 'geo-ptol-concept-1',
        type: 'concept',
        conceptIndex: 1,
        title: 'Der Satz von Ptolemäus',
        explanation:
          'In jedem **Sehnenviereck** $ABCD$ (alle 4 Ecken liegen auf einem Kreis) mit Seiten $a, b, c, d$ und Diagonalen $e, f$ gilt:',
        formulaLatex: 'a\\cdot c + b\\cdot d = e\\cdot f',
        prerequisites: ['Sehnenviereck', 'Umfangswinkelsatz', 'WW-Ähnlichkeit'],
        sideCards: [
          {
            id: 'geo-ptol-special-cases',
            tabLabel: 'Pythagoras & sin(α+β)',
            kind: 'deep-dive',
            title: 'Zwei Mega-Sätze als Spezialfälle von Ptolemäus',
            body: '1) **Rechteck im Kreis:** $a=c$, $b=d$, $e=f$ → $a^2 + b^2 = e^2$ (**Satz des Pythagoras**!). 2) **Diagonale $f = 1$ als Durchmesser:** Nach Thales entstehen rechtwinklige Dreiecke mit Seiten $\\sin\\alpha, \\cos\\alpha, \\sin\\beta, \\cos\\beta$ → Ptolemäus liefert direkt das **Additionstheorem** $\\sin(\\alpha+\\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$!',
            formulaLatex: '\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta',
          },
        ],
      },
      {
        id: 'geo-ptol-derivation',
        type: 'derivation',
        title: 'Klassischer Ähnlichkeitsbeweis',
        goalLatex: 'AB\\cdot CD + BC\\cdot DA = AC\\cdot BD',
        intro:
          'Wir zerlegen die Diagonale $AC$ durch einen cleveren Hilfspunkt $K$ in zwei Stücke $AK + KC$, die jeweils über ähnliche Dreiecke berechnet werden.',
        steps: [
          {
            id: 'geo-ptol-s0',
            title: 'Hilfspunkt K auf der Diagonale AC wählen',
            formulaLatex: '\\text{Wähle } K \\in AC \\text{ mit } \\angle ABK = \\angle DBC',
            ruleTag: 'Hilfskonstruktion',
            whyDetail:
              'Da $\\angle DBC < \\angle ABC$ ist, liegt der Strahl unter dem Winkel $\\angle ABK = \\angle DBC$ im Inneren des Dreiecks $ABC$ und schneidet die Diagonale $AC$ in einem inneren Punkt $K$.',
            highlightAction: 'expand',
            animation: {
              scene: 'geo-ptolemy-cyclic',
              params: { stage: 0 },
              controls: [
                { id: 'angB', label: 'Winkel B', min: 2.95, max: 4.6, step: 0.05, defaultValue: 3.85 },
                { id: 'angD', label: 'Winkel D', min: 0.2, max: 2.0, step: 0.05, defaultValue: 0.92 },
              ],
            },
          },
          {
            id: 'geo-ptol-s1',
            title: 'Erstes Paar ähnlicher Dreiecke (Umfangswinkel über BC)',
            formulaLatex: '\\triangle ABK \\sim \\triangle DBC \\;\\Longrightarrow\\; \\dfrac{AK}{AB} = \\dfrac{CD}{BD} \\;\\Longrightarrow\\; AB\\cdot CD = AK\\cdot BD',
            ruleTag: 'Umfangswinkelsatz',
            whyDetail:
              'Über der Sehne $BC$ sind die Umfangswinkel $\\angle BAC$ und $\\angle BDC$ gleich groß. Zusammen mit unserer Konstruktion $\\angle ABK = \\angle DBC$ stimmen zwei Winkel überein (WW-Ähnlichkeit).',
            highlightAction: 'substitute',
            checkpoint: {
              prompt: 'Warum gilt im Sehnenviereck zwingend $\\angle BAC = \\angle BDC$?',
              options: [
                { id: 'inscribed', labelText: 'Beide sind Umfangswinkel über derselben Sehne BC.' },
                { id: 'parallel', labelText: 'Weil AB parallel zu CD ist.' },
                { id: 'sym', labelText: 'Weil alle Seiten gleich lang sind.' },
              ],
              correctOptionId: 'inscribed',
              explanation:
                'Genau! Der Umfangswinkelsatz gilt nur, weil alle 4 Punkte auf einem gemeinsamen Kreis liegen — hier steckt die Sehnenviereck-Voraussetzung!',
            },
            animation: {
              scene: 'geo-ptolemy-cyclic',
              params: { stage: 1 },
            },
          },
          {
            id: 'geo-ptol-s2',
            title: 'Zweites Paar ähnlicher Dreiecke (Winkel-Addition)',
            formulaLatex: '\\triangle ABD \\sim \\triangle KBC \\;\\Longrightarrow\\; \\dfrac{KC}{BC} = \\dfrac{DA}{BD} \\;\\Longrightarrow\\; BC\\cdot DA = KC\\cdot BD',
            ruleTag: 'WW-Ähnlichkeit',
            whyDetail:
              'Addiert man auf beiden Seiten von $\\angle ABK = \\angle DBC$ den Zwischenwinkel $\\angle KBD$, erhält man $\\angle ABD = \\angle KBC$. Zudem gilt $\\angle BDA = \\angle BCA$ (Umfangswinkel über Sehne $AB$). Wieder greift WW-Ähnlichkeit!',
            highlightAction: 'substitute',
            animation: {
              scene: 'geo-ptolemy-cyclic',
              params: { stage: 2 },
            },
          },
          {
            id: 'geo-ptol-s3',
            title: 'Beide Produktgleichungen addieren und ausklammern',
            formulaLatex: 'AB\\cdot CD + BC\\cdot DA = AK\\cdot BD + KC\\cdot BD = (AK + KC)\\cdot BD',
            ruleTag: 'Distributivgesetz',
            whyDetail:
              'Wir addieren die linke und rechte Seite der beiden gewonnenen Gleichungen und klammern die gemeinsame Diagonale $BD$ aus.',
            highlightAction: 'factor',
            animation: {
              scene: 'geo-ptolemy-cyclic',
              params: { stage: 3 },
            },
          },
          {
            id: 'geo-ptol-s4',
            title: 'Teilstrecken zur Diagonale AC zusammenfügen',
            formulaLatex: 'AB\\cdot CD + BC\\cdot DA = AC\\cdot BD \\quad\\Longleftrightarrow\\quad a\\cdot c + b\\cdot d = e\\cdot f',
            ruleTag: 'Strecken-Additivität',
            whyDetail:
              'Da $K$ auf der Strecke $AC$ liegt, gilt exakt $AK + KC = AC$. Damit ist der Satz von Ptolemäus vollständig bewiesen!',
            highlightAction: 'cancel',
            animation: {
              scene: 'geo-ptolemy-cyclic',
              params: { stage: 4 },
            },
          },
        ],
      },
      {
        id: 'geo-ptol-resolution',
        type: 'resolution',
        title: 'Auflösung: Zwei Ähnlichkeiten schließen die Lücke',
        recapProblem: 'Warum blieben $a\\cdot c + b\\cdot d$ und $e\\cdot f$ auf dem Kreis immer exakt gleich?',
        solutionStepsLatex: [
          'a\\cdot c = AK\\cdot f \\quad\\text{und}\\quad b\\cdot d = KC\\cdot f',
          'a\\cdot c + b\\cdot d = (AK + KC)\\cdot f = e\\cdot f',
        ],
        finalAnswer: 'Die beiden Gegenseitenprodukte zerschneiden das Diagonalenprodukt $e\\cdot f$ exakt am Hilfspunkt $K$.',
        takeaway: 'Ein einziger cleverer Hilfspunkt $K$ verwandelt eine Kreis-Identität in zwei Dreiecks-Ähnlichkeiten.',
        animation: {
          scene: 'geo-ptolemy-cyclic',
          params: { stage: 4 },
        },
      },
      {
        id: 'geo-ptol-ex-1',
        type: 'exercise',
        category: 'calculation',
        title: 'Diagonale berechnen',
        prompt: 'Ein Sehnenviereck hat die Seiten $a = 3$, $b = 4$, $c = 5$, $d = 6$ und eine Diagonale $e = 7$. Wie lang ist die zweite Diagonale $f$?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ans', latex: '\\dfrac{39}{7}' },
            { id: 'b', latex: '\\dfrac{38}{7}' },
            { id: 'c', latex: '5' },
            { id: 'd', latex: '\\dfrac{42}{7} = 6' },
          ],
          correctOptionId: 'ans',
        },
        hint: 'Setze in $a\\cdot c + b\\cdot d = e\\cdot f$ ein: $3\\cdot 5 + 4\\cdot 6 = 7\\cdot f$.',
        solutionExplanation: '$a\\cdot c + b\\cdot d = 15 + 24 = 39$. Division durch $e = 7$ ergibt $f = \\dfrac{39}{7}$.',
      },
      {
        id: 'geo-ptol-ex-2',
        type: 'exercise',
        category: 'visual',
        title: 'Pythagoras aus Ptolemäus',
        prompt: 'Welcher berühmte Satz entsteht, wenn das Sehnenviereck ein **Rechteck** mit Seiten $a, b$ und Diagonale $e$ ist?',
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'pyth', latex: 'a^2 + b^2 = e^2 \\text{ (Pythagoras)}' },
            { id: 'thales', latex: 'a + b = e' },
            { id: 'heron', latex: 'a\\cdot b = e^2' },
          ],
          correctOptionId: 'pyth',
        },
        hint: 'Im Rechteck sind gegenüberliegende Seiten gleich ($c = a$, $d = b$) und beide Diagonalen gleich lang ($f = e$).',
        solutionExplanation: 'Einsetzen in $ac + bd = ef$ liefert sofort $a\\cdot a + b\\cdot b = e\\cdot e$, also $a^2 + b^2 = e^2$!',
      },
      {
        id: 'geo-ptol-ex-3',
        type: 'exercise',
        category: 'edge-case',
        title: 'Randfall: Ecke D liegt NICHT auf dem Kreis',
        prompt: 'Verschiebe Punkt $D$ vom Umkreis weg (siehe Grafik mit rotem Punkt $D$). Welche Beziehung gilt für ein allgemeines Viereck?',
        animation: {
          scene: 'geo-ptolemy-cyclic',
          params: { offCircleScale: 1.28 },
        },
        interaction: {
          kind: 'multiple-choice',
          options: [
            { id: 'ineq', latex: 'a\\cdot c + b\\cdot d > e\\cdot f \\text{ (Ptolemäische Ungleichung)}' },
            { id: 'lt', latex: 'a\\cdot c + b\\cdot d < e\\cdot f' },
            { id: 'eq', latex: 'a\\cdot c + b\\cdot d = e\\cdot f \\text{ gilt immer}' },
          ],
          correctOptionId: 'ineq',
        },
        hint: 'Ohne gemeinsamen Kreis liegt der Hilfspunkt $K$ nicht mehr auf der Geraden $AC$ — es greift die Dreiecksungleichung $AK + KC > AC$!',
        solutionExplanation:
          'Liegt $D$ nicht auf dem Umkreis, liegt $K$ neben der Diagonale $AC$, sodass nach der Dreiecksungleichung $AK + KC > AC$ gilt → $a\\cdot c + b\\cdot d > e\\cdot f$!',
      },
      {
        id: 'geo-ptol-summary',
        type: 'summary',
        title: 'Merksatz: Satz von Ptolemäus',
        keyTakeaways: [
          'In jedem Sehnenviereck gilt $a\\cdot c + b\\cdot d = e\\cdot f$.',
          'Der Beweis konstruiert $K \\in AC$ mit $\\angle ABK = \\angle DBC$ und nutzt zweimal Umfangswinkelsatz + WW-Ähnlichkeit.',
          'Für Nicht-Sehnenvierecke gilt strikt die Ptolemäische Ungleichung $a\\cdot c + b\\cdot d > e\\cdot f$.',
        ],
        keyFormulasLatex: [
          { label: 'Satz von Ptolemäus', latex: 'a\\cdot c + b\\cdot d = e\\cdot f' },
          { label: 'Allgemeines Viereck', latex: 'a\\cdot c + b\\cdot d \\ge e\\cdot f' },
        ],
        pitfallWarning:
          'Nicht verwechseln: Es werden immer **gegenüberliegende** Seiten miteinander multipliziert ($a\\cdot c$ und $b\\cdot d$), nicht benachbarte!',
      },
    ],
  },
];
