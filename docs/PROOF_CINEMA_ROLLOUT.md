# Proof-Cinema Rollout-Audit: Alle 57 Lektionen

Vollständiger Scan aller **57 Lektionen** in `app/src/content/` mit konkreter Zuordnung der **3 Verbesserungen**:
1. **Beweis-Kino** (Roadmap + Vorher→Nachher-Zeile + `FitKaTeX` Auto-Scale + Pre-Reveal Checkpoint + Markdown-Fix)
2. **1-Tap-Glossar & Werkzeugkiste** (automatisch aufgelöste `ruleTags` & `prerequisites`)
3. **Synchronisierte Schritt-Skizze (Option A)** (Canvas mit `stage` ODER interaktive Algebra-Skizze)

> **Scan-Ergebnis:** 55 von 57 Lektionen hatten überbreite Formeln (>75 Zeichen), 23 von 57 enthielten ungerendertes `**Markdown**`, und 177 verschiedene `ruleTags` waren bisher toter, nicht-klickbarer Text.

---

## Gesamt-Architektur (gilt global für alle 57 Lektionen)

| Hebel | Globale Engine-Umsetzung | Wirkung auf alle 57 Lektionen |
|---|---|---|
| **Beweis-Kino** | `LessonPlayerPage` + `FitKaTeX` + `MathText` (inkl. Markdown) | 55/57 überbreite Formeln automatisch eingepasst; 23/57 Markdown-Fehler behoben; Roadmap & Vorher→Nachher in allen 57 Lektionen aktiv |
| **1-Tap-Glossar** | `src/content/glossary.ts` (~40 Einträge) + `GlossarySheet` + Matcher | Alle 177 `ruleTags` & `prerequisites` automatisch verknüpft; Werkzeugkiste vor jeder Herleitung |
| **Schritt-Skizze (Option A)** | `StickyStage` (auto-open in Herleitung) + `stage`-Param + 5 Algebra-Skizzen-Modi + neue Einheitskreis-Szene | Jeder einzelne Herleitungsschritt in allen 57 Lektionen hat eine passende, synchronisierte interaktive Skizze |

---

## Lektions-spezifische Zuordnung (alle 57 Lektionen)

### Precalculus (1 Lektion)
| ID | Titel | Skizzen-Typ (Option A) | Kern-Glossar-Verknüpfungen | Besonderer Fokus |
|---|---|---|---|---|
| `p0-01-euler-number` | Die Eulersche Zahl $e$ | Canvas `euler-compound` (`stage` 0..4) + `algebra-cancel` bei Abschätzung | Binomischer Lehrsatz, Fakultät, Geometrische Reihe | Überbreite Abschätzung (`maxF: 174`) via `FitKaTeX` |

