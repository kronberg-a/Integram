# Spezifikation: Mathe* (`MA* + maE` – Heinrich-Hertz-Gymnasium Berlin) in Integram

Verbindliche Produkt-, Didaktik- und Architektur-Spezifikation für den inhaltlichen und fachlichen Ausbau von **Integram** auf das Niveau des profilierten Leistungskurses **Mathe\*** (`MA* + maE`, orientiert an *Analysis I* & *Lineare Algebra I* der HU Berlin).

**Offizielle Quelle:** Schulinterner Rahmenlehrplan des Heinrich-Hertz-Gymnasiums Berlin (`MA-SIC-ErwGK-SpezLK.pdf`, abrufbar über `hhgym.de/mathe-kurs/`).

---

## 1. Kernentscheidungen (abgestimmt)

1. **Einheitliche Themenmenge + Filter (`LearnPage.tsx`):**
   * Statt immer mehr verschachtelte Tabs anzulegen, zeigt Integram eine **einheitliche Themenmenge** (Single Source of Truth) mit einer schnellen, einhändig bedienbaren **Filter-Leiste**.
   * Bestehende Lektionen werden per Metadaten (`matheSternBlocks`) direkt in den Filter `Mathe* (HHG)` eingehängt – **keine Duplikate**, geteilter Lernfortschritt.
2. **3-Wellen-Rollout:**
   * **Welle 1 (Start 1. Semester):** `maE` (Folgen, Induktion, Vollständigkeit, $\varepsilon$-$\delta$-Stetigkeit, abstrakte Vektorräume, Gauß-LGS) + `MA-1+`-Vertiefungen (13 neue Lektionen) + Filter-UI + `proof-builder` + `Beweis-Check`.
   * **Welle 2 (2. & 3. Semester):** `MA-2+` (Komplexe Zahlen $\mathbb{C}$, $\ln(x) := \int_1^x \frac{1}{t}\,dt$, Taylor-Restglied, Arcus/DGL) + `MA-3+` (Affiner Raum, Cauchy-Schwarz, Kugeln, Dimensionssatz, Markov-Ketten) (8 neue Lektionen).
   * **Welle 3 (Stochastik\* – 2. & 4. Semester):** Neuer Kurs `stochastik` (Bayes, Zufallsgrößen, Tschebyschew, Binomial-/Normalverteilung, GdgZ, Zentraler Grenzwertsatz, Hypothesentests & Konfidenzintervalle) (8 neue Lektionen).
3. **Zwei neue Mathe\*-Kernmechaniken:**
   * **Beweis-Builder (`proof-builder`)** als neues Interaktionsformat in `ExerciseCard`.
   * **Mathe\*-Beweis-Check (`proof-check`)** als neuer 3. Modus in `PracticePage.tsx` (neben `Radar` und `Classic`).

---

## 2. Navigation & Datenmodell: Gesamte Themenmenge + Filter

### 2.1 Typ-Erweiterungen (`app/src/types/lesson.ts`)

```ts
export type CourseId =
  | 'mae'
  | 'stochastik'
  | 'tech1'
  | 'tech2'
  | 'tech3'
  | 'precalc'
  | 'calc1'
  | 'calc2'
  | 'calc3'
  | 'geometry'
  | 'linalg';

export type MatheSternBlock = 'maE' | 'MA-1+' | 'MA-2+' | 'MA-3+' | 'MA-4+';

export interface Lesson {
  // ... bestehende Felder ...
  /** Optional: Zugehörigkeit zu offiziellen HHG-Mathe*-Blöcken (Single Source of Truth) */
  matheSternBlocks?: MatheSternBlock[];
  /** Optional: Kurzer Hinweis, ob ein Pflicht-Beweis enthalten ist */
  hasRigorousProof?: boolean;
}
```

### 2.2 Filter-Architektur in `LearnPage.tsx`

Im Modus **`Kurse` / `Themen`** ersetzt eine **flache Filter-Leiste** die starre 2-Zeilen-Domain-Hierarchie:

