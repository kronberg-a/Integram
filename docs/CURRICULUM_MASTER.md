# Integram – Master-Curriculum (11 Kurse · Einheitliche Themenmenge mit Filter)

Verbindlicher Gesamt-Themenkatalog für **Integram** (`app/src/content/`).

**Navigation (Einheitliche Themenmenge + Filter):** Hauptfilter `Alle` | `Mathe* (HHG)` | `Analysis` | `Techniken` | `Geo & LinAlg` | `Stochastik*` mit kontextsensitiven Subfiltern (`maE`, `MA-1+`, `MA-2+`, `MA-3+`, `MA-4+`, `Calc 1–3`, `Tech 1–3` etc.).  
*(Details zur Mathe\*-Erweiterung nach dem offiziellen HHG-Rahmenlehrplan `MA-SIC-ErwGK-SpezLK.pdf` siehe `app/docs/MATHE_STERN_SPEC.md`; Details zu `Geometrie` & `Vektoren & Matrizen` siehe `app/docs/GEOMETRY_LINALG_SPEC.md`.)*

---

## Hauptkurs: Integrationstechniken (`techniques` · 5 Sektionen · 15 Techniken)

Der Kern von **Integram** im *Math-Scribbles*-Stil: Jede Sektion widmet sich einer Technik-Familie mit **Erkennungs-Signatur („Wann greife ich zu diesem Werkzeug?“)**, lückenloser Null-Sprung-Herleitung, interaktiver Visualisierung und **Gültigkeits-/Gegenbeispiel-Check**.

* **Sektion 1 – Basis-Techniken (Fundament):**
  1. **$u$-Substitution & versteckte Ableitungen** *(vorhanden: `c1-15-substitution-rule`, verlinkt/ausgebaut)*
  2. **Partielle Integration & DI-Methode (Tabellenmethode)** *(Welle 1 – Ausbau von `c2-03-integration-by-parts`)*
  3. **Partialbruchzerlegung & quadratische Ergänzung** ($\arctan$ / $\ln$-Formen) *(vorhanden: `c2-04-partial-fractions`)*
* **Sektion 2 – Clevere Substitutionen:**
  4. **Trigonometrische & hyperbolische Substitution** ($\sqrt{a^2 \pm x^2}$) *(vorhanden: `c2-05-trig-substitution`)*
  5. **Weierstraß-Substitution ($t = \tan\frac{x}{2}$)** für rationale $\sin/\cos$-Integranden *(Welle 1 – NEU)*
  6. **Kehrwert- & $u = x \pm \frac{1}{x}$-Substitutionen** (z. B. $\int \frac{x^2+1}{x^4+1}\,dx$) *(Welle 1 – NEU)*
* **Sektion 3 – Symmetrie- & Spiegelungstricks:**
  7. **King’s Property** ($\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx$, z. B. $\int_0^{\pi/2}\frac{\sin^n x}{\sin^n x + \cos^n x}\,dx = \frac{\pi}{4}$) *(Welle 1 – NEU)*
  8. **Gerade/ungerade Zerlegung & Periodizität** *(Welle 2 – NEU)*
  9. **Glasser’s Master Theorem** ($x \mapsto x - \frac{a}{x}$ auf $(-\infty, \infty)$) *(Welle 2 – NEU)*
* **Sektion 4 – Nested Integrals & Mehrdimensionales:**
  10. **Nested Integrals (1D $\to$ 2D & Fubini-Tausch)** – Paradebeispiel $\int_0^1 \frac{x^b - x^a}{\ln x}\,dx = \int_0^1 \int_a^b x^y\,dy\,dx = \ln\frac{b+1}{a+1}$ *(Welle 1 – NEU)*
  11. **Gauß-Quadrierung & Polarkoordinaten** ($\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$) *(vorhanden: `ex-03-gaussian-integral`)*
  12. **Integrationsreihenfolge drehen** (unmögliche 2D-Integrale wie $\int_0^1\int_y^1 e^{-x^2}\,dx\,dy$) *(vorhanden: `c3-04-general-regions-swap`)*
* **Sektion 5 – Parameter-, Reihen- & DGL-Techniken (Königsklasse):**
  13. **Feynman-Technik (Ableiten unter dem Integralzeichen)** – z. B. $\int_0^\infty \frac{\sin x}{x}\,dx$ & $\int_0^1 \frac{\ln(1+x)}{1+x^2}\,dx$ *(vorhanden: `ex-02-feynman-trick`, Welle 1 ausbauen)*
  14. **Reihen im Integranden** (geometrische Reihe / Taylor reinziehen, z. B. $\int_0^1 \frac{\ln x}{1-x}\,dx = -\frac{\pi^2}{6}$) *(Welle 1 – NEU)*
  15. **Gamma- & Beta-Funktion ($\Gamma(n)$, $\mathrm{B}(p,q)$)** & DGL-/Laplace-Brücke *(Welle 2 – NEU)*

