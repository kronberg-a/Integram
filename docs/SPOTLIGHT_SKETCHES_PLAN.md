# Spotlight-Skizzen-Plan: Selektives Hervorheben & Ausgrauen für alle 57 Lektionen

Dieses Dokument definiert für **alle 57 Lektionen** in `app/src/content/`, welche Elemente der synchronisierten Schritt-Skizze (`StickyStage → Skizze`) im jeweiligen Herleitungsschritt **farbig hervorgehoben** sind und welche **ruhig grau** (`fill: rgba(148,163,184,0.10)`, `stroke: #cbd5e1`, `label: #94a3b8`) im Hintergrund bleiben.

---

## Globales Farb-Protokoll (Spotlight-Helper `spot(...)`)
* **Aktiv (Fokus des aktuellen Schritts):** Präzise Braun-Akzentfarbe (`#4338CA` Indigo, `#F97316` Orange, `#0D9488` Teal, `#E11D48` Rose), volle Linienbreite (`2–2.8px`), scharfes Label (`#18191C`).
* **Inaktiv (räumlicher Kontext):** Neutral-Grau (`rgba(148,163,184,0.10)` Füllung, `#cbd5e1` Rand, `#94a3b8` Text) – bleibt als Orientierung sichtbar, konkurriert aber nicht ums Auge.
* **Ansteuerung:** Automatisch über `params.stage` (`0..N-1`) im `LessonPlayerPage` (ohne Änderungen an einzelnen Karten nötig, optional feinjustierbar über `step.animation.params`).

---

## Vollständige Zuordnung aller 57 Lektionen

### 1. Precalculus (1 Lektion)
| Lektion | Szene / Skizze | Schritt-Spotlight (Aktiv vs. Grau) |
|---|---|---|
| `p0-01-euler-number` | `euler-compound` + `algebra-cancel` | **S1–S2:** Zins-Balken aktiv, Grenzwertlinie $e$ grau → **S3–S5:** Obergrenze $3$ & Grenzwertlinie $e$ aktiv, Einzelbalken grau |