1. **Hauptfilter-Chips (1 horizontal scrollbare Zeile, einhändig auf 360px):**
   * `Alle` *(zeigt die gesamte Themenmenge, sauber nach Kurs-Modulen gruppiert)*
   * `Mathe* (HHG)` *(Highlight-Chip; filtert auf alle Lektionen mit `matheSternBlocks` und gruppiert nach `maE`, `MA-1+`, `MA-2+`, `MA-3+`, `MA-4+`)*
   * `Analysis` *(Precalc, Calc 1, Calc 2, Calc 3)*
   * `Techniken` *(Techniken 1–3)*
   * `Geo & LinAlg` *(Geometrie, Vektoren & Matrizen)*
   * `Stochastik*` *(Stochastik I & II)*
2. **Kontext-Subfilter (nur sichtbar, wenn ein Bereichsfilter aktiv ist):**
   * Bei `Mathe* (HHG)`: `Alle MA*` | `maE` | `MA-1+` | `MA-2+` | `MA-3+` | `MA-4+`
   * Bei `Analysis`: `Alle` | `Precalc` | `Calc 1` | `Calc 2` | `Calc 3`
   * Bei `Techniken`: `Alle` | `Tech 1` | `Tech 2` | `Tech 3`
   * Bei `Geo & LinAlg`: `Alle` | `Geometrie` | `Vektoren & Matrizen`
   * Bei `Alle`: optionaler Quick-Toggle `Nur offene` (blendet abgeschlossene Lektionen aus).
3. **Karten-Metadaten:**
   * Lektionen mit `matheSternBlocks` tragen ein dezentes, monochromes Pill-Badge (z. B. `maE` oder `MA-1+`), damit man auch im `Alle`-Filter sofort sieht, was Mathe\*-relevant ist.
4. **Reise-Modus (`journey.ts`):**
   * `JourneyTrack` wird erweitert auf `'analysis' | 'geo-linalg' | 'mathe-stern'`.
   * Der Track **`Mathe* (HHG)`** führt chronologisch durch die 5 HHG-Blöcke (`maE` $\to$ `MA-1+` $\to$ `MA-2+` $\to$ `MA-3+` $\to$ `MA-4+`).

---

## 3. Die 2 neuen Mathe\*-Mechaniken

### 3.1 Beweis-Builder (`proof-builder` in `ExerciseCard`)

Ergänzt `MultipleChoiceExercise | TermChipsExercise | SliderExercise` in `app/src/types/lesson.ts`:

```ts
export interface ProofBuilderStepOption {
  id: string;
  /** Kurze Rolle, z. B. "Induktionsanfang", "Abschätzung", "Widerspruch" */
  label: string;
  /** Mathematischer Schritt (LaTeX + Text via MathText) */
  content: string;
  /** Spezifisches Feedback, falls dieser Distraktor oder Schritt falsch platziert wird */
  wrongReason?: string;
}

export interface ProofBuilderExercise {
  kind: 'proof-builder';
  /** Zu beweisende Aussage (LaTeX) */
  claimLatex: string;
  /** Alle anklickbaren Bausteine (inkl. 1–2 Distraktoren) */
  steps: ProofBuilderStepOption[];
  /** Korrekte geordnete ID-Folge der Beweisschritte */
  correctOrder: string[];
}
```

* **Mobile UX (`ExerciseCardView.tsx`):**
  * Oben kompakte „Behauptung“-Box (`claimLatex`).
  * Darunter nummerierte Beweis-Slots (`1`, `2`, `3`, …). Antippen eines Bausteins aus dem Pool unten füllt den nächsten freien Slot; Antippen eines gefüllten Slots entfernt ihn wieder (kein fummeliges Drag-and-Drop auf dem Smartphone!).
  * Beim Prüfen wird exakt der **erste fehlerhafte Slot** rot markiert und mit `wrongReason` erklärt (ohne sofort die komplette Lösung zu spoilern $\to$ erneutes Probieren möglich!).

### 3.2 Trainings-Modus „Beweis-Check“ (`PracticePage.tsx`)

Neuer 3. Modus-Pill im Header von `PracticePage`: **`Radar` | `Beweis-Check` | `Classic`**.

