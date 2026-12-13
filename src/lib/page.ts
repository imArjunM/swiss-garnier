import { useRef } from 'react';
import { route } from '../data/content';
import { useMeta } from './meta';
import { revealAll, useGsap } from './motion';

/** Standard page setup: metadata + scroll reveals. Returns the root ref. */
export function usePage(path: string, meta?: { title: string; description: string }) {
  const r = meta ?? route(path);
  useMeta(r.title, r.description, path);
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, el => revealAll(el), [path]);
  return ref;
}