### Calculus 1 (15 Lektionen)
| ID | Titel | Skizzen-Typ (Option A) | Kern-Glossar-Verknüpfungen | Besonderer Fokus |
|---|---|---|---|---|
| `c1-01-sinx-over-x` | Schlüsselgrenzwert $\frac{\sin x}{x}$ | **Neu: `unit-circle-squeeze`** (Schritt 1–2) → `limit-epsilon-delta` (Schritt 3–5) | Bogenmaß, Sandwich-Satz, Kehrwert-Ungleichung | Einheitskreis-Flächen endlich sichtbar! |
| `c1-02-derivative-limit` | Ableitung als Grenzwert | Canvas `secant-to-tangent` (`stage`) + `algebra-cancel` bei $h$-Kürzung | 1. Binomische Formel, Kürzen ($h \neq 0$), Stetigkeit | Schritt 4–5 Kürzen visuell zeigen |
| `c1-03-riemann-integral` | Riemann-Integral | Canvas `riemann-sum` (`stage` 0..4) | Summenformel $\sum k^2$, Grenzwertsätze | Schritt 3 Summenformel im Glossar |
| `c1-04-product-rule` | Produktregel | Canvas `product-rule-area` (`stage` 0..4: L-Stück → orange Trennlinie → 2 Streifen → $h \to 0$) | Produktive Null, Stetigkeit, Grenzwertsätze | Breite Zähler (`maxF: 121`) + Pre-Reveal Checkpoint |
| `c1-05-mean-value-theorem` | Mittelwertsatz (MWS) | Canvas `mean-value-theorem` (`stage` 0..4: Sekante → Abstand $h(x)$ → Rolle → Tangente) | Geradengleichung, Satz von Rolle, Extremwertsatz | Satz von Rolle direkt per 1 Tap erklärbar |
| `c1-06-fundamental-theorem` | Hauptsatz (HDI) | Canvas `ftc-area-derivative` (`stage` 0..3) | Intervalladditivität, Extremwertsatz, Sandwich-Satz | Zuwachsstreifen pro Schritt hervorgehoben |
| `c1-07-power-sum-rule` | Potenz- & Summenregel | `algebra-cancel` (Binom-Terme + $h$-Kürzung) + `secant-to-tangent` | Binomischer Lehrsatz, Kürzen ($h \neq 0$), Grenzwertsätze | Binomischer Lehrsatz sofort per 1 Tap nachschlagbar |
| `c1-08-quotient-rule` | Quotientenregel | `algebra-flow` (Bruchrechnung & Produktregel-Diff) | Bruchrechnung, Stetigkeit, Produktregel | Sehr lange Formel (`maxF: 174`) via `FitKaTeX` |
| `c1-09-chain-rule` | Kettenregel | Canvas `chain-rule-gears` (`stage` 0..3) | Erweitern, Stetigkeit, Grenzwertsätze | Erweitern-Lücke ($g(x+h)=g(x)$) klar hervorgehoben |
| `c1-10-elementary-derivatives` | Elementare Ableitungen | `algebra-flow` + `limit-epsilon-delta` / `euler-compound` | Additionstheorem, $\lim \frac{\sin x}{x}$, Potenzgesetze, Kettenregel | Additionstheorem im 1-Tap-Glossar |
| `c1-11-implicit-lhopital` | Implizite Diff. & L’Hôpital | Canvas `mean-value-theorem` (`stage` 0..2) | Mittelwertsatz (Cauchy), Grenzwertsätze | MWS-Verknüpfung in Werkzeugkiste |
| `c1-12-basic-integrals-c` | Stammfunktionen & $+C$ | Canvas `antiderivative-family` (`stage` 0..2) | Linearität, Mittelwertsatz | Konstanzsatz aus MWS per 1 Tap |
| `c1-13-areas-between-curves` | Flächen zwischen Kurven | Canvas `area-between-curves` (`stage` 0..2) | Riemann-Summe, Schnittpunkte | Rechteckstreifen-Höhe $|f-g|$ synchron |
| `c1-14-mean-value-integral` | Mittelwertsatz der Integralrechnung | Canvas `mean-value-integral` (`stage` 0..2) | Extremwertsatz (Weierstraß), Monotonie, Zwischenwertsatz | Weierstraß & ZWS im 1-Tap-Glossar |
| `c1-15-substitution-rule` | Substitutionsregel | `algebra-substitution` + Canvas `substitution-area-match` | Kettenregel, Hauptsatz (HDI) | $u$/$du$-Farbzuordnung + Grenzentausch |

### Calculus 2 (9 Lektionen inkl. Extra)
| ID | Titel | Skizzen-Typ (Option A) | Kern-Glossar-Verknüpfungen | Besonderer Fokus |
|---|---|---|---|---|
| `c2-01-taylor-polynomials` | Taylor-Polynome | Canvas `taylor-polynomial` (`stage` 0..3: Grad $1 \to 3 \to 5$) | Potenzregel, Fakultät $k!$ | Mehrfach-Ableitung übersichtlich |
| `c2-02-geometric-series` | Geometrische Reihe | Canvas `geometric-series` (`stage` 0..4) + `algebra-cancel` (Teleskop) | Teleskopsumme, Grenzwertsätze | Teleskop-Kürzung visuell |
| `c2-03-integration-by-parts` | Partielle Integration | Canvas `product-rule-area` (`stage` 0..2) | Produktregel, Linearität, Hauptsatz | Klare Verbindung zur Produktregel |
| `c2-04-partial-fractions` | Partialbruchzerlegung | `algebra-coverup` / `algebra-flow` | Partialbruchzerlegung, Grundintegrale | Überbreite Brüche (`maxF: 175`) via `FitKaTeX` |
| `c2-05-trig-substitution` | Trigonometrische Substitution | Canvas `trig-sub-semicircle` (`stage` 0..3) + `algebra-substitution` | Trig. Pythagoras, Doppelwinkel, Hauptsatz | Sehr lange Formel (`maxF: 250`) via `FitKaTeX` |
| `c2-06-improper-integrals` | Uneigentliche Integrale | Canvas `improper-integral-p` (`stage` 0..2) | Potenzregel, Grenzwert $b \to \infty$ | Sehr lange Formel (`maxF: 229`) via `FitKaTeX` |
| `c2-07-solids-arclength` | Rotationskörper & Bogenlänge | Canvas `solid-of-revolution` (`stage` 0..2) | Riemann-Summe, Pythagoras | Scheiben-Volumen $\pi r^2 dx$ |
| `c2-08-numerical-integration` | Numerische Integration | Canvas `gaussian-bell-integral` (`stage` 0..2) | Trapez-/Simpson-Regel, Fehlerordnung | `maxF: 168` via `FitKaTeX` |
| `ex-01-visual-quarter-series` | Visuelle Viertel-Reihe | Canvas `visual-square-series` (`stage` 0..3) | Geometrische Reihe, Nullfolge | `maxF: 189` via `FitKaTeX` |

