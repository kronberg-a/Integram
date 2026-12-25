# Integram – Tabellarische Übersicht aller Integrationstechniken

Kompakte Nachschlage-Matrix aller **30 Integrationstechniken** in **Integram** (`Techniken 1`, `Techniken 2`, `Techniken 3`) – jeweils mit Erkennungs-Signatur, erstem Reflex-Ansatz und einem vollständigen Paradebeispiel.

---

## Techniken 1: Fundament, DI-Methode & Clevere Substitutionen (12 Techniken)

| Nr. | Technik | Woran erkenne ich sie? (Signatur) | Kern-Formel / 1. Schritt | Konkretes Beispiel |
| :-: | :--- | :--- | :--- | :--- |
| 01 | **$u$-Substitution** | Verkettung $f(g(x)) \cdot g'(x)$ („versteckte Ableitung“) | $u = g(x),\; du = g'(x)\,dx$ | $\int \dfrac{\ln x}{x}\,dx = \dfrac{(\ln x)^2}{2} + C$ |
| 02 | **Partielle Integration (LIATE)** | Produkt zweier verschiedener Funktionstypen ($x \cdot e^x$, $\ln x$, $\arctan x$) | $\int u\,v'\,dx = u\,v - \int u'\,v\,dx$ | $\int x\,e^x\,dx = e^x(x - 1) + C$ |
| 03 | **DI-Methode (Tabellenmethode)** | Polynom $x^n$ ($n \ge 2$) mal leicht integrierbarem Faktor ($e^{kx}, \sin, \cos$) | Spalte $D$ bis $0$ ableiten, Spalte $I$ integrieren, Vorzeichen $+,-,+, -$ | $\int x^3 e^{2x}\,dx = e^{2x}\!\left(\dfrac{x^3}{2} - \dfrac{3x^2}{4} + \dfrac{3x}{4} - \dfrac{3}{8}\right) + C$ |
| 04 | **Komplexifizierung ($e^{ix}$-Trick)** | Produkt $e^{ax}\cos(bx)$ oder $e^{ax}\sin(bx)$ (ersetzt 2× partiell!) | $\cos(bx) = \operatorname{Re}(e^{ibx}) \implies \int e^{(a+ib)x}\,dx$ | $\int e^x \cos x\,dx = \dfrac{e^x}{2}(\cos x + \sin x) + C$ |
| 05 | **Partialbruchzerlegung** | Echt gebrochenrationale Funktion $\dfrac{P(x)}{Q(x)}$ mit faktorisierbarem Nenner | $\dfrac{P(x)}{(x-r_1)(x-r_2)} = \dfrac{A}{x-r_1} + \dfrac{B}{x-r_2}$ | $\int \dfrac{2x+1}{x^2-5x+6}\,dx = -5\ln\|x-2\| + 7\ln\|x-3\| + C$ |
| 06 | **Heaviside Cover-Up** | Einfache Linearfaktoren im Nenner ($\deg P < \deg Q$) – ohne LGS! | Faktor $(x - r_k)$ zuhalten und $x = r_k$ einsetzen | $\dfrac{1}{(x-2)(x+3)} = \dfrac{1/5}{x-2} - \dfrac{1/5}{x+3}$ |
| 07 | **Laisant-Umkehrfunktion** | Integrand ist eine Umkehrfunktion $f^{-1}(x)$ ($\arcsin, \ln, \arctan$, implizite Inverse) | $\int f^{-1}(x)\,dx = x\,f^{-1}(x) - F(f^{-1}(x)) + C$ | $\int \arcsin x\,dx = x\arcsin x + \sqrt{1-x^2} + C$ |
| 08 | **Trigonometrische Substitution** | Wurzeln $\sqrt{a^2 - x^2}$, $\sqrt{a^2 + x^2}$, $\sqrt{x^2 - a^2}$ | $x = a\sin\theta$, $a\tan\theta$ oder $a\sec\theta$ | $\int \sqrt{9 - x^2}\,dx = \dfrac{9}{2}\arcsin\!\left(\dfrac{x}{3}\right) + \dfrac{x}{2}\sqrt{9-x^2} + C$ |
| 09 | **Weierstraß-Substitution** | Rationaler Bruch aus $\sin x$ und $\cos x$ ohne offensichtliche $u$-Sub | $t = \tan\!\left(\dfrac{x}{2}\right),\; \cos x = \dfrac{1-t^2}{1+t^2},\; dx = \dfrac{2\,dt}{1+t^2}$ | $\int \dfrac{1}{2+\cos x}\,dx = \dfrac{2}{\sqrt{3}}\arctan\!\left(\dfrac{\tan(x/2)}{\sqrt{3}}\right) + C$ |
| 10 | **Kehrwert- & $u = x \pm \dfrac{1}{x}$-Trick** | Symmetrischer Quartik-Nenner $x^4 + kx^2 + 1$ mit $x^2 \pm 1$ im Zähler | Durch $x^2$ teilen und $u = x \mp \dfrac{1}{x}$ setzen | $\int \dfrac{x^2+1}{x^4+1}\,dx = \dfrac{1}{\sqrt{2}}\arctan\!\left(\dfrac{x^2-1}{x\sqrt{2}}\right) + C$ |
| 11 | **Hyperbolische & Euler-Sub** | $\sqrt{x^2 + a^2}$ oder $\sqrt{x^2 - a^2}$ ohne $\sec\theta$-Krampf | $x = a\sinh t$ (oder Euler: $u = x + \sqrt{x^2 + a^2}$) | $\int \dfrac{dx}{\sqrt{x^2+a^2}} = \ln\!\left(x + \sqrt{x^2+a^2}\right) + C$ |
| 12 | **Chebyshev-Binomial-Satz** | Binomial-Integral $\int x^m (a + bx^n)^p\,dx$ | Prüfe $p$, $\dfrac{m+1}{n}$, $\dfrac{m+1}{n}+p \in \mathbb{Z}$ | $\int x^3\sqrt{1+x^2}\,dx = \dfrac{1}{5}(1+x^2)^{\frac{5}{2}} - \dfrac{1}{3}(1+x^2)^{\frac{3}{2}} + C$ |