* **Datenmodell (`app/src/types/proofCheck.ts`):**
  ```ts
  export interface ProofCheckLine {
    id: string;
    stepLabel: string; // z. B. "S1", "S2", ...
    text: string;      // MathText (Text + $LaTeX$)
  }

  export interface ProofCheckItem {
    id: string;
    block: MatheSternBlock;
    title: string;
    claim: string;
    lines: ProofCheckLine[];
    /** ID der fehlerhaften Zeile oder 'valid', wenn der Beweis korrekt ist */
    flawLineId: string | 'valid';
    /** Tap 2: Warum genau ist diese Zeile falsch (oder warum ist der Beweis korrekt)? */
    reasonPrompt: string;
    reasonOptions: { id: string; text: string }[];
    correctReasonId: string;
    /** Korrektur / Gegenbeispiel zum Aufklappen */
    fixExplanation: string;
    relatedLessonId: string;
  }
  ```
* **2-Tap-Flow:**
  1. **Tap 1:** Der Nutzer liest den 4–6-zeiligen Beweis und tippt entweder direkt auf die Zeile mit dem Fehlschluss/der fehlenden Voraussetzung **oder** auf den Button `Beweis ist lückenlos korrekt`.
  2. **Tap 2:** Nach richtiger Zeilen-Erkennung wählt der Nutzer aus 3 präzisen mathematischen Gründen den exakten Fehler (z. B. *„Gilt nur bei $x \ge -1$“*, *„Division durch $a-b=0$“*, *„Fehlende Kompaktheit von $(0,1)$“*).
  3. **Auflösung:** Kompakte Korrektur/Gegenbeispiel + direkter Sprung zur verknüpften Lektion.
* **Pool-Umfang Welle 1:** Mindestens **15 kuratierte Mathe\*-Beweis-Checks** (Induktion, $\varepsilon$-$N$, Bolzano-Weierstraß, Stetigkeit, MWS, Integral/$+C$, Vektorräume/Basis, Gauß-LGS – davon ca. 20–25 % tatsächlich korrekte Beweise, damit man nicht blind Fehler sucht!).

---

## 4. Vollständiger 3-Wellen-Lektionsplan (exakt nach `MA-SIC-ErwGK-SpezLK.pdf`)

### Welle 1: `maE` + `MA-1+` (13 neue Lektionen – Start ins 1. Semester)

