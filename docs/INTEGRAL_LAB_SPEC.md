# Specification: Integral Lab (`app/`)

**Status:** Approved Concept — Ready for `builder` (Phase 1)  
**Target:** Integram Mobile App (`app/`, Ceramic & Braun Industrial Minimal, 100% Offline, Mobile-First)

---

## 1. Product Vision & Phased Roadmap

**Integral Lab** is a GeoGebra-inspired interactive sandbox inside Integram dedicated specifically to integrals. Users input an integral, explore its geometry directly by touch, and inspect numerical (and later symbolic step-by-step) results — 100% offline.

| Phase | Scope | Key Value |
| :--- | :--- | :--- |
| **Phase 1 (Now)** | **2D Integral Lab + Numerical Engine + AST Core** | Interactive 2D plotter, signed/total area shading, draggable bounds $a, b$, Riemann sum explorer, cumulative antiderivative $F(x)$ overlay, custom mobile Math Keypad. |
| **Phase 2 (Next)** | **3D Double Integrals & Fubini Slicer** | Interactive orbitable 3D surface $z = f(x,y)$ over $[a,b]\times[c,d]$ (and $y_1(x) \le y \le y_2(x)$), extruded signed volume, interactive Fubini slice slider showing $A(x_0) = \int f(x_0, y)\,dy$. |
| **Phase 3 (Later)** | **Offline Rule-Based Didactic Step-by-Step Solver** | Symbolic AST solver covering Calculus 1–3 techniques (linearity, power, trig/exp/log, $u$-sub, IBP/DI, partial fractions, symmetry/King's Property, iterated Fubini) with tap-to-reveal KaTeX steps + honest numerical fallback for non-elementary integrals. |

> **Architectural Rule:** Phase 1 builds a clean **Expression AST (`ExprNode`)** from day 1, so Phase 2 (2-variable evaluation) and Phase 3 (symbolic step-by-step integration) plug directly into the same parser and UI without refactoring.

---

## 2. Core Math & AST Architecture (`app/src/engine/math/`)

Create a dedicated, zero-dependency, 100% offline math engine:

```text
app/src/engine/math/
├── ast.ts          # ExprNode union types (number, constant, var, unary, binary, call)
├── parser.ts       # Tokenizer + recursive-descent parser (handles implicit multiplication: 2x, x sin(x), 3pi)
├── evaluate.ts     # Fast numerical evaluator evaluate(ast, { x, y? }) -> number
├── latex.ts        # astToLatex(ast) -> clean KaTeX string (proper \frac, \sqrt, \cdot)
└── integrate.ts    # Adaptive Gauss-Legendre quadrature, Riemann sums, cumulative F(x), singularity checks
```

### 2.1 Supported Syntax (Phase 1)
* **Variables:** `x` (and `y` accepted by AST for Phase 2 readiness)
* **Constants:** `pi` ($\pi$), `e`
* **Operators:** `+`, `-`, `*`, `/`, `^` (right-associative, e.g. `e^(-x^2)`), implicit multiplication (`2x`, `x sin(x)`, `(x+1)(x-1)`, `2pi`)
* **Functions:** `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sinh`, `cosh`, `tanh`, `ln`, `log` (base 10), `exp`, `sqrt`, `abs`
* **Bounds Expressions:** Bounds $a, b$ use the same parser (so `0`, `-pi/2`, `pi`, `2*pi`, `ln(2)`, `sqrt(2)` all work natively!).

### 2.2 Numerical Integration (`integrate.ts`)
* **Primary Quadrature:** Adaptive **15-point Gauss–Kronrod** (or recursive 8-point Gauss–Legendre with subdivision up to depth 12, tolerance $10^{-8}$).
* **Orientation:** Correctly preserves sign when $a > b$: $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$.
* **Total Geometric Area:** Computes $\int_a^b |f(x)|\,dx$ alongside the signed integral.
* **Singularity / Discontinuity Guard:**
  * Sample the interval $[a,b]$; if $|f(x)| > 10^6$, `NaN`, or `Infinity` is hit (e.g., $\int_{-1}^1 \frac{1}{x}\,dx$ or $\int_0^2 \ln(x)\,dx$), flag `hasDiscontinuity: true` and mark the vertical asymptote / hole in **Signal Carmine (`#E11D48`)** on the canvas with an honest status pill (e.g., *"Polstelle / Definitionslücke im Intervall"*).
* **Riemann Sums:** `computeRiemann(fn, a, b, n, method)` where `method` $\in$ `'left' | 'midpoint' | 'right' | 'trapezoid'`, returning both the sum $S_n$ and rectangle/trapezoid geometry for rendering.
* **Cumulative Antiderivative $F(x)$:** Precompute $F(x_i) = \int_a^{x_i} f(t)\,dt$ incrementally across the visible viewport so the $F(x)$ overlay curve renders smoothly at 60 fps.

---

## 3. UI/UX Design (Ceramic & Braun Industrial Minimal)

Follow `app/docs/DESIGN_SYSTEM.md` strictly:
* **Surface:** Cool Porcelain `#F5F6F8`, ceramic cards `#FFFFFF` (`rounded-[20px]`), subtle inner light border.
* **Color Semantics:**
  * Curve $y = f(x)$: **Cobalt Violet** (`#4338CA`)
  * Positive area ($f(x) \ge 0$, or forward orientation): **Precision Emerald** (`#0D9488`, 22% fill + crisp stroke)
  * Negative area ($f(x) < 0$): **Signal Carmine** (`#E11D48`, 22% fill)
  * Active bound handles $a, b$, Riemann highlight & active sliders: **Braun Tangerine** (`#F97316`)
  * Cumulative antiderivative $F(x)$ overlay: **Matte Charcoal** (`#18191C`, dashed or secondary curve with orange end-marker $F(b) - F(a)$)

### 3.1 Navigation Integration (`app/src/App.tsx`)
* Add `'lab'` to `TabId`: `'learn' | 'reference' | 'lab' | 'practice' | 'stats'`.
* Expand floating `ceramic-pill-nav` from `grid-cols-4 max-w-[300px]` to `grid-cols-5 max-w-[340px]`.
* Tab icon: `Sigma` (from `lucide-react`), label: `Lab`.

### 3.2 Page Layout (`app/src/pages/IntegralLabPage.tsx`)
Single-column mobile layout (`h-full`, comfortable bottom padding above the floating pill nav):

1. **Top Header & Mode Switch (Compact):**
   * Title: **Integral Lab** + segmented pill: `2D` (active) | `3D` (badge `Soon` in Phase 1, unlocked in Phase 2).
   * Horizontal scrollable **1-Tap Preset Chips**:
     * `x · sin(x)` on `[0, π]`
     * `x² - 1` on `[-2, 2]` (shows positive + negative signed area!)
     * `sin(x)` on `[0, 2π]` (signed = 0 vs. total area = 4!)
     * `e^(-x²)` on `[-2, 2]` (Gaussian — non-elementary!)
     * `1 / (1 + x²)` on `[-1, 1]` ($\pi/2$)
     * `1 / x` on `[-1, 2]` (singularity guard demo)

2. **Slot-Based KaTeX Integral Card (Hero Input):**
   * Displays the live formatted integral $\int_{[a]}^{[b]} [f(x)]\,dx$.
   * **3 Tappable Slots:** `lower` ($a$), `upper` ($b$), `integrand` ($f(x)$).
   * Tapping any slot highlights it with a Braun Tangerine ring and slides up the compact **Math Keypad Sheet** (leaving the graph partially visible or cleanly collapsible with a `Fertig / Plot` button).
   * Also supports direct hardware keyboard typing on desktop!

3. **Interactive 2D Canvas Stage (`app/src/components/lab/IntegralCanvas2D.tsx`):**
   * Crisp Retina/DPR-scaled HTML5 Canvas with silver grid (`#ECEFF4`), numbered axes (`#94A3B8`, automatic $\pi$-ticks when bounds involve $\pi$ or trig functions), arrow tips.
   * **Direct Touch Controls:**
     * Drag the **$a$** and **$b$** handles directly along the $x$-axis (with **Magnetic Snap** to integers and multiples of $\pi/2$).
     * Drag canvas background to pan; `+` / `−` / `Auto-Fit` mini hardware buttons in the corner.
   * **Visual Mode Segmented Bar (directly below canvas):**
     * **`Fläche`** (Exact signed shaded area: Emerald positive, Carmine negative)
     * **`Riemann`** (Draws $n$ rectangles/trapezoids + reveals Braun slider $n \in [2, 100]$ and `Links | Mitte | Rechts | Trapez` pills)
     * **`F(x)`** (Overlays the cumulative area function $F(x) = \int_a^x f(t)\,dt$ and highlights the vertical segment $F(b) - F(a)$)

4. **Live Result & Diagnostics Card:**
   * **Signed Integral:** $\int_a^b f(x)\,dx \approx \mathbf{3.14159}$ (with exact-multiple hint when within $10^{-6}$ of a clean multiple of $\pi$, e.g. `≈ π` or `≈ π/2`!).
   * **Geometric Area:** $\int_a^b |f(x)|\,dx \approx \mathbf{3.14159}$ (highlighted whenever different from signed value).
   * **In Riemann Mode:** Shows $S_n$ and error $|S_n - I|$ live as the user drags $n$.
   * **Phase 3 Placeholder Hook:** Subtle disabled/teased row or button *"Schritt-für-Schritt-Lösung (Phase 3)"* — optional, keep clean and uncluttered.

5. **Compact Mobile Math Keypad (`app/src/components/lab/MathKeypad.tsx`):**
   * 4–5 compact rows of tactile ceramic keys:
     * Row 1 (Functions): `sin`, `cos`, `tan`, `ln`, `e^`, `√`
     * Row 2 (Variables & Ops): `x`, `π`, `^`, `(`, `)`, `|` (abs)
     * Row 3–5 (Numpad + Operators): `7 8 9 /`, `4 5 6 *`, `1 2 3 -`, `0 . ⌫ +`
   * Smart insertion: tapping `sin` inserts `sin(`; tapping `e^` inserts `e^(`; cursor-aware insertion & backspace.

---

## 4. Blueprint for Phase 2 & Phase 3 (Future-Proofing)

### Phase 2: 3D Double Integrals ($\iint_R f(x,y)\,dy\,dx$)
* Unlock the `3D` pill in `IntegralLabPage`.
* Slot template extends to $\int_{[a]}^{[b]} \int_{[c]}^{[d]} [f(x,y)]\,dy\,dx$ (supporting both constant box bounds and $y$-bounds depending on $x$).
* Lightweight depth-sorted 3D Canvas / WebGL surface renderer (no heavy Three.js bundle bloat): 1-finger orbit drag, translucent surface + extruded volume walls.
* **Fubini Slicer:** Braun slider for $x_0 \in [a,b]$ draws a glowing Tangerine cross-section slice showing $A(x_0) = \int_c^d f(x_0, y)\,dy$ live.

### Phase 3: Rule-Based Didactic Step-by-Step Solver (`app/src/engine/math/solver.ts`)
* Pure TypeScript symbolic engine operating directly on `ExprNode`:
  * Output type: `SolveResult = { status: 'symbolic' | 'non-elementary' | 'numeric-only'; antiderivative?: ExprNode; steps: SolutionStep[]; techniqueId?: TechniqueId }`.
  * Each `SolutionStep` includes `title`, `explanation`, `latex`, and optional `glossaryId` / `relatedLessonId` linking directly into Integram's existing lessons!
  * Interactive **Tap-to-Reveal** drawer so students can test themselves step-by-step before seeing the final answer.

---

## 5. Acceptance Criteria (Phase 1 — for `builder`)

1. **Navigation & Layout:** 5-tab floating pill nav fits cleanly on **360 px** viewport width without wrapping or clipping.
2. **Parser & Safety:** No `eval()` or `new Function()` on raw user strings — 100% AST-parsed and evaluated. Syntax errors show a gentle inline message without crashing the canvas.
3. **Interactive Canvas:** Smooth 60 fps dragging of $a$ and $b$ handles on touch & mouse, accurate signed area coloring (Emerald/Carmine), Riemann sum slider $n = 2\dots 100$, and $F(x)$ cumulative overlay.
4. **Numerical Accuracy:** Matches known benchmarks to $\le 10^{-6}$ error:
   * $\int_0^\pi x\sin(x)\,dx = \pi$
   * $\int_0^{2\pi} \sin(x)\,dx = 0$ (signed), $4$ (total area)
   * $\int_{-1}^1 \frac{1}{1+x^2}\,dx = \frac{\pi}{2}$
   * $\int_{-1}^1 \frac{1}{x}\,dx$ gracefully flags discontinuity/pole instead of returning garbage or crashing.
5. **100% Offline & Build:** Zero new heavy dependencies; `npm run build` (`tsc -b && vite build`) passes with zero errors.