---

## Kurs 0: Precalculus & Brücken (`precalc` · 6 Themen)
1. Funktionen, Definitionsbereiche & Verkettungen $f(g(x))$
2. Umkehrfunktionen & Spiegelung an $y = x$
3. Die Eulersche Zahl $e$ & Logarithmengesetze
4. Trigonometrie im Bogenmaß & Einheitskreis
5. Komplexe Zahlen & Eulersche Formel $e^{i\pi} + 1 = 0$
6. Folgen, Summenzeichen & vollständige Induktion

## Kurs 1: Calculus 1 (`calc1` · 18 Themen)
* **Modul 1 – Grenzwerte & Stetigkeit:**
  1. Intuition & $\varepsilon$-$\delta$-Definition
  2. Grenzwertsätze & unbestimmte Formen
  3. **Der Schlüsselgrenzwert $\lim_{x\to 0}\frac{\sin x}{x} = 1$** *(fertig)*
  4. Stetigkeit & Zwischenwertsatz (IVT)
  5. Uneigentliche Grenzwerte & Asymptoten
* **Modul 2 – Ableitungen & Regeln:**
  6. **Ableitung als Grenzwert** *(fertig)*
  7. Potenz- & Linearitätsregel
  8. **Die Produktregel** *(Paket 2)*
  9. Die Quotientenregel
  10. Die Kettenregel
  11. Implizite Differentiation
  12. Ableitung der Umkehrfunktion & $(\ln x)' = \frac{1}{x}$
  13. Trigonometrische Ableitungen ($\sin, \cos, \tan$)
* **Modul 3 – Sätze & Anwendungen:**
  14. **Satz von Rolle & Mittelwertsatz (MWS)** *(Paket 2)*
  15. Regel von L’Hôpital
  16. Kurvendiskussion, Krümmung & Optimierung
  17. Newton-Verfahren (numerische Nullstellen)
* **Modul 4 – Integralrechnung:**
  18. **Riemann-Summen & bestimmtes Integral** *(fertig)*
  19. **Hauptsatz der Differential- & Integralrechnung (HDI)** *(Paket 2)*
  20. Substitutionsregel & Flächen zwischen Kurven

## Kurs 2: Calculus 2 (`calc2` · 12 Themen)
* **Modul 1 – Integrationstechniken:**
  1. Partielle Integration
  2. Trigonometrische Integrale & Substitution
  3. Partialbruchzerlegung
  4. Numerische Integration (Trapez- & Simpson-Regel)
* **Modul 2 – Uneigentliche Integrale & Geometrie:**
  5. Uneigentliche Integrale (Typ I & II)
  6. Rotationskörper (Scheiben- & Schalenmethode)
  7. Bogenlänge & Mantelfläche
  8. Polarkoordinaten & parametrische Kurven
* **Modul 3 – Folgen & Reihen:**
  9. **Die geometrische Reihe** *(Paket 2)*
  10. Konvergenzkriterien (Quotienten-, Wurzel- & Leibniz-Kriterium)
  11. Potenzreihen & Konvergenzradius
* **Modul 4 – Taylor & DGL:**
  12. **Taylor-Polynome & Restglied** *(fertig)*
  13. Gewöhnliche DGL (Trennung der Variablen & Schwingungen)

## Kurs 3: Calculus 3 (`calc3` · 11 Themen)
* **Modul 1 – Mehrdimensionale Funktionen:**
  1. 3D-Flächen & Höhenlinien
  2. **Partielle Ableitungen & 3D-Schnitte** *(fertig)*
  3. Satz von Schwarz (gemischte Ableitungen)
  4. **Tangentialebene im 3D-Raum** *(Paket 2)*
* **Modul 2 – Gradient & Optimierung im $\mathbb{R}^n$:**
  5. Gradient & Richtungsableitung
  6. Mehrdimensionale Kettenregel
  7. Hesse-Matrix, Extrema & Sattelpunkte
  8. Lagrange-Multiplikatoren (Nebenbedingungen)
* **Modul 3 – Mehrfachintegrale:**
  9. Doppelintegrale & Satz von Fubini
  10. Polarkoordinaten, Zylinder-/Kugelkoordinaten & Jacobi-Determinante
* **Modul 4 – Vektoranalysis:**
  11. Vektorfelder, Kurvenintegrale, Green, Stokes & Gauß