### 2. Calculus 1 (15 Lektionen)
| Lektion | Szene / Skizze | Schritt-Spotlight (Aktiv vs. Grau) |
|---|---|---|
| `c1-01-sinx-over-x` | `unit-circle-squeeze` (S1–2) → `limit-epsilon-delta` (S3–5) | **S1:** Alle 3 Flächen gestaffelt aktiv, Hilfskreis grau → **S2:** Nur Höhen $\sin x$, Bogen $x$, $\tan x$ & $r=1$ aktiv, Flächen leicht gedimmt → **S3–S4:** Nur Schranken $\cos x$ und $1$ aktiv → **S5:** Zielpunkt $(0, 1)$ & Einschnürung aktiv, Außenbereiche grau |
| `c1-02-derivative-limit` | `secant-to-tangent` + `algebra-cancel` | **S1:** Sekante & Steigungsdreieck $\Delta x, \Delta y$ aktiv, Tangente grau → **S2–S5:** Kürzungs-Skizze (Vorher grau, gekürzter Term aktiv) → **S6:** Nur Tangente & Punkt $(x_0, f(x_0))$ aktiv, Sekante grau |
| `c1-03-riemann-integral` | `riemann-sum` | **S1–S2:** Nur Rechteck-Balken & Breite $\Delta x$ aktiv, Kurve dezent grau → **S3–S4:** Flächensumme & Indizes aktiv → **S5:** Exakte Kurvenfläche aktiv, grobe Balken grau |
| `c1-04-product-rule` | `product-rule-area` | **S1:** Basis $f\cdot g$ **grau**, gesamter L-Zuwachs aktiv → **S2:** Basis **grau**, orange Schnittlinie $f(x+h)g(x)$ + getrennte Streifen aktiv → **S3:** Basis **grau**, Streifen $f\Delta g$ (Teal) & $g\Delta f$ (Orange) aktiv → **S4:** Basis **grau**, verschwindende Ecke $\Delta f\Delta g$ (Rose) + Streifen aktiv → **S5:** Basis & Ecke **grau**, nur $f'g$ & $fg'$ aktiv |
| `c1-05-mean-value-theorem` | `mean-value-theorem` | **S1:** Nur Sekante & Endpunkte $(a,f(a)),(b,f(b))$ aktiv; Tangente & $c$ **grau/ausgeblendet** → **S2–S3:** Nur vertikaler Abstand $h(x)=f(x)-s(x)$ aktiv; Kurve & Sekante grau → **S4–S5:** Parallele Tangente bei $c$ & Sekante aktiv; Hilfslinien grau |
| `c1-06-fundamental-theorem` | `ftc-area-derivative` | **S1:** Alte Fläche $[a,x]$ **grau**, nur Zuwachsstreifen $[x,x+h]$ aktiv → **S2:** Alte Fläche **grau**, Streifen + Schranken $m\cdot h, M\cdot h$ aktiv → **S3–S4:** Alte Fläche **grau**, nur Höhe $f(x)$ am schrumpfenden Streifen aktiv |
| `c1-07-power-sum-rule` | `algebra-cancel` + `secant-to-tangent` | **S1:** Ansatz aktiv → **S2–S4:** In Kürzungs-Skizze Vorher-Term grau, wegfallendes $x^n$ & Kürzfaktor $h$ farbig aktiv → **S5:** Grenzwert-Tangente aktiv, Sekante grau |
| `c1-08-quotient-rule` | `product-rule-area` / `secant-to-tangent` | **S1–S3:** Nur aktiver Zuwachs-Bruch aktiv, Basis grau → **S4–S5:** Ergebnis-Tangente aktiv |
| `c1-09-chain-rule` | `chain-rule-gears` | **S1–S2:** Inneres Zahnrad $g'(x)$ aktiv, äußeres grau → **S3–S4:** Kopplung $f'(g(x))\cdot g'(x)$ beider Zahnräder aktiv |
| `c1-10-elementary-derivatives` | `limit-epsilon-delta` / `euler-compound` | **S1–S2:** Nur Grenzwertpunkt bei $h=0$ aktiv, Außenkurve grau → **S3–S5:** Wachstums-Tangente bei $e^x$ aktiv |
| `c1-11-implicit-lhopital` | `mean-value-theorem` | **S1–S2:** Sekanten-Steigung bei $a$ aktiv, Rest grau → **S3:** Tangenten-Verhältnis $f'(a)/g'(a)$ aktiv |
| `c1-12-basic-integrals-c` | `antiderivative-family` | **S1:** Kurvenschar komplett grau, eine Referenzkurve aktiv → **S2–S3:** Vertikaler Versatz $+C$ aktiv, übrige Kurven grau |
| `c1-13-areas-between-curves` | `area-between-curves` | **S1:** Nur ein vertikaler Streifen $f(x)-g(x)$ aktiv, Gesamtfläche grau → **S2:** Schraffierte Gesamtfläche aktiv → **S3:** Nur Schnittpunkte $a, b$ aktiv |
| `c1-14-mean-value-integral` | `mean-value-integral` | **S1:** Min/Max-Linien $m, M$ aktiv, Mittelwert-Rechteck grau → **S2–S3:** Flächengleiches Mittelwert-Rechteck $f(c)(b-a)$ aktiv, Schranken grau |
| `c1-15-substitution-rule` | `algebra-substitution` + `substitution-area-match` | **S1:** Inneres $g(x)$ & $g'(x)$ farbig, Rest grau → **S2–S3:** Transformierte Fläche über $[g(a),g(b)]$ aktiv, Originalfläche grau |

### 3. Calculus 2 (9 Lektionen inkl. Extra)
| Lektion | Szene / Skizze | Schritt-Spotlight (Aktiv vs. Grau) |
|---|---|---|
| `c2-01-taylor-polynomials` | `taylor-polynomial` | **S1:** Nur Punkt $(0, f(0))$ & Tangente aktiv, höhere Kurve grau → **S2–S3:** Krümmung/Grad wächst synchron → **S4:** $T_5(x)$ & Original $\sin x$ im Fokus |
| `c2-02-geometric-series` | `geometric-series` + `algebra-cancel` | **S1–S2:** Balken $1, q, q^2$ aktiv → **S3:** Teleskop-Skizze (innere Terme grau durchgestrichen, Randterme aktiv) → **S4–S5:** Grenzwert $1/(1-q)$ aktiv |
| `c2-03-integration-by-parts` | `product-rule-area` | **S1:** Rechteck $u\cdot v$ aktiv → **S2–S3:** Die beiden Teilflächen $\int u\,dv$ und $\int v\,du$ farbig getrennt, Rahmen grau |
| `c2-04-partial-fractions` | `algebra-coverup` | **S1:** Ganzer Nenner aktiv → **S2–S3:** Aktiver Linearfaktor ausgeblendet/markiert, Rest-Nenner aktiv, andere Faktoren grau → **S4:** Einzelbrüche aktiv |
| `c2-05-trig-substitution` | `trig-sub-semicircle` + `algebra-substitution` | **S1:** Winkel $\theta$ & Dreieck aktiv, Kreisfläche grau → **S2–S3:** Wurzel-Kathete $\sqrt{1-x^2}=\cos\theta$ aktiv → **S4:** Integrierte Sektorfläche aktiv |
| `c2-06-improper-integrals` | `improper-integral-p` | **S1:** Divergente Fläche ($p=1$) aktiv → **S2–S3:** Konvergente Endfläche ($p>1$) & Grenze $b\to\infty$ aktiv, linker Kern grau |
| `c2-07-solids-arclength` | `solid-of-revolution` | **S1:** Nur eine Zylinderscheibe $\pi r^2 dx$ aktiv, Restkörper grau → **S2–S3:** Gesamter Rotationskörper / Bogenelement $ds$ aktiv |
| `c2-08-numerical-integration` | `gaussian-bell-integral` | **S1–S2:** Parabel-/Trapez-Stützstellen aktiv, exakte Kurve grau → **S3:** Fehlerband zwischen Kurve und Approximation aktiv |
| `ex-01-visual-quarter-series` | `visual-square-series` | **S1:** Nur erstes Viertel-Dreierpack aktiv, Restquadrat grau → **S2–S4:** Rekursive Unterquadrate schrittweise aktiv |

