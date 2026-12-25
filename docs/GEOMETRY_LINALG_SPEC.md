# Spezifikation: Erweiterung „Geometrie“ & „Vektoren & Matrizen“ (Integram)

Verbindliche Produkt-, Didaktik- und UX-Spezifikation für den `builder` zur Erweiterung von **Integram** (`app/`) um zwei eigenständige Kurse:
1. **`geometry` („Geometrie“)** – Komplexe klassische Theoreme & Beweise (Viviani, Ceva, Ptolemäus, …)
2. **`linalg` („Vektoren & Matrizen“)** – Lineare Algebra geometrisch gedacht (Skalarprodukt, Matrix-Gitter, Determinante, …)

Alle Lektionen folgen dem **Beweis-Kino** (`app/docs/LESSON_DESIGN.md`), sind **100 % offline**, nutzen **Code-/Canvas-Animationen** mit **2D-Touch-Dragging** und enthalten **lückenlose Herleitungen ohne übersprungene Schritte**.

---

## 1. Kurs-Architektur & Navigation

### 1.1 Neue `CourseId`-Werte (`src/types/lesson.ts`)
```ts
export type CourseId =
  | 'tech1'
  | 'tech2'
  | 'tech3'
  | 'precalc'
  | 'calc1'
  | 'calc2'
  | 'calc3'
  | 'geometry'
  | 'linalg';
```

### 1.2 Einträge in `CURRICULUM` (`src/content/curriculum.ts`)
* **`geometry`**:
  * `shortTitle`: `'Geometrie'`
  * `title`: `'Geometrie: Komplexe Theoreme & Beweise'`
  * `subtitle`: `'Viviani, Ceva, Menelaos, Napoleon, Ptolemäus & Euler-Gerade – interaktiv hergeleitet'`
  * `accentColor`: `'#059669'` *(Emerald-600 – klar unterscheidbar von Teal/Calc3 und Indigo/Calc1)*
  * **Modul 1 (`geo-m1-triangles`):** *Dreiecks- & Invarianz-Theoreme* → Welle 1: `geo-01-viviani`, `geo-02-ceva` *(Welle 2: Menelaos, Napoleon)*
  * **Modul 2 (`geo-m2-circles`):** *Kreis- & Sehnenviereck-Theoreme* → Welle 1: `geo-03-ptolemy` *(Welle 2: Umfangswinkelsatz, Potenz eines Punktes, Euler-Gerade)*
* **`linalg`**:
  * `shortTitle`: `'Vektoren & Matrizen'`
  * `title`: `'Vektoren & Matrizen: Lineare Algebra geometrisch'`
  * `subtitle`: `'Skalarprodukt, Projektion, Matrizen als Gitter-Abbildungen, Determinante & Eigenwerte'`
  * `accentColor`: `'#2563EB'` *(Blue-600)*
  * **Modul 1 (`la-m1-vectors`):** *Vektoren & Raumgeometrie* → Welle 1: `la-01-dot-product` *(Welle 2: Kreuzprodukt, Geraden & Ebenen im $\mathbb{R}^3$)*
  * **Modul 2 (`la-m2-matrices`):** *Matrizen als lineare Abbildungen* → Welle 1: `la-02-matrix-transform`, `la-03-determinant` *(Welle 2: Matrixmultiplikation, Inverse/Kern/Rang, Eigenwerte & Diagonalisierung)*

### 1.3 Content-Ordner
* `app/src/content/geometry/` (`geometryWave1Pack.ts` oder einzelne Dateien pro Lektion, registriert in `src/content/index.ts`)
* `app/src/content/linalg/` (`linalgWave1Pack.ts` oder einzelne Dateien pro Lektion, registriert in `src/content/index.ts`)

---

## 2. UX-Erweiterung: Multi-Handle 2D-Touch-Dragging auf dem Canvas

### 2.1 Problem & Lösung
In `AnimationStage.tsx` existiert bereits `sceneDef.onDrag(...)`, jedoch ohne Handle-Bindung zwischen `pointerDown` und `pointerUp`. Bei 2D-Szenen mit mehreren ziehbaren Punkten (z. B. Basisvektoren $\vec{e}_1', \vec{e}_2'$ oder Punkte auf dem Kreis bei Ptolemäus) würde ein stateless `onDrag` beim Überkreuzen den falschen Punkt greifen.

