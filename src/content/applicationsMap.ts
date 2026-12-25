import type { ApplicationExample } from '@/types/lesson';

/**
 * Konkrete, alltags-, physik-, informatik- und KI-nahe Praxis-Anwendungen („Wozu braucht man das?“)
 * für ALLE 109 Offline-Lektionen in Integram (Single Source of Truth).
 */
export const LESSON_APPLICATIONS: Record<string, ApplicationExample[]> = {
  // =========================================================================
  // maE · ERWEITERUNGSKURS (12 Lektionen)
  // =========================================================================
  'mae-01-induction': [
    { domain: 'Informatik', concreteUse: 'Beweist, dass rekursive Algorithmen (Quicksort, Bäume) für **jede** Eingabegröße $n$ korrekt laufen.' },
    { domain: 'Finanzen', concreteUse: 'Bernoulli schätzt Zinseszins $(1+p)^n$ blitzschnell nach unten ab.' },
  ],
  'mae-02-sequence-limits': [
    { domain: 'Numerik', concreteUse: 'Garantiert, nach wie vielen Rechenschritten $N(\\varepsilon)$ eine Simulation genauer als $10^{-6}$ ist.' },
    { domain: 'Signaltechnik', concreteUse: 'Prüft, ob digitale Filter und Regelkreise stabil einschwingen.' },
  ],
  'mae-03-bolzano-weierstrass': [
    { domain: 'Optimierung', concreteUse: 'Garantiert, dass Trainingsverfahren auf beschränkten Gebieten mindestens einen Häufungspunkt finden.' },
    { domain: 'Analysis I', concreteUse: 'Trägt direkt die Beweise von Extremwertsatz und Cauchy-Kriterium.' },
  ],
  'mae-04-completeness-monotone': [
    { domain: 'Wachstum', concreteUse: 'Definiert die Eulersche Zahl $e$ für stetige Verzinsung, Zerfall und Populationsmodelle.' },
    { domain: 'Computer', concreteUse: 'Beweist Existenz von Wurzeln und Grenzwerten, bevor man sie numerisch berechnet.' },
  ],
  'mae-05-cauchy-banach': [
    { domain: 'Google', concreteUse: 'PageRank berechnet die Wichtigkeit aller Webseiten als eindeutigen Fixpunkt einer Kontraktion.' },
    { domain: 'Taschenrechner', concreteUse: 'Berechnet Wurzeln & Nullstellen per Newton-Kontraktion in 5 Schritten auf 15 Stellen genau.' },
  ],
  'mae-06-epsilon-delta-continuity': [
    { domain: 'Regelungstechnik', concreteUse: 'Sichert, dass winzige Messfehler ($\\delta$) am Sensor nur winzige Abweichungen ($\\varepsilon$) auslösen.' },
    { domain: 'Physik', concreteUse: 'Trennt glatte Zustandsänderungen sauber von echten Sprüngen (Phasenübergänge).' },
  ],
  'mae-07-ivt-evt': [
    { domain: 'Algorithmik', concreteUse: 'Bisektion (Intervallhalbierung) findet garantiert Nullstellen, selbst ohne Lösungsformel.' },
    { domain: 'Wirtschaft', concreteUse: 'Extremwertsatz garantiert optimale Preise und maximale Effizienz auf begrenzten Bereichen.' },
  ],
  'mae-08-abstract-vectorspaces': [
    { domain: 'QR-Codes & 5G', concreteUse: 'Lineare Unterräume (Fehlerkorrektur-Codes) reparieren zerkratzte QR-Codes automatisch.' },
    { domain: 'Quantenphysik', concreteUse: 'Wellenfunktionen bilden abstrakte Funktionen-Vektorräume, keine 3D-Pfeile.' },
  ],
  'mae-09-basis-dimension': [
    { domain: 'JPEG & MP3', concreteUse: 'Datenkompression wechselt in eine clevere Basis (Cosinus/Fourier) und streicht kleine Koordinaten.' },
    { domain: '3D-Grafik', concreteUse: 'Jede Kamera und jedes Objekt im Spiel hat seine eigene lokale 3D-Basis.' },
  ],
  'mae-10-gauss-lgs': [
    { domain: 'Statik & Brücken', concreteUse: 'Berechnet Zug- und Druckkräfte in jedem Stahlträger über ein großes LGS.' },
    { domain: 'Wetter & KI', concreteUse: 'Löst Millionen gekoppelter Gleichungen für Klimamodelle und lineare Regression.' },
  ],
  'mae-11-complex-field': [
    { domain: 'Elektrotechnik', concreteUse: 'Wechselstrom, Spulen und Kondensatoren werden als komplexe Drehzeiger kinderleicht addiert.' },
    { domain: '2D-Spiele', concreteUse: 'Komplexe Multiplikation dreht und skaliert Sprites ohne Sinus/Kosinus-Chaos.' },
  ],
  'mae-12-moivre-fta': [
    { domain: 'Audio & Funk', concreteUse: 'Einheitswurzeln sind das Herzstück der Schnellen Fourier-Transformation (FFT) in jedem Handy.' },
    { domain: 'Regelungstechnik', concreteUse: 'Nullstellen charakteristischer Polynome entscheiden über Stabilität von Flugzeugen & Drohnen.' },
  ],

  // =========================================================================
  // PRECALC & CALCULUS 1 (19 Lektionen)
  // =========================================================================
  'p0-01-euler-number': [
    { domain: 'Finanzen', concreteUse: 'Beschreibt stetigen Zinseszins und exponentielles Wachstum in der Natur.' },
    { domain: 'Physik & Chemie', concreteUse: 'Basis für radioaktiven Zerfall, Kondensator-Entladung und Reaktionskinetik.' },
  ],
  'c1-01-sinx-over-x': [
    { domain: 'Optik & Funk', concreteUse: 'Die Spaltfunktion $\\operatorname{sinc}(x) = \\frac{\\sin x}{x}$ beschreibt Beugungsmuster und ideale Tiefpassfilter.' },
    { domain: 'Mechanik', concreteUse: 'Begründet die Kleinwinkelnäherung $\\sin x \\approx x$ für Pendel und Optik.' },
  ],
  'c1-02-derivative-limit': [
    { domain: 'Physik', concreteUse: 'Macht aus dem Weg-Zeit-Verlauf die exakte Momentangeschwindigkeit (Tacho).' },
    { domain: 'KI-Training', concreteUse: 'Ableitungen zeigen neuronalen Netzen, in welcher Richtung der Fehler am schnellsten sinkt.' },
  ],
  'c1-03-riemann-integral': [
    { domain: 'Physik', concreteUse: 'Berechnet zurückgelegten Weg aus variabler Geschwindigkeit und Arbeit aus variabler Kraft.' },
    { domain: 'Medizin', concreteUse: 'Bestimmt die Gesamtmenge eines Medikaments im Blut (Area Under the Curve).' },
  ],
  'c1-04-product-rule': [
    { domain: 'Physik', concreteUse: 'Leitet gedämpfte Schwingungen $e^{-\\gamma t}\\cos(\\omega t)$ (Stoßdämpfer) exakt ab.' },
    { domain: 'Wirtschaft', concreteUse: 'Zeigt, wie sich Umsatz $= \\text{Preis}(t)\\cdot\\text{Menge}(t)$ bei gleichzeitiger Änderung verhält.' },
  ],
  'c1-05-mean-value-theorem': [
    { domain: 'Verkehr', concreteUse: 'Section-Control-Blitzer: Wer im Schnitt $130\\,\\text{km/h}$ fährt, war mindestens einmal exakt $130\\,\\text{km/h}$ schnell.' },
    { domain: 'Numerik', concreteUse: 'Liefert exakte Fehlerschranken für Näherungen und beweist Monotonie.' },
  ],
  'c1-06-fundamental-theorem': [
    { domain: 'Ingenieurwesen', concreteUse: 'Ersetzt Millionen mühsamer Rechteck-Summen durch eine einzige Stammfunktion $F(b)-F(a)$.' },
    { domain: 'Physik', concreteUse: 'Verknüpft Kraft und potenzielle Energie direkt miteinander.' },
  ],
  'c1-07-power-sum-rule': [
    { domain: 'Bahnplanung', concreteUse: 'Polynom-Splines steuern Roboterarme und Achterbahnen ruckfrei über ihre Ableitungen.' },
    { domain: 'Alltag', concreteUse: 'Schnellste Grundregel für Parabeln, Wurfbewegungen und Kostenfunktionen.' },
  ],
  'c1-08-quotient-rule': [
    { domain: 'Chemie', concreteUse: 'Analysiert Reaktionsraten und Enzymkinetik (Michaelis-Menten-Brüche).' },
    { domain: 'Elektrotechnik', concreteUse: 'Findet die maximale Leistungsübertragung an einem Lastwiderstand (Impedanzanpassung).' },
  ],
  'c1-09-chain-rule': [
    { domain: 'KI & Deep Learning', concreteUse: 'Backpropagation in ChatGPT & Co. ist im Kern nichts anderes als tausendfache Kettenregel!' },
    { domain: 'Physik', concreteUse: 'Verknüpft Temperatur-, Druck- und Höhenänderungen in gekoppelten Systemen.' },
  ],
  'c1-10-elementary-derivatives': [
    { domain: 'Akustik & Strom', concreteUse: 'Ableitungen von $\\sin/\\cos$ beschreiben Wechselspannung, Schallwellen und Federpendel.' },
    { domain: 'Biologie', concreteUse: 'Wachstums- und Abbauraten hängen direkt an $(e^x)\'=e^x$ und $(\\ln x)\'=\\frac{1}{x}$.' },
  ],
  'c1-11-implicit-lhopital': [
    { domain: 'CAD & Design', concreteUse: 'Implizites Ableiten findet Tangenten an Kreise, Ellipsen und geschlossene Kurven ohne Auflösen.' },
    { domain: 'Informatik', concreteUse: 'L’Hôpital vergleicht Laufzeiten ($\\ln n$ vs. $n^k$ vs. $e^n$) bei unbestimmten Formen.' },
  ],
  'c1-12-basic-integrals-c': [
    { domain: 'Raumfahrt', concreteUse: 'Aus Beschleunigung $a(t)$ folgen Geschwindigkeit $v(t)$ und Ort $s(t)$ — Startwerte legen $+C$ fest!' },
    { domain: 'Hydrologie', concreteUse: 'Berechnet den Wasserstand eines Stausees aus der Zuflussrate.' },
  ],
  'c1-13-areas-between-curves': [
    { domain: 'Thermodynamik', concreteUse: 'Die eingeschlossene Fläche im $p$-$V$-Diagramm ist die mechanische Arbeit eines Motors!' },
    { domain: 'Ökonomie', concreteUse: 'Misst Ungleichheit (Gini-Koeffizient) als Fläche zwischen Lorenz-Kurve und Diagonale.' },
  ],
  'c1-14-mean-value-integral': [
    { domain: 'Energietechnik', concreteUse: 'Berechnet die mittlere Solarleistung über einen Tag oder den Effektivwert von Wechselstrom.' },
    { domain: 'Meteorologie', concreteUse: 'Bestimmt die echte Durchschnittstemperatur aus einer kontinuierlichen Messkurve.' },
  ],
  'c1-15-substitution-rule': [
    { domain: 'Physik', concreteUse: 'Wandelt Zeit-Integrale in Orts- oder Energie-Integrale um (z. B. Arbeit im Gravitationsfeld).' },
    { domain: 'Statistik', concreteUse: 'Standardisiert jede Normalverteilung auf $\\mathcal{N}(0,1)$ durch $z = \\frac{x-\\mu}{\\sigma}$.' },
  ],
  'c1-16-inverse-rational-deriv': [
    { domain: 'Sensoren', concreteUse: 'Rechnet die Empfindlichkeit einer Kennlinie $U(T)$ sofort in die Umkehrmessung $T(U)$ um.' },
    { domain: 'Geometrie', concreteUse: 'Liefert die Ableitungen aller Wurzelfunktionen und Arcus-Winkel ohne neue Grenzwerte.' },
  ],
  'c1-17-curve-sketching-families': [
    { domain: 'Ingenieurwesen', concreteUse: 'Zeigt, wie sich maximale Belastung oder Resonanz verschiebt, wenn ein Bauteil-Parameter $a$ variiert.' },
    { domain: 'Optik', concreteUse: 'Ortskurven beschreiben Brennlinien (Kaustiken) und einhüllende Sicherheitsgrenzen.' },
  ],
  'c1-18-riemann-rigor-antideriv': [
    { domain: 'Mathematik*', concreteUse: 'Verhindert falsche $+C$-Schlüsse über Polstellen hinweg (z. B. bei elektrischen Feldern um Punktladungen).' },
    { domain: 'Numerik', concreteUse: 'Zeigt exakt, für welche Funktionen numerische Integration garantiert konvergiert.' },
  ],

  // =========================================================================
  // CALCULUS 2 (11 Lektionen)
  // =========================================================================
  'c2-01-taylor-polynomials': [
    { domain: 'Prozessoren (CPU)', concreteUse: 'Dein Handy berechnet $\\sin(x)$, $\\cos(x)$ und $e^x$ intern über blitzschnelle Taylor-Polynome!' },
    { domain: 'Physik', concreteUse: 'Macht unlösbare nichtlineare Gleichungen (Pendel, Relativität) lokal linear handhabbar.' },
  ],
  'c2-02-geometric-series': [
    { domain: 'Finanzen', concreteUse: 'Berechnet Kreditraten, Barwerte und Renten über endliche und unendliche Summen.' },
    { domain: 'Medizin', concreteUse: 'Bestimmt den stabilen Wirkstoffspiegel bei täglicher Tabletteneinnahme.' },
  ],
  'c2-03-integration-by-parts': [
    { domain: 'Signalverarbeitung', concreteUse: 'Berechnet Fourier- und Laplace-Koeffizienten von Musik- und Funksignalen.' },
    { domain: 'Quantenmechanik', concreteUse: 'Liefert Erwartungswerte von Energie und Impuls aus Wellenfunktionen.' },
  ],
  'c2-04-partial-fractions': [
    { domain: 'Regelungstechnik', concreteUse: 'Zerlegt komplexe Übertragungsfunktionen in einfache Resonanz- und Dämpfungsglieder.' },
    { domain: 'Biologie', concreteUse: 'Löst die logistische Wachstums-DGL (Begrenztes Wachstum / Pandemie-Kurven).' },
  ],
  'c2-05-trig-substitution': [
    { domain: 'Elektromagnetismus', concreteUse: 'Berechnet das Magnetfeld eines stromdurchflossenen Drahtes (Biot-Savart-Gesetz).' },
    { domain: 'Geometrie', concreteUse: 'Liefert exakte Flächen und Bogenlängen von Kreisen, Ellipsen und Hyperbeln.' },
  ],
  'c2-06-improper-integrals': [
    { domain: 'Raumfahrt', concreteUse: 'Berechnet die Fluchtgeschwindigkeit einer Rakete als Integral der Gravitation bis $\\infty$!' },
    { domain: 'Statistik', concreteUse: 'Normiert Wahrscheinlichkeitsdichten (wie die Gauß-Glocke) auf Gesamtfläche $1$.' },
  ],
  'c2-07-solids-arclength': [
    { domain: 'Architektur & CAD', concreteUse: 'Berechnet Volumen von Tanks, Raketendüsen und die exakte Seillänge von Hängebrücken.' },
    { domain: 'Fertigung', concreteUse: 'Bestimmt Materialbedarf und Oberfläche von gedrehten Bauteilen.' },
  ],
  'c2-08-numerical-integration': [
    { domain: 'Wissenschaft', concreteUse: 'Fast alle realen Messdaten und Integrale wie $\\int e^{-x^2}\\,dx$ haben keine Formel — hier rettet Simpson!' },
    { domain: 'Spiele-Physik', concreteUse: 'Integriert Kräfte und Flugbahnen in Echtzeit bei 60–120 FPS.' },
  ],
  'c2-09-ln-integral-exp': [
    { domain: 'Akustik & Erdbeben', concreteUse: 'Dezibel und Richter-Skala nutzen $\\ln(ab)=\\ln a + \\ln b$, um riesige Faktoren addierbar zu machen.' },
    { domain: 'Chemie', concreteUse: 'pH-Wert und Nernst-Gleichung basieren direkt auf dem Logarithmus.' },
  ],
  'c2-10-taylor-remainder-arcus': [
    { domain: 'Luftfahrt', concreteUse: 'Restgliedabschätzung garantiert, dass Navigations-Approximationen eine maximale Fehlergrenze nie überschreiten.' },
    { domain: 'Schwingungen', concreteUse: 'Lineare DGL modellieren Radioaktivität, Abkühlung (Newton) und RC-Schaltkreise.' },
  ],
  'ex-01-visual-quarter-series': [
    { domain: 'Computergrafik', concreteUse: 'Quadtree-Unterteilungen (Karten, Texturen, Mipmaps) verbrauchen genau $\\frac{1}{3}$ Zusatzspeicher!' },
    { domain: 'Fraktale', concreteUse: 'Erklärt, wie unendlich viele Stufen eine endliche Fläche ergeben.' },
  ],

  // =========================================================================
  // CALCULUS 3 (7 Lektionen)
  // =========================================================================
  'c3-01-partial-derivatives': [
    { domain: 'KI & Machine Learning', concreteUse: 'Gradient Descent optimiert Milliarden Gewichte gleichzeitig über partielle Ableitungen.' },
    { domain: 'Wetter', concreteUse: 'Beschreibt, wie sich Luftdruck gleichzeitig in Nord-Süd- und Ost-West-Richtung ändert.' },
  ],
  'c3-02-tangent-plane': [
    { domain: '3D-Rendering', concreteUse: 'Normalenvektoren der Tangentialebene berechnen Lichtreflexion und Schatten auf 3D-Objekten.' },
    { domain: 'Messtechnik', concreteUse: 'Lineare Fehlerfortpflanzung schätzt Gesamtfehler bei mehreren Messgrößen ab.' },
  ],
  'c3-03-double-integrals-fubini': [
    { domain: 'Geographie & CAD', concreteUse: 'Berechnet das exakte Volumen unter Geländeprofilen oder gewölbten Dächern.' },
    { domain: 'Statistik', concreteUse: 'Bestimmt gemeinsame Wahrscheinlichkeiten zweier Zufallsgrößen $X, Y$.' },
  ],
  'c3-04-general-regions-swap': [
    { domain: 'Physik & Technik', concreteUse: 'Macht unlösbare 2D-Integrale (z. B. Wärmeleitung) durch Tauschen der Reihenfolge sofort lösbar.' },
    { domain: 'Statistik', concreteUse: 'Berechnet Randverteilungen über dreieckige oder gekrümmte Bereiche.' },
  ],
  'c3-05-polar-jacobian': [
    { domain: 'Radar & Optik', concreteUse: 'Kreissymmetrische Linsen, Antennen und Wellen werden in Polarkoordinaten dramatisch einfacher.' },
    { domain: 'Statistik', concreteUse: 'Ermöglicht die exakte Berechnung des Gauß-Integrals $\\int e^{-x^2}\\,dx = \\sqrt{\\pi}$.' },
  ],
  'c3-06-triple-integrals': [
    { domain: 'Astrophysik', concreteUse: 'Berechnet Masse, Schwerpunkt und Trägheitsmoment von Planeten und Sternen in Kugelkoordinaten.' },
    { domain: 'Medizintechnik', concreteUse: 'Rekonstruiert 3D-Organvolumen aus CT- und MRT-Schichtbildern.' },
  ],
  'c3-07-line-integrals': [
    { domain: 'Physik', concreteUse: 'Berechnet die Arbeit entlang gekrümmter Bahnen im Kraft- oder Magnetfeld (Energieerhaltung!).' },
    { domain: 'Strömungslehre', concreteUse: 'Misst Zirkulation und Auftrieb rund um eine Flugzeugtragfläche.' },
  ],

  // =========================================================================
  // INTEGRATIONSTECHNIKEN 1–3 (25 unique Lektionen)
  // =========================================================================
  'tech-di-method': [
    { domain: 'Klausur & Studium', concreteUse: 'Reduziert 4-fache partielle Integration von 2 Seiten Rechnung auf eine fehlerfreie 4-Zeilen-Tabelle.' },
    { domain: 'Signaltechnik', concreteUse: 'Schnellmethode für Fourier-Koeffizienten von Polynom-Signalen.' },
  ],
  'tech-complexify': [
    { domain: 'Elektrotechnik', concreteUse: 'Verwandelt lästige $e^{ax}\\cos(bx)$-Integrale in eine einzige Exponentialfunktion $e^{(a+ib)x}$.' },
    { domain: 'Physik', concreteUse: 'Standardtrick bei gedämpften Oszillatoren und Wellenüberlagerungen.' },
  ],
  'tech-heaviside-coverup': [
    { domain: 'Regelungstechnik', concreteUse: 'Löst Laplace-Rücktransformationen im Kopf — ohne riesige Gleichungssysteme.' },
    { domain: 'Klausur-Speed', concreteUse: 'Findet Partialbruch-Koeffizienten durch bloßes Zuhalten in 5 Sekunden.' },
  ],
  'tech-laisant-inverse': [
    { domain: 'Geometrie', concreteUse: 'Integriert Umkehrfunktionen ($\\ln, \\arcsin, \\arctan$) allein über die Rechteckfläche $x\\cdot f(x)$.' },
    { domain: 'Thermodynamik', concreteUse: 'Verknüpft komplementäre Energie-Integrale (Legendre-Transformation).' },
  ],
  'tech-weierstrass': [
    { domain: 'Mechanik', concreteUse: 'Löst exakte Pendel- und Bahnintegrale mit $\\sin x$ und $\\cos x$ im Nenner.' },
    { domain: 'Computer-Algebra', concreteUse: 'Universelles Rezept, das jedes rationale $\\sin/\\cos$-Integral systematisch knackt.' },
  ],
  'tech-reciprocal-sub': [
    { domain: 'Filter-Design', concreteUse: 'Löst Integrale symmetrischer Bandpass-Filter (Typ $\\frac{x^2\\pm 1}{x^4+1}$).' },
    { domain: 'Wettbewerbe', concreteUse: 'Klassischer Trick für symmetrische rationale Funktionen hohen Grades.' },
  ],
  'tech-hyperbolic-euler-sub': [
    { domain: 'Relativitätstheorie', concreteUse: 'Hyperbelfunktionen ($\\sinh, \\cosh$) sind die natürliche Geometrie von Raumzeit & Kettenlinien.' },
    { domain: 'Statik', concreteUse: 'Berechnet die exakte Form freihängender Stromleitungen und Brückenbögen.' },
  ],
  'tech-chebyshev-binomial': [
    { domain: 'Computer-Algebra', concreteUse: 'Entscheidet sofort, ob ein Wurzel-Integral überhaupt elementar lösbar ist (kein Zeitverlust!).' },
    { domain: 'Astrophysik', concreteUse: 'Taucht bei relativistischen und orbitalen Energie-Integralen auf.' },
  ],
  'tech-kings-property': [
    { domain: 'Symmetrie-Physik', concreteUse: 'Knackt scheinbar unlösbare Integrale in 2 Zeilen allein durch Intervall-Spiegelung.' },
    { domain: 'Wettbewerbe', concreteUse: 'Das berühmteste Werkzeug bei Integration Bees (MIT) und Mathe-Olympiaden.' },
  ],
  'tech-even-odd-exp': [
    { domain: 'Quantenstatistik', concreteUse: 'Fermi-Dirac-Verteilungen $\\frac{1}{1+e^x}$ beschreiben Elektronen in Halbleitern und Chips!' },
    { domain: 'KI', concreteUse: 'Die Sigmoid-Aktivierungsfunktion $\\sigma(x) = \\frac{1}{1+e^{-x}}$ nutzt exakt diese Punktsymmetrie.' },
  ],
  'tech-queens-lobachevsky': [
    { domain: 'Akustik & Wellen', concreteUse: 'Reduziert periodische Integrale über unendlich viele Schwingungen auf eine einzige Periode.' },
    { domain: 'Fourier-Analyse', concreteUse: 'Vereinfacht periodische Faltungsintegrale drastisch.' },
  ],
  'tech-glasser-master': [
    { domain: 'Signaltheorie', concreteUse: 'Zeigt, wann komplizierte Frequenz-Verzerrungen $x \\mapsto x - \\frac{a}{x}$ die Gesamtenergie unverändert lassen.' },
    { domain: 'Analysis', concreteUse: 'Löst ganze Familien uneigentlicher Integrale auf $(-\\infty, \\infty)$ in einem Schritt.' },
  ],
  'tech-nested-fubini': [
    { domain: 'Wahrscheinlichkeit', concreteUse: 'Verwandelt unlösbare 1D-Erwartungswerte durch 2D-Einbettung in elementare Integrale.' },
    { domain: 'Theoretische Physik', concreteUse: 'Standardmethode für logarithmische Integrale in der statistischen Mechanik.' },
  ],
  'ex-03-gaussian-integral': [
    { domain: 'Statistik & KI', concreteUse: 'Ohne $\\int e^{-x^2}\\,dx = \\sqrt{\\pi}$ gäbe es keine normierte Gaußsche Normalverteilung!' },
    { domain: 'Quantenmechanik', concreteUse: 'Normiert den Grundzustand des harmonischen Oszillators und Wärmeleitungs-Kerne.' },
  ],
  'tech-schwinger-param': [
    { domain: 'Teilchenphysik', concreteUse: 'Von Nobelpreisträger Julian Schwinger entwickelt, um Feynman-Diagramme am CERN zu berechnen!' },
    { domain: 'Analysis', concreteUse: 'Verwandelt lästige Nennerpotenzen $\\frac{1}{A^n}$ in einfache Exponential-Integrale.' },
  ],
  'ex-02-feynman-trick': [
    { domain: 'Nachrichtentechnik', concreteUse: 'Berechnet das Dirichlet-Integral $\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$ (Bandbreite idealer Signale).' },
    { domain: 'Physik', concreteUse: 'Richard Feynmans Lieblingswerkzeug für Integrale mit freien Parametern.' },
  ],
  'tech-frullani': [
    { domain: 'Skalierung', concreteUse: 'Berechnet Differenzen skalierter Prozesse $\\frac{f(ax)-f(bx)}{x}$ allein aus den Randwerten $f(0)$ und $f(\\infty)$.' },
    { domain: 'Analysis', concreteUse: 'Erspart seitenlange Grenzwerte bei uneigentlichen Differenzen-Integralen.' },
  ],
  'tech-piecewise-floor': [
    { domain: 'Digitaltechnik', concreteUse: 'Analog-Digital-Wandler runden Signale per Treppenfunktion $\\lfloor x \\rfloor$ — das Integral misst die Energie.' },
    { domain: 'Zahlentheorie', concreteUse: 'Verbindet stetige Integrale direkt mit diskreten Summen und der Zeta-Funktion.' },
  ],
  'tech-ode-integral': [
    { domain: 'Quanten- & Wärmelehre', concreteUse: 'Löst Parameter-Integrale wie $\\int e^{-x^2}\\cos(tx)\\,dx$ elegant über eine lineare Differentialgleichung.' },
    { domain: 'Fourier-Theorie', concreteUse: 'Beweist, dass die Fourier-Transformierte einer Gauß-Glocke wieder eine Gauß-Glocke ist!' },
  ],
  'tech-series-integrand': [
    { domain: 'Zahlentheorie', concreteUse: 'Verbindet Integrale mit berühmten Konstanten wie $\\zeta(2) = \\frac{\\pi^2}{6}$ (Basel-Problem).' },
    { domain: 'Physik', concreteUse: 'Berechnet das Stefan-Boltzmann-Gesetz der Wärmestrahlung ($\\int \\frac{x^3}{e^x-1}\\,dx = \\frac{\\pi^4}{15}$)!' },
  ],
  'tech-gamma-beta': [
    { domain: 'Statistik & Data Science', concreteUse: 'Die Beta-Funktion ist das Fundament der Bayes’schen Statistik und der $t$-/$\\chi^2$-Verteilung.' },
    { domain: 'Geometrie', concreteUse: 'Berechnet das Volumen $n$-dimensionaler Kugeln im $\\mathbb{R}^n$!' },
  ],
  'tech-laplace-integral': [
    { domain: 'Regelungstechnik', concreteUse: 'Verwandelt schwierige Differentialgleichungen von Motoren & Drohnen in einfache Algebra.' },
    { domain: 'Elektrotechnik', concreteUse: 'Standardwerkzeug zur Analyse von Einschaltvorgängen in Schaltungen.' },
  ],
  'tech-fourier-parseval': [
    { domain: 'Audio & Funk', concreteUse: 'Parsevals Satz garantiert Energieerhaltung zwischen Zeit-Signal (Mikrofon) und Frequenz-Spektrum (Equalizer).' },
    { domain: 'Bildverarbeitung', concreteUse: 'Basis für Rauschunterdrückung und Schärfefilter.' },
  ],
  'tech-ramanujan-master': [
    { domain: 'Analytische Physik', concreteUse: 'Extrahiert Mellin-Integrale in einer Zeile direkt aus den Taylor-Koeffizienten.' },
    { domain: 'Forschung', concreteUse: 'Wird bis heute bei Hochpräzisions-Integralen in der Quantenfeldtheorie eingesetzt.' },
  ],
  'tech-contour-residue': [
    { domain: 'Elektrotechnik & Physik', concreteUse: 'Knackt reelle Integrale mit Polstellen, an denen alle reellen Methoden scheitern.' },
    { domain: 'Signalverarbeitung', concreteUse: 'Berechnet inverse Fourier- und Laplace-Transformationen über Pol-Residuen.' },
  ],

  // =========================================================================
  // GEOMETRIE (11 Lektionen)
  // =========================================================================
  'geo-01-viviani': [
    { domain: 'Chemie & Material', concreteUse: 'Ternäre Phasendiagramme (3-Stoff-Legierungen) funktionieren exakt wegen Vivianis konstanter Abstandssumme!' },
    { domain: 'Logistik', concreteUse: 'Zeigt, warum jeder Punkt im gleichseitigen Dreieck dieselbe Gesamt-Zufahrtslänge zu 3 Straßen hat.' },
  ],
  'geo-02-ceva': [
    { domain: 'Statik & CAD', concreteUse: 'Beweist, dass sich Schwerlinien, Höhen und Winkelhalbierende in Dreiecks-Netzen exakt in einem Punkt treffen.' },
    { domain: 'Computer-Grafik', concreteUse: 'Liefert baryzentrische Koordinaten zum Interpolieren von Farben & Texturen auf 3D-Dreiecken.' },
  ],
  'geo-03-ptolemy': [
    { domain: 'Astronomie & GPS', concreteUse: 'Historische Grundlage aller Sinustafeln — beweist die Additionstheoreme rein geometrisch!' },
    { domain: 'Kryptographie', concreteUse: 'Liefert exakte Distanz-Invarianten in Kreis- und Gittergeometrien.' },
  ],
  'geo-04-menelaus': [
    { domain: 'Computer Vision', concreteUse: 'Prüft Kollinearität von Bildpunkten bei 3D-Rekonstruktion und projektiver Geometrie.' },
    { domain: 'Wettbewerbe', concreteUse: 'Duales Gegenstück zu Ceva für Geradenschnitte an Dreiecken.' },
  ],
  'geo-05-napoleon': [
    { domain: 'Robotik & Netze', concreteUse: 'Zeigt, wie lokale 60°-Symmetrie-Konstruktionen globale Regelmäßigkeit erzeugen.' },
    { domain: 'Komplexe Zahlen', concreteUse: 'Paradebeispiel für Drehungen um $e^{i\\pi/3}$ in der Gauß-Ebene.' },
  ],
  'geo-06-power-of-point': [
    { domain: 'Optik & Vermessung', concreteUse: 'Bestimmt Sichtweiten zum Horizont ($t^2 = h(2R+h)$) über den Sekanten-Tangenten-Satz!' },
    { domain: 'CAD', concreteUse: 'Berechnet exakte Schnittpunkte und Tangentenlängen an Kreisen.' },
  ],
  'geo-07-euler-line': [
    { domain: 'Geometrie & CAD', concreteUse: 'Verbindet Schwerpunkt, Umkreis- und Höhenschnittpunkt über eine feste $2:1$-Streckung.' },
    { domain: 'Beweistechnik', concreteUse: 'Zeigt die Macht zentrischer Streckungen statt mühsamer Koordinatenrechnung.' },
  ],
  'geo-08-stewart': [
    { domain: 'Vermessung & Statik', concreteUse: 'Berechnet die Länge jeder beliebigen Strebe (Ceviane) im Dreiecksfachwerk direkt aus den Seitenlängen.' },
    { domain: 'Geometrie', concreteUse: 'Liefert sofort die Formeln für Seitenhalbierende und Winkelhalbierende.' },
  ],
  'geo-09-simson': [
    { domain: 'Geometrie', concreteUse: 'Charakterisiert exakt alle Punkte auf dem Umkreis über ihre 3 Lotfußpunkte.' },
    { domain: 'Spurkurven', concreteUse: 'Einhüllende aller Simson-Geraden ist die berühmte Steiner-Deltoide.' },
  ],
  'geo-10-pick': [
    { domain: 'GIS & Kartografie', concreteUse: 'Berechnet Flächen beliebiger Grundstücks-Polygone auf einem Gitter allein durch Punkte-Zählen!' },
    { domain: 'Informatik', concreteUse: 'Schneller diskreter Flächen-Algorithmus in der Computational Geometry.' },
  ],
  'geo-11-morley': [
    { domain: 'Geometrie-Forschung', concreteUse: 'Zeigt, wie selbst in völlig asymmetrischen Dreiecken perfekte 60°-Symmetrie verborgen liegt.' },
    { domain: 'Beweis-Kunst', concreteUse: 'Conways Rückwärts-Beweis demonstriert kreatives Problemlösen auf höchstem Niveau.' },
  ],

  // =========================================================================
  // VEKTOREN & MATRIZEN / LINEARE ALGEBRA (16 Lektionen)
  // =========================================================================
  'la-01-dot-product': [
    { domain: '3D-Spiele & Physik', concreteUse: 'Berechnet Licht-Helligkeit (Lambert-Shading) und mechanische Arbeit $W = \\vec{F}\\cdot\\vec{s}$.' },
    { domain: 'KI & Suche', concreteUse: 'Misst Ähnlichkeit zweier Dokumente oder Nutzerprofile per Skalarprodukt.' },
  ],
  'la-02-matrix-transform': [
    { domain: '3D-Grafik (GPU)', concreteUse: 'Jede Drehung, Skalierung und Perspektive in Videospielen ist eine Matrix-Vektor-Multiplikation!' },
    { domain: 'Robotik', concreteUse: 'Rechnet Gelenkwinkel eines Roboterarms in die 3D-Position der Greifhand um.' },
  ],
  'la-03-determinant': [
    { domain: '3D-Engines', concreteUse: 'Entscheidet über das Vorzeichen (Backface-Culling), ob ein Dreieck zur Kamera zeigt.' },
    { domain: 'Mehrdim. Integrale', concreteUse: 'Liefert die Jacobi-Determinante als Flächen-/Volumen-Verzerrungsfaktor.' },
  ],
  'la-04-cross-product': [
    { domain: 'Physik', concreteUse: 'Berechnet Drehmoment $\\vec{M} = \\vec{r}\\times\\vec{F}$ und Lorentzkraft im Magnetfeld!' },
    { domain: '3D-Modellierung', concreteUse: 'Erzeugt senkrechte Normalenvektoren auf jeder Dreiecksfläche.' },
  ],
  'la-05-lines-planes': [
    { domain: 'Raytracing & Kollision', concreteUse: 'Prüft Millionen Lichtstrahlen pro Sekunde auf Schnittpunkte mit 3D-Ebenen.' },
    { domain: 'Luftfahrt', concreteUse: 'Berechnet Mindestabstände von Flugbahnen im 3D-Luftraum über die HNF.' },
  ],
  'la-06-matrix-mult': [
    { domain: 'Animation & Film', concreteUse: 'Verkettet Rotation, Skalierung und Bewegung zu einer einzigen Gesamtmatrix $M = T\\cdot R\\cdot S$.' },
    { domain: 'KI', concreteUse: 'Jede Schicht eines neuronalen Netzes ist eine große Matrixmultiplikation.' },
  ],
  'la-07-inverse-kernel': [
    { domain: 'Kryptographie', concreteUse: 'Verschlüsseln = Matrix $A$ anwenden; Entschlüsseln geht nur, wenn $A^{-1}$ existiert ($\\ker A = \\{0\\}$)!' },
    { domain: 'Bildrekonstruktion', concreteUse: 'Macht Verwacklungen und lineare Filter rückgängig.' },
  ],
  'la-08-eigenvalues': [
    { domain: 'Brücken & Akustik', concreteUse: 'Eigenwerte liefern die gefährlichen Eigenfrequenzen (Resonanz!) von Bauwerken und Instrumenten.' },
    { domain: 'Data Science', concreteUse: 'Hauptkomponentenanalyse (PCA) findet die wichtigsten Muster in riesigen Datensätzen.' },
  ],
  'la-09-gram-schmidt': [
    { domain: 'Numerik & GPS', concreteUse: 'Die QR-Zerlegung löst überbestimmte Messdaten (Methode der kleinsten Quadrate) stabil ohne Rundungsfehler.' },
    { domain: 'Funktechnik', concreteUse: 'Baut zueinander orthogonale Sendesignale, die sich nicht stören.' },
  ],
  'la-10-orthogonal-spectral': [
    { domain: 'Mechanik', concreteUse: 'Findet die Hauptträgheitsachsen rotierender Körper und Satelliten.' },
    { domain: 'Quantenphysik', concreteUse: 'Messbare Größen sind symmetrische Operatoren — der Spektralsatz garantiert reelle Messwerte!' },
  ],
  'la-11-svd': [
    { domain: 'Bildkompression', concreteUse: 'Reduziert Fotos und Empfehlungsmatrizen (Netflix) auf die stärksten Singulärwerte.' },
    { domain: 'KI & NLP', concreteUse: 'Extrahiert verborgene Themen-Strukturen aus Millionen Texten.' },
  ],
  'la-12-cayley-hamilton': [
    { domain: 'Regelungstechnik', concreteUse: 'Berechnet hohe Matrixpotenzen $A^{100}$ und Matrixexponentiale $e^{At}$ über kleine Polynome.' },
    { domain: 'Systemtheorie', concreteUse: 'Prüft, ob ein dynamisches System (z. B. Rakete) vollständig steuerbar ist.' },
  ],
  'la-13-affine-geometry': [
    { domain: 'CAD & Physik', concreteUse: 'Trennt sauber zwischen festen Orten (Punkten) und relativen Verschiebungen (Vektoren).' },
    { domain: '3D-Grafik', concreteUse: 'Homogene Koordinaten $(x,y,z,1)$ vs. $(x,y,z,0)$ setzen genau diese Trennung auf jeder GPU um!' },
  ],
  'la-14-cauchy-schwarz-spheres': [
    { domain: 'KI & Embeddings', concreteUse: 'Cosine Similarity vergleicht Texte & Bilder — erst Cauchy-Schwarz garantiert Werte in $[-1, 1]$.' },
    { domain: 'Quantenphysik', concreteUse: 'Heisenbergs Unschärferelation $\\Delta x\\cdot\\Delta p \\ge \\frac{\\hbar}{2}$ ist direkt eine Cauchy-Schwarz-Ungleichung!' },
  ],
  'la-15-linear-maps-rank-nullity': [
    { domain: 'Datenkompression', concreteUse: 'Zeigt exakt, wie viele Dimensionen an Information bei einer Projektion unwiederbringlich im Kern landen.' },
    { domain: 'Mathe*', concreteUse: 'Beweist sofort, dass $4$ Vektoren im $\\mathbb{R}^3$ niemals linear unabhängig sein können.' },
  ],
  'la-16-markov-processes': [
    { domain: 'Suchmaschinen & KI', concreteUse: 'Modelliert Nutzer-Klickpfade, Wetterübergänge und Sprach-Vorhersagen.' },
    { domain: 'Industrie', concreteUse: 'Plant mehrstufige Produktionsketten von Rohstoffen über Bauteile bis zum Endprodukt.' },
  ],

  // =========================================================================
  // STOCHASTIK* (8 Lektionen)
  // =========================================================================
  'st-01-probability-axioms': [
    { domain: 'IT-Sicherheit', concreteUse: 'Das Geburtstagsparadoxon bestimmt, wie lang Hash-Werte (SHA-256) gegen Kollisionen sein müssen!' },
    { domain: 'Versicherungen', concreteUse: 'Kolmogorows Axiome sind das logische Fundament jeder Risikokalkulation.' },
  ],
  'st-02-bayes-independence': [
    { domain: 'Medizin', concreteUse: 'Verhindert Fehlalarme bei seltenen Krankheiten (Basisraten-Trugschluss).' },
    { domain: 'Spamfilter & Robotik', concreteUse: 'Aktualisiert Wahrscheinlichkeiten live aus neuen Sensor- oder Wort-Indizien.' },
  ],
  'st-03-random-variables-chebyshev': [
    { domain: 'Qualitätskontrolle', concreteUse: 'Garantiert maximale Ausschussquoten, selbst wenn man die exakte Verteilung gar nicht kennt!' },
    { domain: 'Finanzrisiko', concreteUse: 'Misst Volatilität (Varianz) und begrenzt extreme Verlust-Ausreißer.' },
  ],
  'st-04-binomial-bernoulli': [
    { domain: 'Fluglinien & Medizin', concreteUse: 'Berechnet Überbuchungs-Risiken und Heilungsquoten in klinischen Studien.' },
    { domain: 'Fertigung', concreteUse: 'Prüft, wie viele defekte Chips in einer Stichprobe noch normal sind.' },
  ],
  'st-05-normal-approximation': [
    { domain: 'Biometrie & Physik', concreteUse: 'Beschreibt Messfehler, Körpergrößen und Toleranzen über die $68$/$95$/$99{,}7\\%$-Regeln.' },
    { domain: 'Wahlforschung', concreteUse: 'Ersetzt riesige Binomialsummen blitzschnell durch die Gauß-Glocke.' },
  ],
  'st-06-lln-clt': [
    { domain: 'Empirie & Casinos', concreteUse: 'Erklärt, warum relative Häufigkeiten langfristig stabil sind — und warum Casinos immer gewinnen.' },
    { domain: 'Naturwissenschaft', concreteUse: 'Der Zentrale Grenzwertsatz erklärt, warum Summen vieler kleiner Einflüsse glockenförmig werden!' },
  ],
  'st-07-hypothesis-testing': [
    { domain: 'Medikamenten-Zulassung', concreteUse: 'Entscheidet objektiv, ob ein neues Medikament signifikant besser wirkt als ein Placebo.' },
    { domain: 'Tech & A/B-Tests', concreteUse: 'Prüft bei Apps und Websites, ob ein neues Design wirklich besser konvertiert.' },
  ],
  'st-08-confidence-intervals': [
    { domain: 'Wahlumfragen', concreteUse: 'Erklärt, warum Institute fast immer $n \\approx 1000$ Menschen befragen ($\\pm 3\\%$ Genauigkeit).' },
    { domain: 'Forschung', concreteUse: 'Gibt zu jeder Schätzung ehrlich die Unsicherheitsspanne an.' },
  ],
};
