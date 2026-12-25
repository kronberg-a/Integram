# Architektur – Integram Mobile App (`app/`)

## 1. Ziel & Prinzipien
* **100 % Offline-fähig:** Alle Lektionen (Calculus 1, 2 & 3), KaTeX-Schriftarten und Animations-Engines liegen direkt im lokalen App-Bundle. Kein Internet unterwegs erforderlich.
* **Android-optimiert:** Einhand-Bedienung im Hochformat, große Touch-Ziele, feste Hauptaktion unten, installierbar sowohl als **Offline-PWA** als auch als native **Android-APK über Capacitor**.
* **Code-/Vektor-Animationen statt Videos:** Alle Graphen, Tangenten, Integrale, Reihen und 3D-Flächen werden live per **HTML5 Canvas / SVG** (2D: Calc 1 & 2) und **WebGL** (3D: Calc 3) gerendert. Dateigröße: wenige Kilobyte pro Lektion, unendlich scharf und interaktiv per Slider/Touch steuerbar.
* **Single Source of Truth:** Jede Lektion ist ein streng typisiertes TypeScript/JSON-Objekt (`Lesson`). Daraus rendert die App automatisch:
  1. den **interaktiven Karten-Flow** (Brilliant-Stil),
  2. die **Wikipedia-Kompaktansicht (Spickzettel)** und
  3. die **Übungs- & Spaced-Repetition-Pools**.

## 2. Tech-Stack
* **UI & Logik:** React 19 + TypeScript + Tailwind CSS v4
* **Mathe-Formeln:** KaTeX (komplett lokal gebündelt, inkl. interaktiver Symbol-Kopplung)
* **Animationen:** Eigene modulare 2D-Canvas/SVG-Engine + erweiterbare 3D-WebGL-Szenen
* **Offline-Caching:** `vite-plugin-pwa` (Workbox Service Worker) + `localStorage`/IndexedDB für Lernfortschritt & Statistiken
* **Android-Packaging:** Capacitor (`@capacitor/android`)

## 3. Verzeichnisstruktur (`app/src/`)
```text
src/
├── types/                  # Striktes Datenmodell (lesson.ts, animation.ts, stats.ts)
├── engine/math/            # Offline-AST-Parser, Evaluator, LaTeX-Formatter, Gauss-Legendre (1D/2D) & Symbolischer Solver
├── content/                # Alle Offline-Inhalte nach Kurs gegliedert
│   ├── curriculum.ts       # Kurs- & Modul-Index (Precalc, Calc 1–3, Techniken 1–3)
│   ├── glossary.ts         # 1-Tap-Satz- & Formel-Glossar (~42 Bausteine + Matcher)
│   ├── calc1/              # Calculus 1 Lektionen
│   ├── calc2/              # Calculus 2 Lektionen
│   └── calc3/              # Calculus 3 Lektionen
├── components/
│   ├── layout/             # TopBar, BottomNav, MobileShell
│   ├── math/               # KaTeX, FitKaTeX (Auto-Scale), MathText (LaTeX+MD), InteractiveFormula, GlossarySheet
│   ├── animations/         # 2D-Canvas/SVG-Engine, AlgebraSketchStage, Szenen-Registry (32 Szenen)
│   ├── lab/                # IntegralCanvas2D (Graph/Tangente/f', Fläche, g(x), Riemann, F(x)), IntegralCanvasRevolve3D, IntegralCanvas3D, SolutionStepsCard & MathKeypad
│   ├── cards/              # 6 spezialisierte Kartentypen (Problem → Abschluss)
│   ├── reference/          # Wikipedia-Kompaktansicht (Spickzettel)
│   └── stats/              # Mastery-Balken, Aktivitäts-Heatmap, Schwächen-Radar
├── pages/                  # LearnPage, LessonPlayerPage, ReferencePage, IntegralLabPage, PracticePage, StatsPage
├── store/                  # Offline-Persistenz (Fortschritt, Mastery, Spaced Repetition, Streak)
```

---

## 4. Spezifikation: Erweiterung für „Techniken“ & „Technik-Radar“ (Option A)

