import { useEffect, useRef } from 'react';
import type * as Scenes from '../three/scenes';

type Mod = typeof Scenes;
let modPromise: Promise<Mod> | null = null;
export const loadScenes = () => (modPromise ??= import('../three/scenes.js') as unknown as Promise<Mod>);

/** Hosts a lazily-loaded Three.js scene. `create` receives the module and host element and returns a disposable handle. */
export function Scene<H extends { dispose(): void }>({ create, onReady, className = 'scene-host', label }: { create: (m: Mod, host: HTMLDivElement) => H; onReady?: (h: H) => void; className?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let handle: H | null = null, alive = true;
    loadScenes().then(m => {
      const host = ref.current; if (!alive || !host) return;
      if (!m.webglOK()) { host.classList.add('no-webgl'); return; }
      try { handle = create(m, host); onReady?.(handle); } catch (e) { console.warn('3D scene unavailable', e); host.classList.add('no-webgl'); }
    });
    return () => { alive = false; handle?.dispose(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div ref={ref} className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}