| # | `lessonId` | Kurs / Block | Titel & Kerninhalte | Interaktive Canvas-Animation |
|---|---|---|---|---|
| 1 | `mae-01-induction` | `mae` · `maE` | **Vollständige Induktion & Bernoulli** (IA/IV/IS, Rekursionen, Summenformeln, $(1+x)^n \ge 1+nx$, Pferde-Paradoxon) | `induction-domino`: Domino-Kette + Balken $(1+x)^n$ vs. $1+nx$ mit $x$-Slider (Bruch bei $x < -1$) |
| 2 | `mae-02-sequence-limits` | `mae` · `maE` | **Zahlenfolgen & $\varepsilon$-$N$-Konvergenz** (Definition, Abschätzungen, Grenzwertsätze, Vergleichs- & Einschachtelungssatz) | `epsilon-n-sequence`: $(n,a_n)$-Plot + Zahlengerade, $\varepsilon$-Slider steuert Schlauch & $N(\varepsilon)$ live |
| 3 | `mae-03-bolzano-weierstrass` | `mae` · `maE` | **Häufungswerte & Satz von Bolzano-Weierstraß** (Grenzwert vs. Häufungswert, Teilfolgen, Bisektionsbeweis) | `bolzano-bisection`: Oszillierende Folge $(-1)^n \frac{n}{n+1}$ + Schritt-Slider für Intervallhalbierung |
| 4 | `mae-04-completeness-monotone` | `mae` · `maE` | **Vollständigkeit von $\mathbb{R}$ & Monotoniekriterium** (Intervallschachtelung, $\mathbb{Q}$ vs. $\mathbb{R}$, Supremum/Infimum, strenger Beweis $\lim(1+\frac{1}{n})^n = e$) | `interval-nesting-e`: Schachtelung $[a_n, b_n]$ für $(1+\frac{1}{n})^n$ & $(1+\frac{1}{n})^{n+1}$ um $e$ |
| 5 | `mae-05-cauchy-banach` | `mae` · `maE` | **Cauchy-Kriterium & Banachscher Fixpunktsatz** (Cauchy-Folgen, Kontraktion $q < 1$, Newton-Verfahren als Spezialfall) | `banach-cobweb`: Interaktives Cobweb-Diagramm mit $q$-Slider (Konvergenz vs. Ausbruch ab $q \ge 1$) |
| 6 | `mae-06-epsilon-delta-continuity` | `mae` · `maE` | **Stetigkeit ($\varepsilon$-$\delta$ vs. Folgen) & Definitionslücken** ($\frac{|x|}{x}$, $\frac{\cos x-1}{x}$, $x^n\sin(\frac{1}{x})$, Fortsetzbarkeit, gleichmäßige Stetigkeit) | `epsilon-delta-continuity`: $\varepsilon$-Band & $\delta$-Fenster an Sprungstelle / $x\sin(1/x)$ |
| 7 | `mae-07-ivt-evt` | `mae` · `maE` | **Nullstellen-, Zwischenwert- & Extremwertsatz** (Intervallhalbierung, Polynome ungeraden Grades, Maximum/Minimum auf $[a,b]$) | `ivt-evt-compact`: Bisektion zur Nullstelle + Gegenbeispiel auf offenem Intervall $(0,1)$ |
| 8 | `mae-08-abstract-vectorspaces` | `mae` · `maE` | **Vektorraum-Axiome & Unterraumkriterium** (Lösungsräume, Funktionenräume, abstrakte Vektoren ohne Pfeil-Fixierung) | `subspace-check`: Interaktiver Unterraum-Test (Ursprung, Skalierung, Addition) im $\mathbb{R}^2$ + Polynom-Vergleich |
| 9 | `mae-09-basis-dimension` | `mae` · `maE` | **Lineare Unabhängigkeit, Basis & Dimension** (Erzeugendensystem, eindeutige Koordinaten, Austauschsatz & Basisergänzungssatz) | `basis-span-2d`: Ziehen zweier Vektoren – Kollaps der Dimension bei Kollinearität + Koordinaten-Gitter |
| 10 | `mae-10-gauss-lgs` | `mae` · `maE` | **Gauß-Verfahren & Lösungsraum-Struktur** (Homogen vs. inhomogen, $\vec{x}_p + \ker A$, Zeilen-/Spaltenrang, freie Parameter) | `gauss-solution-space`: 3D-Ebenen-Schnitt / verschobener Lösungsraum $\vec{x}_p + \ker A$ mit Rang-Anzeige |
| 11 | `c1-16-inverse-rational-deriv` | `calc1` · `MA-1+` | **Ableitung der Umkehrfunktion & $x^r$ ($r\in\mathbb{Q}$)** (Spiegelung an $y=x$, stetig aber nicht diff'bar, Globaler Monotoniesatz) | `inverse-tangent-mirror`: Graph von $f$ & $f^{-1}$ gespiegelt an $y=x$ mit reziproker Tangentensteigung $m$ und $1/m$ |
| 12 | `c1-17-curve-sketching-families` | `calc1` · `MA-1+` | **Funktionsscharen, Ortskurven & absolute Extrema** (Vorzeichenwechselkriterium, Wendepunkte, Randextrema gebrochen-rationaler Funktionen) | `family-locus-curve`: Parameter-Slider $a$ bewegt $f_a(x)$ und zeichnet live die Ortskurve der Extrema |
| 13 | `c1-18-riemann-rigor-antideriv` | `calc1` · `MA-1+` | **Riemann-Integrierbarkeit, Dirichlet & $+C$-Satz** (Ober-/Untersummen, nicht-integrierbare Dirichlet-Funktion, Satz über Differenz zweier Stammfunktionen) | `dirichlet-antideriv-c`: $\frac{1}{x}$ mit unabhängigen $C_1, C_2$ auf $(-\infty,0)$ und $(0,\infty)$ + Ober-/Untersummen |

**Bestehende Lektionen, die zusätzlich mit `matheSternBlocks` getaggt werden (Single Source of Truth):**
* `MA-1+`: `c1-01-sinx-over-x`, `c1-02-derivative-limit`, `c1-07-power-sum-rule`, `c1-04-product-rule`, `c1-08-quotient-rule`, `c1-09-chain-rule`, `c1-10-elementary-derivatives`, `c1-05-mean-value-theorem`, `c1-03-riemann-integral`, `c1-06-fundamental-theorem`, `c1-12-basic-integrals-c`, `c1-13-areas-between-curves`, `c1-14-mean-value-integral`, `c1-15-substitution-rule`, `c2-03-integration-by-parts`, `c2-07-solids-arclength`.
* `MA-2+`: `p0-01-euler-number`, `c1-11-implicit-lhopital`, `c2-04-partial-fractions`, `c2-06-improper-integrals`, `c2-08-numerical-integration`, `c2-01-taylor-polynomials`, `c2-02-geometric-series`.
* `MA-3+`: `la-01-dot-product`, `la-04-cross-product`, `la-05-lines-planes`, `la-02-matrix-transform`, `la-03-determinant`, `la-06-matrix-mult`, `la-07-inverse-kernel`.

---

### Welle 2: `MA-2+` (Komplexe Zahlen & Analysis II) + `MA-3+` (Analytische Geometrie & LinAlg) (8 neue Lektionen)

1. `mae-11-complex-field` (`mae` · `MA-2+`) — **Der Körper $\mathbb{C}$ & Unmöglichkeit einer Anordnung** (Gauß-Ebene, Drehstreckung, Beweis warum $\mathbb{C}$ nicht anordnbar ist).
2. `mae-12-moivre-fta` (`mae` · `MA-2+`) — **Satz von Moivre, $n$-te Wurzeln & Fundamentalsatz der Algebra** (Einheitswurzeln am Einheitskreis, Primpolynome über $\mathbb{R}$ und $\mathbb{C}$).
3. `c2-09-ln-integral-exp` (`calc2` · `MA-2+`) — **HHG-Königsweg: $\ln(x) := \int_1^x \frac{1}{t}\,dt$ & $e^x$** (Funktionalgleichung aus der Fläche, Basis $e$, $e^x$ als Umkehrfunktion, $\int \frac{f'}{f}\,dx$).
4. `c2-10-taylor-remainder-arcus` (`calc2` · `MA-2+`) — **Taylor-Restglied, Arcus-Funktionen & lineare DGL** (Lagrange-Restglied, $(\arcsin x)'$, $(\arctan x)'$, einfache lineare DGL).
5. `la-13-affine-geometry` (`linalg` · `MA-3+`) — **Affiner Punktraum $A^3$ vs. Verschiebungsraum $V^3$** (Die 3 Axiome, Gruppenwirkung, affines Koordinatensystem).
6. `la-14-cauchy-schwarz-spheres` (`linalg` · `MA-3+`) — **Cauchy-Schwarz-Ungleichung, Kugeln & Tangentialebenen** (Strenger Beweis, Gleichheitsfall, Kugel-Inzidenz & Abstände).
7. `la-15-linear-maps-rank-nullity` (`linalg` · `MA-3+`) — **Abstrakte Lineare Abbildungen & Dimensionssatz** ($\ker f$, $\operatorname{im} f$, Darstellungsmatrix $A_f$, $\dim V = \dim\ker f + \dim\operatorname{im} f$).
8. `la-16-markov-processes` (`linalg` · `MA-3+`) — **Markov-Ketten & mehrstufige Produktionsprozesse** (Stochastische Matrizen, Grenzverteilung).

---

### Welle 3: `Stochastik*` (`MA-2+` Stochastik I & `MA-4+` Stochastik II) (8 neue Lektionen)

1. `st-01-probability-axioms` (`stochastik` · `MA-2+`) — **Wahrscheinlichkeitsmaß, Urnenmodelle & Paradoxa** (Kolmogorow-Axiome, Monty Hall, Geburtstagsparadoxon).
2. `st-02-bayes-independence` (`stochastik` · `MA-2+`) — **Bedingte Wahrscheinlichkeit, Unabhängigkeit & Bayes** (Vierfeldertafel, Baumdiagramm, Basisraten-Trugschluss).
3. `st-03-random-variables-chebyshev` (`stochastik` · `MA-4+`) — **Zufallsgrößen, Erwartungswert, Varianz & Tschebyschew** (Linearität, Verschiebungssatz, Beweis der Tschebyschew-Ungleichung).
4. `st-04-binomial-bernoulli` (`stochastik` · `MA-4+`) — **Bernoulli-Ketten & Binomialverteilung** ($E=np$, $\operatorname{Var}=np(1-p)$, Galton-Brett, Poisson-Ausblick).
5. `st-05-normal-approximation` (`stochastik` · `MA-4+`) — **Normalverteilung, De Moivre–Laplace & $k\sigma$-Intervalle** ($\sqrt{n}$- & $\frac{1}{\sqrt{n}}$-Gesetz, Gauß-Glocke).
6. `st-06-lln-clt` (`stochastik` · `MA-4+`) — **Gesetz der großen Zahlen & Zentraler Grenzwertsatz** (Beweis des GdgZ via Tschebyschew, ZGS-Simulation).
7. `st-07-hypothesis-testing` (`stochastik` · `MA-4+`) — **Hypothesentests: Fehler 1. & 2. Art** (Null-/Gegenhypothese, Signifikanzniveau $\alpha$, Ablehnungsbereich).
8. `st-08-confidence-intervals` (`stochastik` · `MA-4+`) — **Konfidenzintervalle & $\chi^2$-Ausblick** (Rückschluss auf $p$, Stichprobenumfang).

---

## 5. Akzeptanzkriterien für den `builder` (Welle 1)

1. **Filter-UI (`LearnPage.tsx`):**
   * Gesamte Themenmenge ist über die Hauptfilter-Leiste (`Alle`, `Mathe* (HHG)`, `Analysis`, `Techniken`, `Geo & LinAlg`) filterbar; bei aktivem Filter erscheinen passende Subfilter-Pills (`maE`, `MA-1+` …).
   * Kein horizontaler Überlauf auf 360px Breite; ausgewählter Filter wird in `localStorage` gespeichert.
   * Journey-Track **`Mathe* (HHG)`** in `journey.ts` verfügbar.
2. **Inhalte Welle 1:**
   * Alle **13 neuen Lektionen** (`mae-01` bis `mae-10`, `c1-16` bis `c1-18`) vollständig im 6-Phasen-Format mit lückenlosen Null-Sprung-Herleitungen, `matheSternBlocks`-Tagging und mindestens einer `proof-builder`-Übung pro `maE`-Lektion.
   * Bestehende Lektionen aus `calc1`, `calc2`, `linalg`, `precalc` sauber mit `matheSternBlocks` getaggt.
3. **Interaktive Visualisierungen (`maeScenes.ts`):**
   * Alle neuen Canvas-Szenen für Welle 1 laufen 100 % offline mit 60 fps, Touch-Slidern und KaTeX-Kopplung.
4. **Beweis-Builder & Beweis-Check:**
   * `ExerciseCardView.tsx` unterstützt `kind: 'proof-builder'` mit einhändiger Slot-Auswahl und gezieltem Fehler-Feedback.
   * `PracticePage.tsx` enthält den neuen Modus **`Beweis-Check`** mit mindestens **15 Mathe\*-Beweis-Checks** im 2-Tap-Flow (`Zeile/Korrekt` $\to$ `Begründung` $\to$ `Fix & Lektion`).
5. **Qualität & Build:**
   * `npm run build` und `tsc` fehlerfrei, 100 % offline (keine externen CDNs), keine Schrägstrich-Brüche im KaTeX.
