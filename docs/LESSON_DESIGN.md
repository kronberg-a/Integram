# Unterrichtsdesign – Integram Mobile (Beweis-Kino + Synchronisierte Schritt-Skizze + 1-Tap-Glossar)

Jede Lektion in **Precalculus, Calculus 1–3 und Techniken 1–3** folgt dem ruhigen **Preply-Progressive-Unlock-Prinzip** im Ceramic-&-Braun-Stil, erweitert um das **Beweis-Kino** für maximale Verständlichkeit auf dem Smartphone (360–440 px Breite).

---

## 1. Preply Progressive-Unlock (Kern-Erlebnis)
* **Schrittweise Freischaltung:** Beim Start einer Lektion ist Block 1 (Einstiegsproblem) sichtbar – mit hand-steuerbarer Grafik, einem kompakten **„Wozu braucht man das?“-Anwendungsblock** (2 konkrete Praxis-Anker aus Physik, Informatik, KI, Medizin oder Technik direkt über dem Problem), klarer Leitfrage und einem **`Weiter`**-Button darunter.
* **Smooth Auto-Scroll:** Ein Klick auf `Weiter` schaltet den nächsten Block frei und scrollt weich dorthin. Alle freigeschalteten Blöcke bleiben nachlesbar.
* **Block-Reihenfolge:** Einstiegsproblem → Werkzeugkiste / Vorwissen-Check → Konzepte (max. 2) → Beweis-Roadmap → Synchronisierte Herleitungsschritte (Beweis-Kino) → Auflösung → Übungen → Merksatz & Abschluss.
* **Start-Kurs:** Die App startet im geordneten Fundament (`calc1` bzw. Lernpfad) statt mitten in `tech1`.

---

## 2. Das „Beweis-Kino“ (Mobile-Herleitungen ohne Überforderung)

### 2.1 Beweis-Roadmap vor Schritt 1
* Vor dem ersten Herleitungsschritt rendert der Player **immer** eine kompakte Startkarte mit:
  * **Ziel (`goalLatex`)**: Was wollen wir exakt zeigen?
  * **Kernidee (`intro`)**: 1-Satz-Strategie, damit das Gehirn ein mentales Gerüst hat.
  * **Schritte-Vorschau**: Kompakte Nummernpunkte (`1 · Ansatz → 2 · Trick → … → n · Ziel`).

### 2.2 Kompakter „Vorher → Nachher“-Vergleich
* In jedem aktiven Herleitungsschritt wird **direkt über der neuen Formel** eine schmale, dezent gedimmte **Vorher-Zeile** (`Schritt k-1`) eingeblendet – so muss das Auge am Smartphone nie zurückscrollen, um zu sehen, was sich verändert hat.
* Das `ruleTag` des Schritts (z. B. `Satz von Rolle`, `Binomischer Lehrsatz`, `LIATE`, `Stetigkeit + Lim`) sitzt als **antippbarer Glossar-Chip** direkt auf der Übergangslinie.

### 2.3 Mobile-Formelsatz (Auto-Fit-to-Width & sauberes `MathText`)
* **Auto-Scale für Display-Formeln (`FitKaTeX`):** Jede Display-Formel misst ihre natürliche Breite gegen die Containerbreite (~310 px auf Mobilgeräten) und skaliert automatisch sanft bis minimal `0.72×` herunter, bevor überhaupt horizontales Scrollen nötig wird. Bei Extrembreiten erscheint zusätzlich ein dezenter Scroll-Hinweis.
* **Markdown + LaTeX in `MathText`:** `<MathText />` parst neben `$...$` und `$$...$$` auch `**fett**` und `*kursiv*`, sodass nie rohe Sternchen erscheinen.
* **Lesbare Erklärungen:** „Warum“-Begründungen nutzen `13.5px` (`text-[13.5px]`) statt winziger `12px`, mit ruhigem Zeilenabstand (`leading-relaxed`).