### 2.2 Abwärtskompatible Schnittstellen-Erweiterung (`src/components/animations/scenes.ts` & `AnimationStage.tsx`)
1. Auf `SceneDefinition` ergänzen (optional, bestehende 32 Szenen bleiben unverändert):
   ```ts
   pickHandle?: (
     px: number,
     py: number,
     w: number,
     h: number,
     values: Record<string, number>,
     controls: AnimationControl[]
   ) => string | null;
   ```
2. `AnimationStage.tsx`:
   * `activeHandleRef = useRef<string | null>(null)` + `const [activeHandle, setActiveHandle] = useState<string | null>(null)`.
   * In `handlePointerDown`: falls `sceneDef.pickHandle` existiert, `activeHandleRef.current = sceneDef.pickHandle(...)` speichern (und falls `null` zurückkommt, nicht blockierend abbrechen, außer die Szene hat Fallback-Drag).
   * In `handlePointerUp` / `handlePointerCancel`: `activeHandleRef.current = null; setActiveHandle(null)`.
   * `activeHandle` an `sceneDef.onDrag(..., activeHandleRef.current)` und an `sceneDef.render({ ..., activeHandle })` übergeben.
   * Auf dem `<canvas>`: `style={{ touchAction: sceneDef?.onDrag ? 'none' : 'pan-y' }}` sicherstellen, damit 2D-Drag am Smartphone kein Scrollen auslöst.
3. **Mobile-Ergonomie-Regeln für Handles:**
   * Mindestens **26 px Hitbox-Radius** pro Greifpunkt (Daumen-freundlich).
   * Visuelle Darstellung: `7–8 px` Kernpunkt + subtiler `15 px` Halo-Ring; beim aktiven Greifen (`activeHandle === id`) pulsiert/wächst der Ring auf `20 px` mit Koordinaten- oder Winkel-Tooltip.
   * **Konstruktions-Ebenen im Beweis-Kino:** Jede neue Szene liest `const stage = Number(params.stage ?? -1)`. Bei `stage >= 0` werden nur die Elemente des aktuellen Beweisschritts farbig hervorgehoben; vorherige Hilfslinien verblassen auf `rgba(100,116,139,0.28)`.

---

## 3. Welle-1-Lektionen (6 vollständige Storyboards & Beweis-Spezifikationen)

Neue `AnimationSceneId`-Einträge (`src/types/animation.ts`):
* `'geo-viviani-triangle'`
* `'geo-ceva-triangle'`
* `'geo-ptolemy-cyclic'`
* `'la-dot-projection'`
* `'la-matrix-grid'`
* `'la-determinant-area'`

---

### Lektion 1: `geo-01-viviani` – Satz von Viviani
* **Kurs / Modul:** `geometry` · `geo-m1-triangles`
* **Szene:** `'geo-viviani-triangle'`
* **2D-Touch-Handle:** Punkt `P` (`px`, `py` in baryzentrischen/kartesischen Koordinaten, standardmäßig auf das gleichseitige Dreieck begrenzt; im Edge-Case-Modus `allowOutside: true` auch außerhalb ziehbar!).
* **Einstiegsproblem (`problem`):**
  * Gleichseitiges Dreieck $ABC$ mit Höhe $H$. Der Nutzer zieht $P$ mit dem Finger herum.
  * 3 farbige Lote auf die Seiten: $d_1$ (blau), $d_2$ (emerald), $d_3$ (orange).
  * Rechts neben dem Dreieck: Ein **gestapelter Live-Balken** aus $d_1 + d_2 + d_3$ direkt neben einer Referenzlinie der Höhe $H$ – der Gesamtbalken bleibt exakt stehen, egal wohin $P$ gezogen wird!
* **Konzepte (`concept`):**
  1. Gleichseitiges Dreieck & Abstand eines Punktes zu einer Geraden (Lotfußpunkt).
  2. Flächen-Additivität als Invarianz-Werkzeug.
