import { useLayoutEffect, type RefObject, type DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && (document.documentElement.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches);

/** Standard reveal system for a page: split headlines, fades, staggers, masks, parallax, counters. */
export function revealAll(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T & HTMLElement>(s));
  const rm = reducedMotion();
  q('[data-count]').forEach(el => {
    const n = Number(el.dataset.count), pad = Number(el.dataset.pad || 0);
    const fmt = (v: number) => { const s = Math.round(v).toLocaleString('en-IN'); return pad ? s.padStart(pad, '0') : s; };
    if (rm) { el.textContent = fmt(n); return; }
    el.textContent = fmt(0);
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 2.2, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v); } }) });
  });
  if (rm) return;
  q('[data-split]:not([data-split="manual"])').forEach(el => gsap.from(el.querySelectorAll('.line>span'), { yPercent: 112, duration: 1.1, ease: 'power4.out', stagger: 0.045, scrollTrigger: { trigger: el, start: 'top 88%' } }));
  q('[data-fade]').forEach(el => gsap.from(el, { y: 28, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  q('[data-stagger]').forEach(el => gsap.from(el.children, { y: 36, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 86%' } }));
  q('[data-mask]').forEach(el => {
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 86%' } });
    const inner = el.querySelector('svg'); if (inner) gsap.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
  });
  q('[data-parallax]').forEach(el => { const s = el.querySelector('svg'); if (s) gsap.fromTo(s, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }); });
}

/** Runs a GSAP setup scoped to `ref`, reverting everything on unmount. */
export function useGsap(ref: RefObject<HTMLElement>, setup: (root: HTMLElement, mm: gsap.MatchMedia) => void, deps: DependencyList = []) {
  useLayoutEffect(() => {
    const root = ref.current; if (!root) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => setup(root, mm), root);
    const id = requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { cancelAnimationFrame(id); mm.revert(); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
