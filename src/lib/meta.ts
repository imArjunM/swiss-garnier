import { useEffect } from 'react';
import { SITE } from '../data/content';

function tag(selector: string, create: () => HTMLElement) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) { el = create(); document.head.appendChild(el); }
  return el;
}
export function useMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    const url = SITE.url.replace(/\/$/, '') + (path === '/' ? '/' : path);
    tag('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' })).setAttribute('content', description);
    tag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).setAttribute('href', url);
    const og = (p: string, v: string) => tag(`meta[property="${p}"]`, () => { const m = document.createElement('meta'); m.setAttribute('property', p); return m; }).setAttribute('content', v);
    og('og:title', title); og('og:description', description); og('og:url', url);
  }, [title, description, path]);
}