* **Beweis-Kino (`derivation` – 4 lückenlose Stufen):**
  * *Ziel:* $d_1 + d_2 + d_3 = H$ für jeden Punkt $P$ im gleichseitigen Dreieck mit Seitenlänge $a$ und Höhe $H$.
  * **Stufe 0 (`stage: 0`):** *Zerlegung in 3 Teildreiecke* – Verbinde $P$ mit $A, B, C$. Canvas füllt $\triangle PAB$ (blau), $\triangle PBC$ (emerald), $\triangle PCA$ (orange) halbtransparent.
    * Formel: $A_{\triangle ABC} = A_{\triangle PAB} + A_{\triangle PBC} + A_{\triangle PCA}$ (`Flächen-Additivität`).
  * **Stufe 1 (`stage: 1`):** *Dreiecksflächen über Grundseite & Lot* – Da alle drei Seiten gleich lang ($a$) sind und die Lote $d_1, d_2, d_3$ senkrecht auf ihnen stehen, gilt:
    * Formel: $A_{\triangle PAB} = \frac{1}{2} a d_1,\quad A_{\triangle PBC} = \frac{1}{2} a d_2,\quad A_{\triangle PCA} = \frac{1}{2} a d_3$.
  * **Stufe 2 (`stage: 2`):** *Ausklammern der gemeinsamen Seite $a$* – (mit **Checkpoint** vor Enthüllung: *Welche Eigenschaft des Dreiecks erlaubt das Ausklammern?* → Alle drei Seiten haben dieselbe Länge $a$!).
    * Formel: $A_{\triangle ABC} = \frac{1}{2} a (d_1 + d_2 + d_3)$.
  * **Stufe 3 (`stage: 3`):** *Vergleich mit Gesamthöhe $H$ & Kürzen* – Mit $A_{\triangle ABC} = \frac{1}{2} a H$ und $\frac{1}{2} a > 0$:
    * Formel: $\frac{1}{2} a (d_1 + d_2 + d_3) = \frac{1}{2} a H \implies d_1 + d_2 + d_3 = H$.
* **Side-Card (`deep-dive`):** *Beweis #2 per Vektoren (Brücke zu `linalg`)* – Die drei nach außen zeigenden Einheitsnormalen erfüllen $\vec{n}_1 + \vec{n}_2 + \vec{n}_3 = \vec{0}$. Daher fällt $\vec{p}$ aus $\sum (\vec{a}_i - \vec{p})\cdot\vec{n}_i$ komplett heraus – und genau derselbe Beweis verallgemeinert Viviani auf **alle regulären $n$-Ecke**!
* **Übungen (`exercise`):**
  1. `visual` / `slider`: Ziehe/stelle $P$ so ein, dass $d_1 = 0$ (Punkt auf einer Seite) und lies $d_2 + d_3$ ab.
  2. `calculation` (`term-chips`): Flächen-Gleichung zusammensetzen.
  3. `edge-case`: Was passiert, wenn $P$ **außerhalb** des Dreiecks liegt? *(Gilt weiter mit **vorzeichenbehafteten** Abständen: ein Lot zeigt auf die falsche Seite und zählt negativ!)* + Warum scheitert Viviani bei einem ungleichseitigen Dreieck?

---

