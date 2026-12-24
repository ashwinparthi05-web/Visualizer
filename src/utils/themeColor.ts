/**
 * Maps legacy hardcoded pastel hex backgrounds into cohesive
 * Sunday Comic (Light) or Vintage Blueprint Lab (Dark) surfaces.
 */
const LIGHT_SURFACE_MAP: Record<string, string> = {
  '#ffffff': '#FFFDF8',
  '#fffdf7': '#FFFDF8',
  '#ffd84d': '#E6A832',
  '#ffe047': '#E6A832',
  '#fff4c2': '#F7E5BC',
  '#fff8cc': '#F8ECD0',
  '#fff8db': '#F7ECD1',
  '#8fe3a8': '#82B0A6',
  '#dcf8e5': '#D3E3E3',
  '#c3f5d5': '#D3E3E3',
  '#e4fbe9': '#D3E3E3',
  '#8ecbff': '#8FB4C9',
  '#ddf0ff': '#DFE9EE',
  '#c5e4ff': '#DFE9EE',
  '#e5f3ff': '#DFE9EE',
  '#ece6ff': '#EBE4D5',
  '#efeaff': '#EBE4D5',
  '#e7e4f0': '#E5DCC9',
  '#ffe0e0': '#F2D2C6',
  '#ff7a7a': '#D9533F',
  '#ffe8d6': '#F3DFD0',
  '#ffd8be': '#F3DFD0',
  '#ffe1ee': '#F2DCD5',
  '#ff9ec4': '#DF9689',
  '#ffb37a': '#D98E5C',
  '#d6c7ff': '#E6DFF5',
  '#fff0e4': '#F3DFD0',
  '#ffd1d6': '#F5D5D8',
  '#ffe4e6': '#F5D5D8',
  '#ffebb0': '#F7E5BC',
  '#f7f5ee': '#EBE2D0',
};

const DARK_SURFACE_MAP: Record<string, string> = {
  '#ffffff': '#0E1F38',
  '#fffdf7': '#0E1F38',
  '#ffd84d': '#F2B84B',
  '#ffe047': '#F2B84B',
  '#fff4c2': 'rgba(242, 184, 75, 0.14)',
  '#fff8cc': 'rgba(242, 184, 75, 0.14)',
  '#fff8db': 'rgba(242, 184, 75, 0.12)',
  '#8fe3a8': 'rgba(92, 225, 198, 0.22)',
  '#dcf8e5': 'rgba(92, 225, 198, 0.13)',
  '#c3f5d5': 'rgba(92, 225, 198, 0.15)',
  '#e4fbe9': 'rgba(92, 225, 198, 0.14)',
  '#8ecbff': 'rgba(127, 216, 255, 0.22)',
  '#ddf0ff': 'rgba(45, 106, 159, 0.28)',
  '#c5e4ff': 'rgba(45, 106, 159, 0.3)',
  '#e5f3ff': 'rgba(45, 106, 159, 0.25)',
  '#ece6ff': 'rgba(25, 52, 86, 0.72)',
  '#efeaff': 'rgba(25, 52, 86, 0.72)',
  '#e7e4f0': '#132A4A',
  '#ffe0e0': 'rgba(255, 123, 123, 0.16)',
  '#ff7a7a': 'rgba(255, 123, 123, 0.3)',
  '#ffe8d6': 'rgba(242, 184, 75, 0.12)',
  '#ffd8be': 'rgba(242, 184, 75, 0.14)',
  '#ffe1ee': 'rgba(255, 148, 102, 0.13)',
  '#ff9ec4': 'rgba(255, 148, 102, 0.24)',
  '#ffb37a': 'rgba(242, 184, 75, 0.24)',
  '#d6c7ff': 'rgba(159, 185, 232, 0.22)',
  '#fff0e4': 'rgba(242, 184, 75, 0.14)',
  '#ffd1d6': 'rgba(255, 123, 123, 0.2)',
  '#ffe4e6': 'rgba(255, 123, 123, 0.18)',
  '#ffebb0': 'rgba(242, 184, 75, 0.16)',
  '#f7f5ee': '#102442',
};

export function themeSurface(hex: string | undefined, isDark: boolean): string {
  if (!hex) return isDark ? '#0E1F38' : '#FFFDF8';
  const key = hex.toLowerCase();
  return isDark
    ? DARK_SURFACE_MAP[key] ?? '#0F223D'
    : LIGHT_SURFACE_MAP[key] ?? hex;
}
