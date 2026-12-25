# Integram

**Interaktive Offline-Lernapp (PWA & Android) für Analysis (Calculus 1–3), Geometrie, Lineare Algebra, Stochastik und Mathe\*.**

🚀 **Live-App:** [https://kronberg-a.github.io/Integram/](https://kronberg-a.github.io/Integram/)

---

## Highlights

- **109 interaktive Offline-Lektionen** – von den Grundlagen (Precalculus, Mengen & Logik, Induktion) über Calculus 1–3, Integrationstechniken, Analytische Geometrie, Lineare Algebra bis zur Stochastik\* (inkl. Mathe\*-Stoff `maE` / `MA-1+` bis `MA-4+`).
- **„Wozu braucht man das?“** – jede Lektion startet mit einem konkreten Anwendungsbezug aus Physik, Informatik, Technik oder Datenanalyse.
- **Interaktive 2D-Canvas-Animationen** – direkte Formel-Grafik-Kopplung mit Slidern, Tangenten, Flächen, Vektorfeldern, Matrizen und Verteilungen.
- **Interaktive Labore** – Integral-Labor, Matrix-Labor und Stochastik-Labor komplett offline im Browser.
- **Beweis-Builder & Beweis-Check** – strukturierte Beweis-Aufgaben, interaktiver Beweis-Stammbaum und Nachschlagewerk mit KaTeX-Formeln.
- **100 % Offline-fähig** – installierbar als Progressive Web App (PWA) oder über Capacitor als Android-App.

---

## Lokal starten

```bash
npm install
npm run dev
```

## Produktions-Build

```bash
npm run build
npm run preview
```

Für ein Deployment unter einem Subpath (z. B. GitHub Pages):

```bash
VITE_BASE_PATH=/Integram/ npm run build
```

## Tech-Stack

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- KaTeX für mathematischen Formelsatz
- `vite-plugin-pwa` (Workbox) für vollständige Offline-Nutzung
- Capacitor 7 (optional für Android)