### 4. Calculus 3 (7 Lektionen)
| Lektion | Szene / Skizze | Schritt-Spotlight (Aktiv vs. Grau) |
|---|---|---|
| `c3-01-partial-derivatives` | `partial-derivative-3d` | **S1–S2:** Schnittebene $y = \text{const}$ & Schnittkurve aktiv, 3D-Restfläche grau → **S3:** Tangentenvektor $\partial f/\partial x$ aktiv |
| `c3-02-tangent-plane` | `tangent-plane-3d` | **S1–S2:** Berührpunkt & beide Tangentenlinien aktiv, Fläche grau → **S3:** Aufgespannte Tangentialebene aktiv |
| `c3-03-double-integrals-fubini` | `double-integral-volume` | **S1:** 2D-Säulengitter aktiv → **S2:** Eine Scheibe $A(y)$ aktiv, Restvolumen grau → **S3:** Gesamtes Volumen aktiv |
| `c3-04-general-regions-swap` | `nested-fubini-2d` | **S1:** Vertikale Streifen ($dy\,dx$) aktiv, horizontale grau → **S2–S3:** Horizontale Streifen ($dx\,dy$) & getauschte Grenzen aktiv |
| `c3-05-polar-jacobian` | `polar-jacobian-patch` | **S1–S2:** Polares Flächenelement $dr \times r\,d\theta$ aktiv, Restgitter grau → **S3:** Bogenlänge $r\,d\theta$ hervorgehoben |
| `c3-06-triple-integrals` | `solid-of-revolution` + `polar-jacobian-patch` | **S1–S2:** Radius- & Winkel-Element aktiv, Rest grau → **S3:** Produkt-Volumen aktiv |
| `c3-07-line-integrals` | `gradient-field-3d` | **S1:** Vektorfeld-Pfeile entlang des Wegs aktiv, Umfeld grau → **S2–S3:** Nur Start- & Endpunkt $f(B)-f(A)$ aktiv, Wegkurve grau |