### Lektion 2: `geo-02-ceva` – Satz von Ceva
* **Kurs / Modul:** `geometry` · `geo-m1-triangles`
* **Szene:** `'geo-ceva-triangle'`
* **2D-Touch-Handle:** Punkt `P` im Dreieck $ABC$; die 3 Ecktransversalen (Cevianen) $AD, BE, CF$ laufen live durch $P$ und markieren die 6 Teilstrecken $AF, FB, BD, DC, CE, EA$ farbig + Live-Readout des Produkts $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1.00$.
* **Einstiegsproblem:** Egal wohin man den gemeinsamen Schnittpunkt $P$ zieht: Die 6 Randabschnitte ändern sich wild, aber das alternierende Produkt ihrer Verhältnisse bleibt exakt $1$!
* **Beweis-Kino (`derivation` – 4 Stufen):**
  * *Ziel:* Schneiden sich $AD, BE, CF$ in einem Punkt $P$, so gilt $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$ (und umgekehrt).
  * **Stufe 0:** *Flächenverhältnis bei gleicher Höhe* – $\triangle ABD$ und $\triangle ACD$ teilen dieselbe Höhe von $A$ auf $BC$ → $\frac{BD}{DC} = \frac{A_{\triangle ABD}}{A_{\triangle ACD}}$.
  * **Stufe 1:** *Differenz-Trick mit $P$* – Auch $\triangle PBD$ und $\triangle PCD$ teilen eine Höhe → $\frac{BD}{DC} = \frac{A_{\triangle PBD}}{A_{\triangle PCD}}$. Subtraktion im Zähler und Nenner (Proportionalität $\frac{x}{y} = \frac{u}{v} = \frac{x-u}{y-v}$):
    * Formel: $\frac{BD}{DC} = \frac{A_{\triangle ABD} - A_{\triangle PBD}}{A_{\triangle ACD} - A_{\triangle PCD}} = \frac{A_{\triangle ABP}}{A_{\triangle ACP}}$.
  * **Stufe 2:** *Zyklisches Vertauschen & Teleskop-Produkt* – Analog für $\frac{CE}{EA} = \frac{A_{\triangle BCP}}{A_{\triangle BAP}}$ und $\frac{AF}{FB} = \frac{A_{\triangle CAP}}{A_{\triangle CBP}}$; alle 3 Flächen kürzen sich zyklisch zu $1$!
  * **Stufe 3:** *Rückrichtung (Eindeutigkeit)* – Angenommen das Produkt ist $1$. Sei $P = AD \cap BE$ und $F'$ der Schnitt von $CP$ mit $AB$. Nach Hinrichtung gilt $\frac{AF'}{F'B} = \frac{AF}{FB}$, also $F' = F$.
* **Side-Card:** *Warum Schwerpunkt, Inkreismittelpunkt & Höhenschnittpunkt überhaupt existieren* (3 Spezialfälle von Ceva in 1 Blick!).
* **Übungen:** Inklusive `edge-case` (Was passiert, wenn $P$ außerhalb liegt oder zwei Cevianen parallel sind → Ausblick auf Menelaos & projektive Ebene).

---

### Lektion 3: `geo-03-ptolemy` – Satz von Ptolemäus
* **Kurs / Modul:** `geometry` · `geo-m2-circles`
* **Szene:** `'geo-ptolemy-cyclic'`
* **2D-Touch-Handle:** Ecken `A, B, C, D` frei auf dem Umkreis ziehbar (automatisch auf den Kreis gesnappt!); optional `offCircle`-Parameter für Edge-Case (Punkt $D$ vom Kreis wegziehen → $ac + bd > ef$).
* **Einstiegsproblem:** 4 Punkte auf einem Kreis bilden ein Sehnenviereck mit Seiten $a, b, c, d$ und Diagonalen $e, f$. Live-Anzeige vergleicht $a\cdot c + b\cdot d$ mit $e\cdot f$: Beide Balken bleiben auf 2 Nachkommastellen exakt gleich!
* **Beweis-Kino (`derivation` – 5 Stufen, klassischer Ähnlichkeitsbeweis):**
  * *Ziel:* Im Sehnenviereck $ABCD$ gilt $AB\cdot CD + BC\cdot DA = AC\cdot BD$ ($ac + bd = ef$).
  * **Stufe 0:** *Hilfspunkt $K$ auf Diagonale $AC$* – Wähle $K \in AC$ so, dass $\angle ABK = \angle DBC$. Canvas zeichnet die Hilfsstrecke $BK$ und markiert beide Winkel farbig.
  * **Stufe 1:** *Umfangswinkelsatz → Ähnlichkeit #1* – Über der Sehne $BC$ gilt $\angle BAC = \angle BDC$ (`Umfangswinkelsatz`). Mit $\angle ABK = \angle DBC$ folgt $\triangle ABK \sim \triangle DBC$ (WW-Ähnlichkeit).
    * Formel: $\frac{AK}{AB} = \frac{CD}{BD} \implies AB\cdot CD = AK\cdot BD$.
  * **Stufe 2:** *Winkel-Addition → Ähnlichkeit #2* – Addiert man $\angle KBD$ zu $\angle ABK = \angle DBC$, entsteht $\angle ABD = \angle KBC$. Zusammen mit $\angle BDA = \angle BCK$ (Umfangswinkel über Sehne $AB$) folgt $\triangle ABD \sim \triangle KBC$.
    * Formel: $\frac{KC}{BC} = \frac{DA}{BD} \implies BC\cdot DA = KC\cdot BD$.
  * **Stufe 3:** *Addition & Ausklammern* – Beide Gleichungen addieren:
    * Formel: $AB\cdot CD + BC\cdot DA = (AK + KC)\cdot BD$.
  * **Stufe 4:** *Abschluss* – Da $K$ auf der Strecke $AC$ liegt, gilt $AK + KC = AC$:
    * Formel: $ac + bd = ef$.
* **Side-Card:** *Zwei berühmte Spezialfälle in 10 Sekunden* –
  1. Rechteck im Kreis ($a=c, b=d, e=f$) → $a^2 + b^2 = e^2$ (**Pythagoras**!).
  2. Diagonale = Durchmesser $1$ → **Additionstheorem** $\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$!
* **Übungen:** Inkl. `edge-case` (Punkt $D$ liegt **nicht** auf dem Kreis → *Ptolemäische Ungleichung* $ac + bd > ef$, Gleichheit gilt genau dann, wenn $ABCD$ ein Sehnenviereck ist!).

---

### Lektion 4: `la-01-dot-product` – Skalarprodukt & orthogonale Projektion
* **Kurs / Modul:** `linalg` · `la-m1-vectors`
* **Szene:** `'la-dot-projection'`
* **2D-Touch-Handle:** Vektorspitzen `a` und `b` direkt im 2D-Koordinatensystem ziehbar (mit sanftem 0.5-Raster-Snap). Zeigt Winkel $\theta$, Lotfußpunkt von $\vec{a}$ auf $\vec{b}$, signierte Projektionslänge und Live-Wert $\vec{a}\cdot\vec{b}$ (Farbwechsel positiv/0/negativ).
* **Einstiegsproblem:** Warum liefert das einfache komponentenweise Multiplizieren $a_1 b_1 + a_2 b_2$ plötzlich Information über den **Winkel** zwischen zwei Pfeilen?
* **Beweis-Kino (`derivation` – 4 Stufen):**
  * *Ziel:* $\vec{a}\cdot\vec{b} = a_1 b_1 + a_2 b_2 = \|\vec{a}\|\|\vec{b}\|\cos\theta$ und $\operatorname{proj}_{\vec{b}}\vec{a} = \frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|^2}\vec{b}$.
  * **Stufe 0:** *Differenzvektor-Dreieck* – Die Seiten des Dreiecks aus $\vec{a}$, $\vec{b}$ und $\vec{a}-\vec{b}$ erfüllen den `Kosinussatz`:
    * $\|\vec{a}-\vec{b}\|^2 = \|\vec{a}\|^2 + \|\vec{b}\|^2 - 2\|\vec{a}\|\|\vec{b}\|\cos\theta$.
  * **Stufe 1:** *Ausmultiplizieren in Koordinaten* – $\|\vec{a}-\vec{b}\|^2 = (a_1-b_1)^2 + (a_2-b_2)^2 = a_1^2 + a_2^2 + b_1^2 + b_2^2 - 2(a_1 b_1 + a_2 b_2)$.
  * **Stufe 2:** *Kürzen der Quadrate & Division durch $-2$* – Es bleibt exakt $a_1 b_1 + a_2 b_2 = \|\vec{a}\|\|\vec{b}\|\cos\theta$.
  * **Stufe 3:** *Orthogonale Projektion* – Die Länge des Schattens ist $\|\vec{a}\|\cos\theta = \frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|}$; in Richtung des Einheitsvektors $\frac{\vec{b}}{\|\vec{b}\|}$ ergibt sich $\operatorname{proj}_{\vec{b}}\vec{a} = \frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|^2}\vec{b}$.
