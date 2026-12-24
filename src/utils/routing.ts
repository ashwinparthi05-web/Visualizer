import { AppMode, AppRoute } from '../types/trace';

// Base path the app is served from (e.g. '/' locally, '/Visualizer/' on GitHub Pages).
const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(pathname: string): string {
  if (BASE_PATH && (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`))) {
    return pathname.slice(BASE_PATH.length) || '/';
  }
  return pathname;
}

function withBase(path: string): string {
  return `${BASE_PATH}${path}` || '/';
}

/**
 * GitHub Pages SPA fallback: 404.html redirects deep links to `?p=/studio/...`.
 * Restore the original path before the app reads the route.
 */
function restoreRedirectedPath(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const redirected = params.get('p');
    if (redirected && redirected.startsWith('/')) {
      window.history.replaceState(null, '', withBase(redirected));
    }
  } catch {
    // Ignore malformed query strings
  }
}

export function readRoute(): AppRoute {
  if (typeof window === 'undefined') return { mode: 'home' };
  restoreRedirectedPath();
  const rawPath = stripBase(window.location.pathname).replace(/\/+$/, '') || '/';
  const parts = rawPath.split('/').filter(Boolean).map((p) => decodeURIComponent(p));

  if (parts.length === 0) return { mode: 'home' };

  const head = parts[0].toLowerCase();
  if (head === 'topics') {
    return parts[1] ? { mode: 'topics', topicSlug: parts[1].toLowerCase() } : { mode: 'topics' };
  }
  if (head === 'lab') {
    return parts[1] ? { mode: 'lab', labSlug: parts[1].toLowerCase() } : { mode: 'lab' };
  }
  if (head === 'studio') {
    return parts[1] ? { mode: 'studio', algorithmId: parts[1] } : { mode: 'studio' };
  }
  if (head === 'playground') {
    return parts[1] ? { mode: 'playground', problemSlug: parts[1].toLowerCase() } : { mode: 'playground' };
  }
  if (head === 'games') {
    return parts[1] ? { mode: 'games', gameSlug: parts[1].toLowerCase() } : { mode: 'games' };
  }
  if (head === 'patterns') return { mode: 'patterns' };
  if (head === 'oops') {
    return parts[1] ? { mode: 'oops', oopTopicSlug: parts[1].toLowerCase() } : { mode: 'oops' };
  }
  if (head === 'cheatsheet') return { mode: 'cheatsheet' };
  if (head === 'map') return { mode: 'map' };
  if (head === 'arena') {
    if (parts[1]?.toLowerCase() === 'worlds' && parts[2]) {
      return { mode: 'arena', worldId: parts[2].toLowerCase() };
    }
    return { mode: 'arena' };
  }

  return { mode: 'home' };
}

export function buildRoutePath(route: AppRoute): string {
  switch (route.mode) {
    case 'topics':
      return route.topicSlug ? `/topics/${encodeURIComponent(route.topicSlug)}` : '/topics';
    case 'lab':
      return route.labSlug ? `/lab/${encodeURIComponent(route.labSlug)}` : '/lab';
    case 'studio':
      return route.algorithmId ? `/studio/${encodeURIComponent(route.algorithmId)}` : '/studio';
    case 'playground':
      return route.problemSlug ? `/playground/${encodeURIComponent(route.problemSlug)}` : '/playground';
    case 'games':
      return route.gameSlug ? `/games/${encodeURIComponent(route.gameSlug)}` : '/games';
    case 'patterns':
      return '/patterns';
    case 'oops':
      return route.oopTopicSlug ? `/oops/${encodeURIComponent(route.oopTopicSlug)}` : '/oops';
    case 'cheatsheet':
      return '/cheatsheet';
    case 'map':
      return '/map';
    case 'arena':
      return route.worldId ? `/arena/worlds/${encodeURIComponent(route.worldId)}` : '/arena';
    case 'home':
    default:
      return '/';
  }
}

export function pushRoute(route: AppRoute): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      const target = withBase(buildRoutePath(route));
      if (window.location.pathname !== target) {
        window.history.pushState(route, '', target);
      }
    }
  } catch {
    // Ignore pushState errors under file:// or sandboxed origins
  }
}

export function readInitialMode(): AppMode {
  return readRoute().mode;
}

export function pushModePath(mode: AppMode): void {
  pushRoute({ mode });
}
