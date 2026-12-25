# Design-System – Integram Mobile (`app/`) — Final: Option 7 (Ceramic & Braun Industrial Minimal)

Verbindliche UI/UX-Spezifikation für **Integram** – inspiriert von Dieter Rams (Braun-Hardware), präzisem Industriedesign und ruhiger Keramik-Ästhetik.

---

## 1. Farbpalette (Reiner Light Mode · Porzellan & Braun-Präzision)

* **App-Hintergrund (Cool Porcelain):** `#F5F6F8`
* **Skulpturale Keramik-Karten:** `#FFFFFF` → `#FAFBFC` (`rounded-[20px]`), keine harten schwarzen Rahmen, sondern feiner innerer Lichtrand + weicher Keramik-Schatten
* **Primär-Tinte:** `#18191C` (Matte Charcoal)
* **Sekundär-Text:** `#64748B` (Ruhiges Schiefergrau)
* **Achsen & Raster:** Ultra-feines Silber-Raster (`#ECEFF4`) & präzise Achsen (`#94A3B8`) mit Pfeilspitzen & nummerierten Skalen

### Signature-Akzente
* **Kobalt-Violett (`#4338CA`):** Primäre Funktionskurve $f(x)$, abgeschlossene Braun-Statuspunkte, Kurs-Mastery
* **Braun-Tangerine (`#F97316`):** Aktive Tangente/Sekante, aktiver Statuspunkt, runder Präzisions-Reglerknopf
* **Präzisions-Smaragd (`#0D9488`):** Integralflächen, Magnetic-Snap-Treffer, richtig gelöste Aufgaben
* **Signal-Karmin (`#E11D48`):** Definitionslücken-Hinweise, Knickstellen, Fehler-Feedback

---

## 2. Präzisions-Visualisierungen & Dual Control (Hand + Regler)

* **Maximale mathematische Präzision:**
  * Nummerierte Achsen-Ticks (inkl. $\pi$-Skala für Trigonometrie), echte Pfeilspitzen & Achsen-Labels.
  * 1:1-Seitenverhältnis für geometrische Treue (Kreise bleiben kreisrund, $45^\circ$-Steigungen sind exakt $45^\circ$).
  * Gestrichelte Projektionslinien zu beiden Achsen, rechtwinkliges Steigungsdreieck, offene Kreise für echte Definitionslücken, tiefensortierte 3D-Flächen + halbtransparente Schnittebene in Calculus 3.
* **Direkte Hand-Steuerung + synchronisierte Braun-Regler:**
  * Punkte, Kurven, 2D-Vektoren und 3D-Flächen (Orbit-Drag!) lassen sich **direkt per Finger/Maus im Graphen verstellen**.
  * Die **Braun-Präzisions-Regler mit Skalenstrichen** bleiben immer sichtbar darunter und laufen 100 % synchron mit.
* **Live-Zahlen-Einsetzung:** Direkt unter dem Graphen zeigt eine Live-Rechenzeile die aktuell eingesetzten Zahlenwerte in Echtzeit.
* **Mini-Hardware-Controls (`▶`/`⏸` & `↺`) + Magnetic Snap:** Einhand-Animation und sanftes Einrasten an mathematischen Schlüsselpunkten ($h \to 0$, $x \to 0$).