### 5. Integrationstechniken 1–3 (25 Lektionen)
| Lektion | Szene / Skizze | Schritt-Spotlight (Aktiv vs. Grau) |
|---|---|---|
| `tech-di-method` | `algebra-di-table` | **S1:** Nur Zeile 0 ($D_0, I_0$) aktiv → **S2:** Alle ausgefüllten Zeilen aktiv, Pfeile noch aus → **S3:** Aktive Diagonale orange/teal hervorgehoben, übrige Zeilen **grau** → **S4:** Ergebnis-Zeile aktiv |
| `tech-heaviside-coverup` | `algebra-coverup` | **S1:** Alle 3 Nennerfaktoren neutral → **S2:** Nur $(x-1)$ zugehalten, Rest aktiv → **S3:** Nur $(x+2)$ zugehalten, $(x-1)$ wieder frei → **S4:** Alle 3 Koeffizienten aktiv |
| `tech-complexify` | `euler-compound` | **S1:** Realteil-Projektion $\cos x$ aktiv, Imaginärteil grau → **S2–S4:** Komplexe Spiral-/Realteil-Trennung aktiv |
| `tech-weierstrass` | `algebra-substitution` → `trig-sub-semicircle` | **S1–S3:** Vorher-Term grau, ersetzte $t$-Terme aktiv → **S4:** Arctan-Kurve aktiv |
| `tech-reciprocal-sub` | `algebra-substitution` | **S1–S4:** Vorher-Zeile grau, aktive Umformung ($x^2$-Kürzung / $u = x-1/x$) aktiv |
| `tech-laisant-inverse` | `laisant-inverse-area` | **S1–S2:** Rechteck $x\cdot f^{-1}(x)$ aktiv, Kurvenfläche grau → **S3–S4:** Komplementärfläche $\int f(y)\,dy$ aktiv |
| `tech-hyperbolic-euler-sub` | `algebra-substitution` → `trig-sub-semicircle` | **S1–S3:** Aktive $\cosh/\sinh$-Ersetzung farbig, vorheriger Term grau |
| `tech-chebyshev-binomial` | `algebra-substitution` | **S1–S3:** Aktive $u$-Substitution farbig, Ausgangsterm grau |
| `tech-kings-property` | `kings-symmetry` | **S1:** Originalkurve $f(x)$ aktiv, Spiegelbild **grau** → **S2:** Gespiegelte Kurve $f(a+b-x)$ aktiv, Original **grau** → **S3–S4:** Summen-Band $f(x)+f(a+b-x)=1$ aktiv, Einzelkurven grau |
| `tech-even-odd-exp` | `kings-symmetry` | **S1:** Spiegelung $x \mapsto -x$ aktiv → **S2–S3:** Summe $I+I$ aktiv, Einzelkurven grau |
| `tech-queens-lobachevsky` | `kings-symmetry` | **S1:** Symmetrie-Hälften aktiv → **S2–S3:** Gefaltetes Intervall $[0, \pi/2]$ aktiv, rechte Hälfte grau |
| `tech-glasser-master` | `gaussian-bell-integral` | **S1–S2:** Verschobene Kurve aktiv, Original grau → **S3:** Flächengleichheit beider Kurven aktiv |
| `tech-nested-fubini` | `nested-fubini-2d` | **S1–S2:** Vertikaler $y$-Streifen aktiv, Gebiet grau → **S3–S4:** Horizontaler $x$-Streifen nach Fubini-Tausch aktiv |
| `ex-03-gaussian-integral` | `gaussian-bell-integral` → `polar-jacobian-patch` | **S1:** 1D-Glockenkurve aktiv → **S2–S3:** 2D-Polar-Kreisringe aktiv, kartesisches Gitter grau → **S4–S5:** Ergebnis $\sqrt{\pi}$ aktiv |
| `tech-schwinger-param` | `nested-fubini-2d` | **S1:** Vertikale Parameter-Achse aktiv → **S2–S3:** Getauschte Integrationsrichtung aktiv |
| `ex-02-feynman-trick` | `ftc-area-derivative` | **S1:** Parameter-Kurve $I(\alpha)$ aktiv → **S2:** Ableitungs-Änderung $\partial/\partial\alpha$ aktiv, alte Fläche grau → **S3–S4:** Rückintegration aktiv |
| `tech-frullani` | `improper-integral-p` + `algebra-cancel` | **S1–S2:** Verschobene Grenzen $[a\varepsilon, b\varepsilon]$ aktiv, Kern grau → **S3–S4:** Teleskop-Kürzung aktiv |
| `tech-piecewise-floor` | `riemann-sum` | **S1:** Treppenstufen einzeln markiert → **S2–S3:** Summierte Rechteckflächen aktiv |
| `tech-ode-integral` | `gaussian-bell-integral` | **S1–S2:** Änderungsrate $I'(\alpha)$ aktiv → **S3:** Anfangswert $I(0)$ aktiv |
| `tech-series-integrand` | `series-integrand` | **S1–S2:** Einzelne Reihenglieder aktiv, Gesamtkurve grau → **S3–S4:** Summierte Terme $\sum 1/n^2$ aktiv |
| `tech-gamma-beta` | `gaussian-bell-integral` | **S1–S3:** Gewichtete Kurve $t^{s-1}e^{-t}$ aktiv, Basis-Exponentialkurve grau |
| `tech-laplace-integral` | `improper-integral-p` | **S1–S3:** Dämpfungsfaktor $e^{-st}$ aktiv, ungedämpfte Kurve grau |
| `tech-fourier-parseval` | `series-integrand` | **S1–S2:** Frequenz-Komponenten aktiv → **S3:** Gesamtenergie-Fläche aktiv |
| `tech-ramanujan-master` | `improper-integral-p` | **S1–S3:** Koeffizienten-Verlauf aktiv, Restkurve grau |
| `tech-contour-residue` | `contour-semicircle` | **S1:** Alle 4 Polstellen grau, obere 2 Pole $z_1, z_2$ aktiv → **S2:** Halbkreis-Kontur & Residuen-Kreuze aktiv, untere Halbebene grau → **S3:** Reelle Achse $[-R, R]$ & Endwert aktiv |