---

## Techniken 2: Symmetrie, Master-Theoreme & Nested Integrals (8 Techniken)

| Nr. | Technik | Woran erkenne ich sie? (Signatur) | Kern-Formel / 1. Schritt | Konkretes Beispiel |
| :-: | :--- | :--- | :--- | :--- |
| 13 | **King’s Property** | Bestimmtes Integral auf $[a, b]$; Nenner invariant unter $x \mapsto a+b-x$ | $u = a + b - x$ setzen und $2I = \int_a^b (f(x)+f(a+b-x))\,dx$ | $\int_0^{\frac{\pi}{2}} \dfrac{\sin^{2026} x}{\sin^{2026} x + \cos^{2026} x}\,dx = \dfrac{\pi}{4}$ |
| 14 | **Exponential-Symmetrie ($1 + e^{g(x)}$)** | Symmetrisches $[-a, a]$, gerades $f(x)$ über $1 + b^{g(x)}$ ($g$ ungerade) | $u = -x \implies \dfrac{1}{1+e^g} + \dfrac{1}{1+e^{-g}} = 1$ | $\int_{-1}^{1} \dfrac{\cos x}{1 + e^{x^3}}\,dx = \int_0^1 \cos x\,dx = \sin(1)$ |
| 15 | **Queen’s Property & Lobachevsky** | $\ln(\sin x)$, $\ln(\cos x)$ auf $[0, \frac{\pi}{2}]$ oder $[0, \pi]$; Symmetrie zur Mitte | $\int_0^{2a} f = \int_0^a (f(x)+f(2a-x))\,dx$ + Doppelwinkel | $\int_0^{\frac{\pi}{2}} \ln(\sin x)\,dx = -\dfrac{\pi}{2}\ln(2)$ |
| 16 | **Glasser’s Master Theorem** | Uneigentliches Integral über $(-\infty, \infty)$ mit $x - \dfrac{a}{x}$ ($a > 0$) | $\int_{-\infty}^{\infty} f\!\left(x - \dfrac{a}{x}\right)dx = \int_{-\infty}^{\infty} f(x)\,dx$ | $\int_{-\infty}^{\infty} e^{-(x - 3/x)^2}\,dx = \sqrt{\pi}$ |
| 17 | **Nested Integrals (1D $\to$ 2D & Fubini)** | Störender Faktor wie $\dfrac{1}{\ln x}$ mit Potenzdifferenz $x^b - x^a$ | $\dfrac{x^b - x^a}{\ln x} = \int_a^b x^y\,dy$, dann $dy\,dx \leftrightarrow dx\,dy$ | $\int_0^1 \dfrac{x^3 - x}{\ln x}\,dx = \int_1^3 \dfrac{dy}{y+1} = \ln(2)$ |
| 18 | **2D-Integrationsreihenfolge drehen** | Unlösbares inneres 2D-Integral (z. B. $\int e^{-x^2}\,dx$) über Dreieck/Gebiet | Gebiet skizzieren, Grenzen umschreiben: $dx\,dy \leftrightarrow dy\,dx$ | $\int_0^1 \int_y^1 e^{-x^2}\,dx\,dy = \int_0^1 x e^{-x^2}\,dx = \dfrac{1 - e^{-1}}{2}$ |
| 19 | **Gauß-Quadrierung & Polarkoordinaten** | $e^{-x^2}$ über $\mathbb{R}$ ohne elementare Stammfunktion | $I^2 = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)}\,dx\,dy = \int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta$ | $\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$ |
| 20 | **Schwinger-Parametrisierung** | Störender positiver Nenner $\dfrac{1}{A^b}$ auf $(0, \infty)$ | $\dfrac{1}{A^b} = \dfrac{1}{\Gamma(b)}\int_0^{\infty} t^{b-1} e^{-At}\,dt$ + Fubini | $\int_0^{\infty} \dfrac{\sin x}{x}\,dx = \int_0^{\infty} \dfrac{dt}{1+t^2} = \dfrac{\pi}{2}$ |