## Kurs 4: Extra – Geometrische Reihen & Analysis-Brücken (`extra` · 11 Themen)
* **Modul 1 – Visuelle geometrische Reihen (Beweise ohne Worte + Animationen):**
  1. **Quadrat-Halbierung & Viertelung ($\sum \frac{1}{2^k}=1$ und $\sum \frac{1}{4^k}=\frac{1}{3}$)** *(Paket 2!)*
  2. Strecken-Drittelung ($\sum \frac{1}{3^k} = \frac{1}{2}$) & alternierende geometrische Reihen
  3. **Koch-Schneeflocke** (Unendlicher Umfang, endliche Fläche $\frac{8}{5}A_0$)
  4. **Archimedes-Parabel-Quadratur** (Fläche via $\sum \frac{1}{4^k} = \frac{4}{3}A_\triangle$)
  5. Spirale & unendliche Bogenlänge ($r(\theta) = e^{-k\theta}$)
  6. Basel-Problem ($\sum \frac{1}{k^2} = \frac{\pi^2}{6}$)
* **Modul 2 – Weiterführende Analysis & Physik-Brücken:**
  7. Fourier-Reihen (Signale aus Sinus & Kosinus)
  8. Laplace-Transformation
  9. Das Gauß-Integral ($\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$)
  10. Variationsrechnung & Euler-Lagrange-Gleichung
  11. Differentialgeometrie (Krümmung & Frenet-Dreibein)

---

## Kurs 5: Geometrie – Komplexe Theoreme & Beweise (`geometry` · 3 Module · 11 Themen)
* **Modul 1 – Dreiecks- & Invarianz-Theoreme:**
  1. **Satz von Viviani** (Flächenbeweis, Vorzeichen-Außenbereich & Vektor-Brücke) *(Welle 1)*
  2. **Satz von Ceva** (Ecktransversalen, Flächenverhältnisse & Existenz der Merkwürdigen Punkte) *(Welle 1)*
  3. **Satz von Menelaos** (Kollinearität & das duale Vorzeichen-Prinzip zu Ceva) *(Welle 2)*
  4. **Satz von Napoleon** (Rotation, Kosinussatz & komplexe Zahlen) *(Welle 2)*
* **Modul 2 – Kreis- & Sehnenviereck-Theoreme:**
  5. **Satz von Ptolemäus** ($ac + bd = ef$ im Sehnenviereck via Ähnlichkeit + Additionstheorem-Brücke) *(Welle 1)*
  6. **Umfangswinkelsatz & Potenz eines Punktes** (Sehnen-/Sekanten-/Tangentensatz) *(Welle 2)*
  7. **Euler-Gerade & Feuerbach-Kreis** (Zentrische Streckung mit Faktor $-\frac{1}{2}$) *(Welle 2)*
* **Modul 3 – Meister-Theoreme & Diskrete Geometrie:**
  8. **Satz von Stewart** ($b^2 m + c^2 n = a(d^2 + mn)$ & Apollonios) *(Welle 3)*
  9. **Simson-Gerade** (Umkreis-Charakterisierung über 3 Sehnenvierecke) *(Welle 3)*
  10. **Satz von Pick** ($A = I + \frac{B}{2} - 1$ über Additivität & Elementardreiecke) *(Welle 3)*
  11. **Satz von Morley** (Winkeldrittelungs-Wunder nach Conways Rückwärts-Beweis) *(Welle 3)*

## Kurs 6: Vektoren & Matrizen – Lineare Algebra geometrisch (`linalg` · 3 Module · 12 Themen)
* **Modul 1 – Vektoren & Raumgeometrie:**
  1. **Skalarprodukt & orthogonale Projektion** (Kosinussatz-Herleitung & Hessesche Normalform) *(Welle 1)*
  2. **Kreuzprodukt & orientiertes Volumen (Spatprodukt)** *(Welle 2)*
  3. **Ebenen & Hessesche Normalform im $\mathbb{R}^3$** *(Welle 2)*
* **Modul 2 – Matrizen als lineare Abbildungen:**
  4. **Matrix-Vektor-Produkt & Gitter-Transformation** (Spalten = Bilder von $\vec{e}_1, \vec{e}_2$, 2D-Touch-Drag) *(Welle 1)*
  5. **Determinante als orientierter Flächenfaktor** (Geometrische Herleitung $ad-bc$ & Jacobi-Brücke) *(Welle 1)*
  6. **Matrixmultiplikation als Verkettung** ($AB \neq BA$ geometrisch) *(Welle 2)*
  7. **Inverse Matrix, Kern & Rang** (Dimensionskollaps & Rang-Nullitäts-Satz) *(Welle 2)*