### 2.4 Denk-Check *vor* Enthüllung (kein Spoiler)
* Hat ein Herleitungsschritt einen `checkpoint`, wird **zuerst nur der Denk-Check** angezeigt; die Formel und „Warum“-Box dieses Schritts bleiben verborgen, bis der Nutzer antwortet (oder optional „Schritt direkt zeigen“ antippt).

---

## 3. Synchronisierte Schritt-Skizze (Option A: Fixierte Bühne oben)

* **Automatisches Aufklappen bei Herleitungen:** Sobald der Nutzer den ersten Herleitungsschritt erreicht, klappt die `StickyStage` oben **automatisch auf** (~34–38 % Bildschirmhöhe, jederzeit per 1 Tap minimierbar) und bleibt während der Herleitung sichtbar.
* **Zwei Skizzen-Typen (100 % Offline, skalierbar auf alle 57 Lektionen):**
  1. **Geometrische Stufen-Skizze (Canvas):** Die zugehörige Canvas-Szene erhält automatisch `params.stage = stepIndex` und `params.totalSteps = totalSteps`, sodass sie sich synchron zum aktuellen Beweisschritt weiterentwickelt (z. B. Trennlinie im Produktregel-Rechteck, Einheitskreis-Flächen bei $\sin x / x$, Sekanten-Parallelverschiebung beim MWS).
  2. **Interaktive Algebra-Skizze (SVG/Struktur-Modus):** Für rein algebraische Herleitungen (DI-Tabelle, Kürzen/Binomischer Lehrsatz, Substitution, Heaviside Cover-Up, allgemeine Term-Transformation) zeigt die Bühne eine **interaktive Struktur-Skizze** statt einer unpassenden Funktionskurve:
     * `algebra-di-table`: Spalten $D/I$ mit live aufleuchtenden Diagonal-Pfeilen ($+, -, +, -$).
     * `algebra-cancel`: Sichtbares Wegstreichen/Kürzen gemeinsamer Faktoren & Terme.
     * `algebra-substitution`: Farbcodierte $u$- und $du$-Zuordnung + Grenzentausch.
     * `algebra-coverup`: Zugehaltener Nennerfaktor + Einsetzen der Nullstelle $r_k$.
     * `algebra-flow`: Vorher → Regel-Operator → Nachher-Strukturfluss für allgemeine Beweisschritte.

---

## 4. 1-Tap-Glossar & Werkzeugkiste gegen unbekannte Sätze

* **Zentrales Glossar (`app/src/content/glossary.ts`):** Enthält ~40 atomare Sätze, Formeln & Rechenregeln (z. B. *Binomischer Lehrsatz*, *Satz von Rolle*, *Extremwertsatz*, *Stetigkeit*, *Grenzwertsätze*, *LIATE*, *Eulersche Formel*, *Doppelwinkel*, *Fubini/Tonelli*, *Leibniz-Regel*, *Gamma/Beta*, *Residuensatz*, …) mit:
  1. **1-Satz-Intuition** (Alltagssprache)
  2. **Exakter Formel** (KaTeX)
  3. **1 konkretem Mini-Beispiel**
  4. **Optionaler Ziel-Lektion** (`relatedLessonId`) zum direkten Weiterlernen
* **Automatisches Matching:** Jeder `ruleTag` und jedes `prerequisite` in allen 57 Lektionen wird automatisch gegen das Glossar aufgelöst. Bei Treffer wird das Badge als **antippbarer Chip mit `?`-Indikator** gerendert → **1 Tap öffnet ein ruhiges Bottom-Sheet** ohne die Lektion zu verlassen.
* **Werkzeugkiste vor jeder Herleitung:** Sammelt die im Beweis verwendeten Glossar-Sätze als kompakte „Vorwissen-Leiste“ (grüner Haken ✓ falls zugehörige Lektion erledigt, sonst oranger „15-Sek.-Auffrischer“-Chip).