### Calculus 3 (7 Lektionen)
| ID | Titel | Skizzen-Typ (Option A) | Kern-Glossar-Verknüpfungen | Besonderer Fokus |
|---|---|---|---|---|
| `c3-01-partial-derivatives` | Partielle Ableitungen | Canvas `partial-derivative-3d` (`stage` 0..2) | Differenzenquotient, Grenzwert | Konstante Variable $y$ visuell eingefroren |
| `c3-02-tangent-plane` | Tangentialebene | Canvas `tangent-plane-3d` (`stage` 0..2) | Partielle Ableitung, Geradengleichung | `maxF: 193` via `FitKaTeX` |
| `c3-03-double-integrals-fubini` | Doppelintegrale & Fubini | Canvas `double-integral-volume` (`stage` 0..2) | 2D-Riemann-Summe, Satz von Fubini | Fubini im 1-Tap-Glossar |
| `c3-04-general-regions-swap` | Allgemeine Gebiete & Tausch | Canvas `nested-fubini-2d` (`stage` 0..2) | Satz von Fubini, Substitution | Gebiet-Kippen visuell |
| `c3-05-polar-jacobian` | Polarkoordinaten & Jacobi | Canvas `polar-jacobian-patch` (`stage` 0..2) | Partielle Ableitung, 2×2-Determinante, Pythagoras | Sehr lange Determinante (`maxF: 234`) via `FitKaTeX` |
| `c3-06-triple-integrals` | Dreifach- & Kugelkoordinaten | Canvas `solid-of-revolution` + `polar-jacobian-patch` | 3D-Geometrie, Jacobi-Determinante | Sehr lange Formel (`maxF: 267`) via `FitKaTeX` |
| `c3-07-line-integrals` | Kurvenintegrale | Canvas `gradient-field-3d` (`stage` 0..2) | Skalarprodukt, Kettenregel, Hauptsatz (HDI) | Wegunabhängigkeit klar gekoppelt |