### 4.1 Kurs-Navigation & Datenmodell (`src/types/lesson.ts`)
* **`CourseId`:** `'mae' | 'stochastik' | 'tech1' | 'tech2' | 'tech3' | 'precalc' | 'calc1' | 'calc2' | 'calc3' | 'geometry' | 'linalg'`.
* **Einheitliche Themenmenge + Filter (`LearnPage.tsx`):** Hauptfilter `Alle | Mathe* (HHG) | Analysis | Techniken | Geo & LinAlg | Stochastik*` mit kontextsensitiven Subfiltern (inkl. HHG-Blöcke `maE`, `MA-1+` … `MA-4+` via `matheSternBlocks` ohne Lektions-Duplikate). Detail-Spezifikationen siehe `app/docs/MATHE_STERN_SPEC.md` und `app/docs/GEOMETRY_LINALG_SPEC.md`.
* **Bestehende Inhalte sauber einsortieren:**
  * `ex-02-feynman-trick` & `ex-03-gaussian-integral` werden in `techniques` (Sektion 5 bzw. Sektion 4) aufgenommen.
  * `ex-01-visual-quarter-series` wandert in `calc2` (Modul 3: *Folgen & unendliche Reihen*).
  * Lektionen, die sowohl im Theorie-Kurs (`calc1`/`calc2`/`calc3`) als auch in `techniques` relevant sind (z. B. Substitution, Partielle Integration, Fubini-Tausch), können per `lessonId` in beiden Kurs-Modulen referenziert werden (Single Source of Truth, geteilter Fortschritt).
* **Erkennungs-Signatur auf `ConceptCard` (optional):**
  ```ts
  export interface PatternSignature {
    /** 2–3 kurze visuelle Muster-Signale (LaTeX erlaubt) */
    clues: string[];
    /** Erster Reflex-Ansatz, z. B. "u = a + b - x setzen und I + I addieren" */
    firstMoveLatex: string;
    /** Wann die Technik NICHT funktioniert */
    warning: string;
  }
  ```

### 4.2 Technik-Radar-Datenmodell (`src/types/radar.ts` & `src/content/techniques/radarPool.ts`)
```ts
export type TechniqueId =
  | 'u-sub'
  | 'ibp-di'
  | 'partial-fractions'
  | 'trig-sub'
  | 'weierstrass'
  | 'reciprocal-sub'
  | 'kings-property'
  | 'nested-fubini'
  | 'gaussian-polar'
  | 'feynman'
  | 'series-expansion';

export interface TechniqueRadarItem {
  id: string;
  integralLatex: string;
  difficulty: 1 | 2 | 3;
  correctTechnique: TechniqueId;
  distractorTechniques: [TechniqueId, TechniqueId, TechniqueId];
  /** Schritt 2: Erster Ansatz nach Wahl der Technik */
  firstStepPrompt: string;
  firstStepOptions: { id: string; latex: string }[];
  correctFirstStepId: string;
  /** Kompakte 2–4 Zeilen Lösung zum Aufklappen */
  shortSolutionLatex: string[];
  /** Verlinkte Lektion für Deep-Dive */
  relatedLessonId: string;
}
```

### 4.3 Akzeptanzkriterien für `builder` (Welle 1)
1. **Startscreen (`LearnPage`):** Öffnet standardmäßig auf dem Tab **`Techniken`** mit allen 5 klar gegliederten Technik-Sektionen.
2. **Neue Welle-1-Lektionen (alle mit Null-Sprung-Herleitung, `PatternSignature`, interaktiver Canvas-Animation & `edge-case`-Übung):**
   * `tech-di-method` (DI-Methode / Tabellen-Integration)
   * `tech-weierstrass` (Weierstraß-Substitution $t = \tan\frac{x}{2}$)
   * `tech-reciprocal-sub` (Kehrwert- & $x \pm \frac{1}{x}$-Tricks)
   * `tech-kings-property` (King’s Property & Symmetrie-Spiegelung)
   * `tech-nested-fubini` (Nested Integrals: 1D $\to$ 2D & Fubini-Tausch am Beispiel $\int_0^1 \frac{x^b - x^a}{\ln x}\,dx$)
   * `tech-series-integrand` (Reihenentwicklung im Integranden, z. B. $\int_0^1 \frac{\ln x}{1-x}\,dx = -\frac{\pi^2}{6}$)
3. **Technik-Radar (`PracticePage`):** Mindestens **15 gemischte Integrale** quer über alle 5 Sektionen, 2-Tap-Flow (Technik $\to$ Start-Ansatz), aufklappbare Kurzrechnung, 100 % offline & KaTeX-gerendert ohne Schrägstrich-Brüche.
4. **Build & Mobile-Check:** `npm run build` fehlerfrei, 5-Tab-Leiste oben ohne Zeilenumbruch auf 360px Breite.
