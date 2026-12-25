/**
 * Single source of truth for all 7 Lab modules (Ceramic & Braun Industrial Minimal).
 * Strictly 4 semantic accent colors + monochrome porcelain/charcoal base.
 */
export const LAB_COLORS = {
  // 4 semantic accents
  primary: '#4338CA', // Kobalt-Violett: f(x), f(x,y), e1', H0, z1, Cobweb g(x), im(A)
  secondary: '#0D9488', // Präzisions-Smaragd: g(x), positive area, e2', z2, valid/convergent
  accent: '#F97316', // Braun-Tangerine: handles, tangents, slicer, Riemann/poly, A^k v, z1*z2, H1/beta
  danger: '#E11D48', // Signal-Karmin: negative area, poles, divergence, ker(A), alpha-reject, Taylor, ∇f

  // Soft fills for canvases
  primarySoft: 'rgba(67, 56, 202, 0.14)',
  secondarySoft: 'rgba(13, 148, 136, 0.18)',
  accentSoft: 'rgba(249, 115, 22, 0.22)',
  dangerSoft: 'rgba(225, 29, 72, 0.18)',

  // Monochrome porcelain & charcoal base
  ink: '#18191C',
  muted: '#64748B',
  axis: '#94A3B8',
  grid: '#ECEFF4',
  surface: '#F5F6F8',
  track: '#E8EAEE',
  white: '#FFFFFF',
} as const;

export type LabColorRole = 'primary' | 'secondary' | 'accent' | 'danger' | 'ink';