* **Side-Card:** *Brücke zu Viviani & Physik* – Lotabstand via Skalarprodukt mit Einheitsnormale $\vec{n}$ (Hessesche Normalform) & physikalische Arbeit $W = \vec{F}\cdot\vec{s}$.
* **Übungen:** Inkl. `edge-case` (Cauchy-Schwarz-Ungleichung $|\vec{a}\cdot\vec{b}| \le \|\vec{a}\|\|\vec{b}\|$ und Nullvektor-Orthogonalität).

---

### Lektion 5: `la-02-matrix-transform` – Matrizen als lineare Abbildungen
* **Kurs / Modul:** `linalg` · `la-m2-matrices`
* **Szene:** `'la-matrix-grid'`
* **2D-Touch-Handle:** Die beiden transformierten Basisvektoren `e1` $= \binom{a}{c}$ (blau) und `e2` $= \binom{b}{d}$ (emerald) sind **direkt per Finger ziehbar**! Das gesamte Hintergrund-Koordinatengitter verformt sich in Echtzeit mit (inkl. Preset-Chips: *Drehung 90°*, *Scherung*, *Spiegelung*, *Kollaps*). Ein Testvektor $\vec{x} = \binom{1}{1}$ wandert live mit zu $A\vec{x}$.
* **Einstiegsproblem:** Vergiss „Zeile mal Spalte“ als stumpfes Rezept – eine $2\times 2$-Matrix ist eine **geometrische Vorschrift, wohin die beiden Einheitsvektoren $\vec{e}_1$ und $\vec{e}_2$ wandern**!
* **Beweis-Kino (`derivation` – 4 Stufen):**
  * *Ziel:* Jede lineare Abbildung $T:\mathbb{R}^2\to\mathbb{R}^2$ ist durch $T(\vec{e}_1)=\binom{a}{c}$ und $T(\vec{e}_2)=\binom{b}{d}$ eindeutig festgelegt, und es gilt $T\binom{x_1}{x_2} = \begin{pmatrix}a & b\\ c & d\end{pmatrix}\binom{x_1}{x_2}$.
  * **Stufe 0:** *Zerlegung in Basisvektoren* – $\vec{x} = \binom{x_1}{x_2} = x_1 \vec{e}_1 + x_2 \vec{e}_2$.
  * **Stufe 1:** *Additivität & Homogenität (`Linearität`)* – $T(x_1\vec{e}_1 + x_2\vec{e}_2) = x_1 T(\vec{e}_1) + x_2 T(\vec{e}_2)$.
  * **Stufe 2:** *Spalten-Kombination* – Einsetzen der Bildvektoren: $x_1\binom{a}{c} + x_2\binom{b}{d} = \binom{a x_1 + b x_2}{c x_1 + d x_2}$.
  * **Stufe 3:** *Matrix-Notation* – Die Spalten von $A$ sind genau die Bilder der Basisvektoren $A = \big(T(\vec{e}_1)\;\big|\;T(\vec{e}_2)\big)$.