* **Modul 3 – Spektral- & Zerlegungs-Meisterklasse:**
  8. **Eigenwerte, Eigenvektoren & Diagonalisierung** ($\det(A - \lambda I) = 0$) *(Welle 2)*
  9. **Gram-Schmidt & Orthonormalbasen (+ QR-Zerlegung)** *(Welle 3)*
  10. **Orthogonale Matrizen & Spektralsatz** ($A = Q\Lambda Q^T$) *(Welle 3)*
  11. **Singulärwertzerlegung (SVD: $A = U\Sigma V^T$)** *(Welle 3)*
  12. **Satz von Cayley-Hamilton** ($p_A(A) = 0$) *(Welle 3)*
  13. **Affiner Punktraum $A^3$ vs. Verschiebungsraum $V^3$** *(Mathe\* Welle 2)*
  14. **Cauchy-Schwarz-Ungleichung, Kugeln & Tangentialebenen** *(Mathe\* Welle 2)*
  15. **Abstrakte Lineare Abbildungen & Dimensionssatz** *(Mathe\* Welle 2)*
  16. **Markov-Ketten & Produktionsprozesse** *(Mathe\* Welle 2)*

---

## Kurs 7: `maE` – Folgen, Vollständigkeit, Räume & $\mathbb{C}$ (`mae` · 4 Module · 12 Themen)
*(Vollständige HHG-Erweiterungskurs-Spezifikation siehe `app/docs/MATHE_STERN_SPEC.md`.)*
* **Modul 1 – Folgen, Induktion & Vollständigkeit (Welle 1):**
  1. Vollständige Induktion & Bernoullische Ungleichung (`mae-01-induction`)
  2. Zahlenfolgen & $\varepsilon$-$N$-Konvergenz (`mae-02-sequence-limits`)
  3. Häufungswerte & Satz von Bolzano-Weierstraß (`mae-03-bolzano-weierstrass`)
  4. Vollständigkeit von $\mathbb{R}$, Intervallschachtelung & $\lim(1+\frac{1}{n})^n = e$ (`mae-04-completeness-monotone`)
  5. Cauchy-Kriterium & Banachscher Fixpunktsatz (`mae-05-cauchy-banach`)
* **Modul 2 – Strenge Stetigkeit & Große Sätze (Welle 1):**
  6. Stetigkeit ($\varepsilon$-$\delta$ vs. Folgen), Definitionslücken & gleichmäßige Stetigkeit (`mae-06-epsilon-delta-continuity`)
  7. Nullstellen-, Zwischenwert- & Extremwertsatz (`mae-07-ivt-evt`)
* **Modul 3 – Abstrakte Vektorräume, Basis & Gauß-LGS (Welle 1):**
  8. Vektorraum-Axiome & Unterraumkriterium (`mae-08-abstract-vectorspaces`)
  9. Lineare Unabhängigkeit, Basis, Austauschsatz & Dimension (`mae-09-basis-dimension`)
  10. Gauß-Verfahren, Rang & Lösungsraum-Struktur ($\vec{x}_p + \ker A$) (`mae-10-gauss-lgs`)
* **Modul 4 – Komplexe Zahlen & Algebra (Welle 2):**
  11. Der Körper $\mathbb{C}$, Gauß-Ebene & Nicht-Anordnbarkeit (`mae-11-complex-field`)
  12. Satz von Moivre, $n$-te Wurzeln & Fundamentalsatz der Algebra (`mae-12-moivre-fta`)

## Kurs 8: `Stochastik*` – Wahrscheinlichkeit, Grenzwertsätze & Statistik (`stochastik` · 3 Module · 8 Themen · Welle 3)
* **Modul 1 – Wahrscheinlichkeit & Bayes (`MA-2+`):**
  1. Wahrscheinlichkeitsmaß, Urnenmodelle & Paradoxa (`st-01-probability-axioms`)
  2. Bedingte Wahrscheinlichkeit, Unabhängigkeit & Bayes (`st-02-bayes-independence`)
* **Modul 2 – Zufallsgrößen, Tschebyschew & Verteilungen (`MA-4+`):**
  3. Zufallsgrößen, Erwartungswert, Varianz & Ungleichung von Tschebyschew (`st-03-random-variables-chebyshev`)
  4. Bernoulli-Ketten, Binomialverteilung & Poisson-Ausblick (`st-04-binomial-bernoulli`)
  5. Normalverteilung, De Moivre–Laplace & $k\sigma$-Intervalle (`st-05-normal-approximation`)
* **Modul 3 – Grenzwertsätze & Beurteilende Statistik (`MA-4+`):**
  6. Gesetz der großen Zahlen & Zentraler Grenzwertsatz (`st-06-lln-clt`)
  7. Hypothesentests: Null-/Gegenhypothese, Fehler 1. & 2. Art (`st-07-hypothesis-testing`)
  8. Konfidenzintervalle & $\chi^2$-Ausblick (`st-08-confidence-intervals`)