---

## Techniken 3: Parameter, Reihen, Transformationen & Boss-Level (10 Techniken)

| Nr. | Technik | Woran erkenne ich sie? (Signatur) | Kern-Formel / 1. Schritt | Konkretes Beispiel |
| :-: | :--- | :--- | :--- | :--- |
| 21 | **Feynman-Technik (Leibniz-Regel)** | Bestimmtes Integral mit Parameter $\alpha$ (oder selbst eingeführtem $\alpha$) | $I'(\alpha) = \int \dfrac{\partial f}{\partial \alpha}\,dx$, lösen & rückintegrieren | $\int_0^1 \dfrac{x^\alpha - 1}{\ln x}\,dx = \ln(\alpha + 1)$ |
| 22 | **Frullani-Integral** | $\int_0^{\infty} \dfrac{f(ax) - f(bx)}{x}\,dx$ mit endlichen Randwerten $f(0), f(\infty)$ | $\bigl(f(0) - f(\infty)\bigr)\ln\!\left(\dfrac{b}{a}\right)$ ($a, b > 0$) | $\int_0^{\infty} \dfrac{e^{-2x} - e^{-5x}}{x}\,dx = \ln\!\left(\dfrac{5}{2}\right)$ |
| 23 | **Stückweise Integrale ($\|f(x)\|$ & $\lfloor x \rfloor$)** | Beträge $\|f(x)\|$, Gaußklammer $\lfloor x \rfloor$ oder Nachkomma-Anteil $\{x\}$ | An allen Null- bzw. Sprungstellen in Teilintervalle/Summe spalten | $\int_0^4 x\,\lfloor x \rfloor\,dx = \sum_{k=0}^{3} k\cdot\dfrac{2k+1}{2} = 17$ |
| 24 | **DGL-Methode für Integrale** | $I'(t)$ reproduziert nach partieller Integration wieder $I(t)$ selbst | DGL $I'(t) + p(t)I(t) = q(t)$ lösen + Anfangswert $I(0)$ | $\int_{-\infty}^{\infty} e^{-x^2}\cos(2tx)\,dx = \sqrt{\pi}\,e^{-t^2}$ |
| 25 | **Reihenentwicklung im Integranden** | Grenzen $[0, 1]$ mit $\dfrac{1}{1 \pm x}$, $\dfrac{1}{1 \pm x^2}$ oder $\ln(1 \pm x)$ | Geometrische Reihe / Taylor einsetzen & gliedweise integrieren | $\int_0^1 \dfrac{\ln x}{1 - x}\,dx = -\sum_{k=1}^{\infty} \dfrac{1}{k^2} = -\dfrac{\pi^2}{6}$ |
| 26 | **Gamma- & Beta-Funktion ($\Gamma, \mathrm{B}$)** | $\int_0^1 x^a(1-x)^b\,dx$, $\int_0^{\frac{\pi}{2}} \sin^m x\cos^n x\,dx$ oder $\int_0^\infty x^a e^{-bx^c}\,dx$ | $\mathrm{B}(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ mit $\Gamma(n) = (n-1)!$ | $\int_0^1 x^4(1-x)^3\,dx = \mathrm{B}(5, 4) = \dfrac{4!\,3!}{8!} = \dfrac{1}{280}$ |
| 27 | **Laplace-Trick (Dualität)** | $\int_0^{\infty} \dfrac{f(t)}{t}\,dt$ oder $\int_0^{\infty} \dfrac{f(t)}{t^2}\,dt$ mit bekannten $\mathcal{L}\{f\}(s)$ | $\int_0^{\infty} f(t)\,\mathcal{L}\{h\}(t)\,dt = \int_0^{\infty} \mathcal{L}\{f\}(s)\,h(s)\,ds$ | $\int_0^{\infty} \dfrac{1 - \cos t}{t^2}\,dt = \int_0^{\infty} \dfrac{ds}{s^2+1} = \dfrac{\pi}{2}$ |
| 28 | **Fourier-Reihen & Parseval** | Verbindung zwischen $\int_{-\pi}^{\pi} f(x)^2\,dx$ und $\sum (a_n^2 + b_n^2)$ | $\dfrac{1}{\pi}\int_{-\pi}^{\pi} \|f(x)\|^2\,dx = \dfrac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2)$ | $f(x)=x \implies \dfrac{2\pi^2}{3} = \sum_{n=1}^{\infty}\dfrac{4}{n^2} \implies \sum \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$ |
| 29 | **Ramanujan’s Master Theorem** | Mellin-Integral $\int_0^{\infty} x^{s-1} f(x)\,dx$ mit bekannter Taylor-Reihe | $f(x) = \sum_{k=0}^{\infty} \dfrac{\varphi(k)}{k!}(-x)^k \implies \Gamma(s)\,\varphi(-s)$ | $\int_0^{\infty} \dfrac{x^{s-1}}{(1+x)^a}\,dx = \dfrac{\Gamma(s)\,\Gamma(a-s)}{\Gamma(a)}$ |
| 30 | **Konturintegration & Residuensatz** | $\int_{-\infty}^{\infty} \dfrac{P(x)}{Q(x)}\,dx$ ohne reelle Pole und $\deg Q \ge \deg P + 2$ | $2\pi i \sum_{\operatorname{Im}(z_k) > 0} \operatorname{Res}(f, z_k)$ | $\int_{-\infty}^{\infty} \dfrac{dx}{x^4 + 1} = 2\pi i\left(-\dfrac{i\sqrt{2}}{4}\right) = \dfrac{\pi}{\sqrt{2}}$ |