* **Side-Card:** *Die Drehmatrix $R_\theta$ in 10 Sekunden ohne Auswendiglernen* – Einfach ablesen, wohin $\vec{e}_1 \mapsto \binom{\cos\theta}{\sin\theta}$ und $\vec{e}_2 \mapsto \binom{-\sin\theta}{\cos\theta}$ gedreht werden!
* **Übungen:** Inkl. `edge-case` (Was passiert, wenn $T(\vec{e}_2)$ ein Vielfaches von $T(\vec{e}_1)$ ist? Das gesamte 2D-Gitter kollabiert auf eine 1D-Gerade → nicht linear unabhängig!).

---

### Lektion 6: `la-03-determinant` – Determinante als orientierter Flächenfaktor
* **Kurs / Modul:** `linalg` · `la-m2-matrices`
* **Szene:** `'la-determinant-area'`
* **2D-Touch-Handle:** Spaltenvektoren `v1` $= \binom{a}{c}$ und `v2` $= \binom{b}{d}$ ziehbar. Das aufgespannte Parallelogramm ist **blau/emerald bei $\det(A) > 0$**, **kollabiert zu einer Linie bei $\det(A) = 0$** und **färbt sich rose/rot bei $\det(A) < 0$** (Orientierungsumkehr / „auf links gedreht“!).
* **Einstiegsproblem:** Das Einheitsquadrat hat Fläche $1$. Wenn du $\vec{e}_1, \vec{e}_2$ mit einer Matrix $A$ verziehst, wird daraus ein Parallelogramm – um welchen **Faktor** wächst oder schrumpft jede Fläche im Raum?
* **Beweis-Kino (`derivation` – 4 Stufen):**
  * *Ziel:* Der orientierte Flächeninhalt des von $\vec{v}_1=\binom{a}{c}$ und $\vec{v}_2=\binom{b}{d}$ aufgespannten Parallelogramms ist $\det(A) = ad - bc$.
  * **Stufe 0:** *Umschriebenes Rechteck* – Für $a,b,c,d > 0$ (1. Quadrant, $\vec{v}_2$ links von $\vec{v}_1$) umschließt ein Rechteck der Breite $(a+b)$ und Höhe $(c+d)$ das Parallelogramm: $A_{\text{Rechteck}} = (a+b)(c+d)$.
  * **Stufe 1:** *Abziehen der Randstücke* – Canvas färbt die 2 kleinen Eckrechtecke (je Fläche $bc$) und 4 rechtwinkligen Dreiecke (Flächen $2\cdot\frac{1}{2}ac = ac$ und $2\cdot\frac{1}{2}bd = bd$) ein.
  * **Stufe 2:** *Ausmultiplizieren & Kürzen* –
    * $A_{\text{Para}} = (ac + ad + bc + bd) - (ac + bd + 2bc) = ad - bc$.
  * **Stufe 3:** *Orientierung & Scherungs-Invarianz* – Vertauscht man $\vec{v}_1 \leftrightarrow \vec{v}_2$, dreht sich das Vorzeichen um ($bc - ad = -\det A$); eine Scherung $\vec{v}_2 \mapsto \vec{v}_2 + k\vec{v}_1$ ändert weder Grundseite noch Höhe → $\det$ bleibt unverändert!