### Integrationstechniken 1–3 (25 Lektionen)
| ID | Titel | Skizzen-Typ (Option A) | Kern-Glossar-Verknüpfungen | Besonderer Fokus |
|---|---|---|---|---|
| `tech-di-method` | DI-Methode | **`algebra-di-table`** (Spalten → Zeilen → Diagonal-Pfeile!) | LIATE, Partielle Integration | Ersetzt unpassendes Rechteck; `maxF: 260`; Markdown-Fix |
| `tech-complexify` | Komplexifizierung ($e^{ix}$) | `algebra-flow` + `euler-compound` | Eulersche Formel, Konjugiert erweitern | Euler-Formel per 1 Tap; Markdown-Fix |
| `tech-weierstrass` | Weierstraß-Substitution | `algebra-substitution` + `trig-sub-semicircle` | Doppelwinkel, Arctan-Integral | `maxF: 211`; Markdown-Fix |
| `tech-reciprocal-sub` | Kehrwert- & $x \pm 1/x$-Tricks | `algebra-substitution` | Binomische Ergänzung, Arctan-Integral | `u = x - 1/x` Mapping; Markdown-Fix |
| `tech-heaviside-coverup` | Heaviside Cover-Up | **`algebra-coverup`** (Faktor zuhalten + einsetzen!) | Partialbruchzerlegung, Grundintegrale | Ersetzt unpassende Kurve; Markdown-Fix |
| `tech-laisant-inverse` | Laisant-Umkehrfunktion | Canvas `laisant-inverse-area` (`stage` 0..3) | Substitution, Partielle Integration, Pythagoras | Flächen-Komplement pro Schritt |
| `tech-hyperbolic-euler-sub` | Hyperbolische & Euler-Sub | `algebra-substitution` + `trig-sub-semicircle` | Hyperbel-Identität ($\cosh^2-\sinh^2=1$), Logarithmus | Hyperbel-Identität im Glossar |
| `tech-chebyshev-binomial` | Chebyshev-Binomial | `algebra-substitution` | Substitutionsregel, Polynom-Integration | Fall-Check & $u$-Mapping |
| `tech-kings-property` | King’s Property | Canvas `kings-symmetry` (`stage` 0..3) | King’s Property, Komplementärwinkel | `maxF: 253` via `FitKaTeX`; Markdown-Fix |
| `tech-even-odd-exp` | $1/(1+e^x)$-Symmetrie | Canvas `kings-symmetry` (`stage` 0..2) | Parität, King’s Property | Spiegelung $x \mapsto -x$ synchron |
| `tech-queens-lobachevsky` | Queen’s & Lobachevsky | Canvas `kings-symmetry` (`stage` 0..2) | King’s Property, Doppelwinkel, Logarithmusgesetz | Queen’s Property im Glossar |
| `tech-glasser-master` | Glasser’s Master Theorem | Canvas `gaussian-bell-integral` (`stage` 0..2) + `algebra-substitution` | Glasser’s Master Theorem, Quadratische Formel | Glasser-Theorem per 1 Tap |
| `tech-nested-fubini` | Nested Integrals (1D→2D) | Canvas `nested-fubini-2d` (`stage` 0..3) | Hauptsatz (HDI), Satz von Fubini/Tonelli, Logarithmusgesetz | Tonelli/Fubini per 1 Tap |
| `ex-03-gaussian-integral` | Gaußsches Integral | Canvas `gaussian-bell-integral` → `polar-jacobian-patch` (`stage`) | Potenzgesetz, Fubini, Polarkoordinaten | 1D → 2D → Polar synchron |
| `tech-schwinger-param` | Schwinger-Parametrisierung | Canvas `nested-fubini-2d` (`stage` 0..2) | Satz von Fubini, Arctan-Integral | Parameter-Darstellung $1/A = \int_0^\infty e^{-At}dt$ |
| `ex-02-feynman-trick` | Feynman-Technik | Canvas `ftc-area-derivative` (`stage` 0..3) | Leibniz-Regel (Feynman), Potenzregel | Differenzieren unter dem Integral per 1 Tap |
| `tech-frullani` | Frullani-Integral | Canvas `improper-integral-p` (`stage` 0..3) + `algebra-cancel` | Teleskop-Kürzung, Mittelwertsatz | `maxF: 248` via `FitKaTeX` |
| `tech-piecewise-floor` | Stückweise Integrale ($\lfloor x \rfloor$) | Canvas `riemann-sum` (`stage` 0..2) | Intervalladditivität, Hauptsatz, Summenformel | Treppen-Zerlegung pro Schritt |
| `tech-ode-integral` | DGL-Methode für Integrale | `algebra-flow` + `gaussian-bell-integral` | Leibniz-Regel, Partielle Integration | DGL $I'(\alpha) = \dots$ sauber strukturiert |
| `tech-series-integrand` | Reihen-Entwicklung | Canvas `series-integrand` (`stage` 0..3) | Monotone Konvergenz, Geometrische Reihe, Basel-Problem | Basel-Problem ($\pi^2/6$) im Glossar |
| `tech-gamma-beta` | Gamma- & Beta-Funktion | `algebra-flow` + `gaussian-bell-integral` | Gamma-/Beta-Funktion, Partielle Integration | $\Gamma(n+1)=n\Gamma(n)$ im Glossar |
| `tech-laplace-integral` | Laplace-Transformation | `algebra-flow` + `improper-integral-p` | Laplace-Transformation, Arctan-Integral | Standard-Laplace-Paare im Glossar |
| `tech-fourier-parseval` | Fourier & Parseval | Canvas `series-integrand` (`stage` 0..2) | Parseval-Gleichung, Parität, Partielle Integration | `maxF: 220` via `FitKaTeX`; Parseval im Glossar |
| `tech-ramanujan-master` | Ramanujan’s Master Theorem | `algebra-flow` + `improper-integral-p` | Binomialreihe, Gamma-Funktion, Ramanujan-Master | Alle 3 Boss-Sätze im 1-Tap-Glossar |
| `tech-contour-residue` | Konturintegration & Residuen | Canvas `contour-semicircle` (`stage` 0..2) | Komplexe Wurzeln, Eulersche Formel, Residuensatz | Polstellen im Halbkreis synchron |
