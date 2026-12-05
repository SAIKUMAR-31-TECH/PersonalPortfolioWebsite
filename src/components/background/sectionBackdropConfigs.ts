import type { ShaderBackdropProps } from './ShaderBackdrop';

export type PortfolioSectionBackdropKey =
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'experience'
  | 'contact';

/**
 * Coordinated warm burnt-orange, terracotta, copper, sienna, amber, mocha, and rose-copper
 * shader configurations using the exact style colour-order conventions of gradient-backdrops.
 */
export const SECTION_BACKDROP_CONFIGS: Record<PortfolioSectionBackdropKey, ShaderBackdropProps> = {
  // 1. About — silk (smoked espresso -> muted bronze sheen for crisp foreground readability)
  about: {
    style: 'silk',
    colors: ['#120703', '#2B1208', '#4A2110', '#6E341A', '#8C4622', '#A85B31'],
    params: { folds: 4.2, angle: 34, warp: 1.05, sheen: 0.7, scale: 1.05 },
    speed: 0.65,
    grain: 0.08,
    seed: 1.2,
    quality: 0.6,
    scrim:
      'radial-gradient(ellipse 70% 75% at 30% 45%, rgba(14, 5, 2, 0.52) 0%, transparent 75%), linear-gradient(to bottom, rgba(16, 6, 3, 0.74) 0%, rgba(16, 6, 3, 0.56) 50%, rgba(16, 6, 3, 0.78) 100%)',
  },

  // 2. Skills — flow (ramp swept end-to-end)
  skills: {
    style: 'flow',
    colors: ['#1E0C06', '#754A37', '#854A32', '#C87536', '#B17A48'],
    params: { scale: 0.88, warp: 1.05, contrast: 0.85 },
    speed: 0.72,
    grain: 0.08,
    seed: 2.7,
    quality: 0.5,
    scrim:
      'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(16, 6, 3, 0.24) 0%, rgba(16, 6, 3, 0.5) 100%)',
  },

  // 3. Projects — prism (dark background -> brightest copper & amber glow)
  projects: {
    style: 'prism',
    colors: ['#140704', '#4A1812', '#963F35', '#A95732', '#C87536', '#E8A86B'],
    params: { bars: 14, angle: -24, softness: 0.95, spread: 1.15, valley: 0.25 },
    speed: 0.78,
    grain: 0.07,
    seed: 4.1,
    quality: 0.85,
    scrim:
      'linear-gradient(to bottom, rgba(16, 6, 3, 0.42) 0%, rgba(16, 6, 3, 0.2) 50%, rgba(16, 6, 3, 0.45) 100%)',
  },

  // 4. Education — waves (top band -> bottom band)
  education: {
    style: 'waves',
    colors: ['#241108', '#522814', '#754A37', '#A95732', '#B17A48'],
    params: { amplitude: 1.25, frequency: 1.15, softness: 1.1 },
    speed: 0.7,
    grain: 0.08,
    seed: 5.4,
    quality: 0.5,
    scrim:
      'linear-gradient(to bottom, rgba(18, 7, 3, 0.42) 0%, rgba(18, 7, 3, 0.22) 55%, rgba(18, 7, 3, 0.46) 100%)',
  },

  // 5. Experience — bars (background first, then bar top -> bottom)
  experience: {
    style: 'bars',
    colors: ['#160A05', '#C87536', '#A95732', '#854A32', '#3B1E12'],
    params: { bars: 10, gap: 0.14, rise: 0.85, wobble: 1.15 },
    speed: 0.75,
    grain: 0.08,
    seed: 6.8,
    quality: 0.85,
    scrim:
      'linear-gradient(to bottom, rgba(18, 7, 3, 0.44) 0%, rgba(18, 7, 3, 0.26) 50%, rgba(18, 7, 3, 0.48) 100%)',
  },

  // 6. Contact — forms (background first, then shape centre -> shape edge)
  contact: {
    style: 'forms',
    colors: ['#170905', '#C87536', '#A45B49', '#963F35', '#4E2018'],
    params: { shape: 4, size: 1.35, blur: 1.6, halo: 1.35, x: 0.68, y: 0.5, rotate: -18 },
    speed: 0.8,
    grain: 0.08,
    seed: 8.3,
    quality: 0.6,
    scrim:
      'radial-gradient(ellipse 80% 75% at 50% 50%, rgba(16, 6, 3, 0.18) 0%, rgba(16, 6, 3, 0.48) 100%)',
  },
};