* **Side-Card:** *Brücke zu Calc 3 (`c3-05-polar-jacobian`)* – Warum steht im Doppelintegral in Polarkoordinaten plötzlich $r\,dr\,d\theta$? Weil $\det(J) = r$ der lokale Flächenfaktor der verzerrten Gitterzellen ist!
* **Übungen:** Inkl. `edge-case` ($\det(A) = 0 \iff$ Fläche = 0 $\iff$ Spalten kollinear $\iff$ Matrix nicht invertierbar!).

---

## 4. Glossar-Erweiterungen (`src/content/glossary.ts`)

Für das 1-Tap-Glossar im Beweis-Kino ergänzt der `builder` folgende Einträge:
1. `Flächen-Additivität` (Zerlegung in disjunkte Teilflächen)
2. `Umfangswinkelsatz` (Peripheriewinkel über derselben Sehne sind gleich)
3. `WW-Ähnlichkeit` (Zwei gleiche Winkel → proportionale Seiten)
4. `Sehnenviereck` (Alle 4 Ecken liegen auf einem Umkreis; Gegenwinkel $= 180^\circ$)
5. `Kosinussatz` ($c^2 = a^2 + b^2 - 2ab\cos\gamma$)
6. `Linearität` ($T(\alpha\vec{u}+\beta\vec{v}) = \alpha T(\vec{u}) + \beta T(\vec{v})$)
7. `Basisvektoren` ($\vec{e}_1 = \binom{1}{0}$, $\vec{e}_2 = \binom{0}{1}$)
8. `Orientierung` (Rechts-/Linkssystem bzw. Vorzeichen der Determinante)
9. `Singuläre Matrix` ($\det(A) = 0$, nicht invertierbar, Dimensionskollaps)

---

## 5. Welle-2-Ausblick (nach Abschluss von Welle 1)
* **Geometrie:** Satz von Menelaos (`geo-04-menelaus`), Satz von Napoleon (`geo-05-napoleon`), Umfangswinkelsatz & Potenz eines Punktes (`geo-06-power-of-point`), Euler-Gerade & Feuerbach-Kreis (`geo-07-euler-line`).
* **Vektoren & Matrizen:** Kreuzprodukt & Spatprodukt (`la-04-cross-product`), Geraden & Ebenen im $\mathbb{R}^3$ (`la-05-lines-planes`), Matrixmultiplikation als Verkettung (`la-06-matrix-mult`), Inverse, Kern & Rang (`la-07-inverse-kernel`), Eigenwerte & Eigenvektoren (`la-08-eigenvalues`).

---

## 6. Akzeptanzkriterien für den `builder` (Welle 1)
1. **Navigation:** `geometry` (`Geometrie`) und `linalg` (`Vektoren & Matrizen`) erscheinen in der Kurs-Tab-Leiste und funktionieren im Learn-Flow, Spickzettel (`ReferencePage`) und Fortschritts-Store (`StatsPage`).
2. **2D-Touch-Dragging:** `pickHandle` + `activeHandle` in `AnimationStage.tsx` implementiert; alle 6 neuen Szenen unterstützen direktes Finger-Ziehen auf dem Canvas (`touchAction: 'none'`) + funktionieren mit Maus & Touch, ohne die Seite zu scrollen.
3. **Beweis-Kino-Qualität:** Alle 6 Lektionen haben vollständige 6-Phasen-Karten, Null-Sprung-Herleitungen mit `stage`-gekoppelter Canvas-Skizze, mindestens 1 `checkpoint`, mindestens 1 `sideCard` (inkl. Geometrie↔Vektoren- bzw. Determinante↔Calc3-Brücke) und 3 Übungen (`visual`, `calculation`, `edge-case`).
4. **Build & Typsicherheit:** `npm run build` in `app/` läuft ohne TypeScript- oder Vite-Fehler durch.
