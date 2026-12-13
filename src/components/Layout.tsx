import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion';
import { PLANTS, ROUTES, route } from '../data/content';
import { Arrow, Btn, Logo, NavCtx, TLink } from './ui';

const PRIMARY = ['/about', '/expertise', '/manufacturing', '/research-development', '/quality', '/global-presence'];

function Header({ menuOpen, onMenu }: { menuOpen: boolean; onMenu: () => void }) {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const on = () => { const y = scrollY; setSolid(y > 60); setHidden(y > last && y > 400); last = y; };
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`hdr${solid ? ' solid' : ''}${hidden && !menuOpen ? ' hide' : ''}`}>
      <div className="wrap">
        <TLink to="/" className="logo" aria-label="Swiss Garniers home"><Logo /></TLink>
        <nav aria-label="Primary">
          {PRIMARY.map(p => <TLink key={p} to={p} className="navlink" aria-current={pathname.startsWith(p) ? 'page' : undefined}>{route(p).label}</TLink>)}
          <TLink to="/contact" className="btn pri sm" style={{ marginLeft: 8 }} cursor>Enquire <Arrow /></TLink>
          <button className="menu-btn" type="button" aria-expanded={menuOpen} aria-controls="menu" onClick={onMenu}>{menuOpen ? 'Close' : 'Menu'}<i aria-hidden="true" /></button>
        </nav>
      </div>
    </header>
  );
}

function Menu({ open, close }: { open: boolean; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;
    ref.current?.querySelector('a')?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && close();
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [open, close]);
  return (
    <div className="menu" id="menu" ref={ref} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open} onClick={e => (e.target as HTMLElement).closest('a') && close()}>
      <ol>{ROUTES.map((r, i) => <li key={r.path}><TLink to={r.path} tabIndex={open ? 0 : -1}><span>{String(i + 1).padStart(2, '0')}</span>{r.label}</TLink></li>)}</ol>
      <aside>
        <div><p className="eyebrow g">Business enquiries</p><p className="d-s" style={{ margin: '18px 0 26px', maxWidth: '16ch' }}>Looking for a manufacturing partner?</p><Btn to="/contact" kind="pri">Start a conversation</Btn></div>
        <div className="muted" style={{ fontSize: 14, marginTop: 40 }}><p>Plants in Mehatpur, Himachal Pradesh and Sikkim</p><p style={{ fontFamily: 'var(--f-mono)', fontSize: 11, letterSpacing: '.1em' }}>CMO · CDMO · LOAN LICENSING · R&amp;D</p></div>
      </aside>
    </div>
  );
}

function Footer() {
  const col = (paths: string[]) => paths.map(p => <li key={p}><TLink to={p}>{route(p).label}</TLink></li>);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <TLink to="/" className="logo" aria-label="Swiss Garniers home"><Logo /></TLink>
            <p className="muted" style={{ marginTop: 26, maxWidth: '34ch', fontSize: 15 }}>Engineering the future of healthcare. Pharmaceutical and nutraceutical manufacturing, from India to the world.</p>
            <p style={{ marginTop: 26 }}><Btn to="/contact" kind="pri" sm>Business enquiry</Btn></p>
          </div>
          <div><h2 className="fh">Company</h2><ul>{col(['/about', '/quality', '/csr-esg', '/resources'])}</ul></div>
          <div><h2 className="fh">Capabilities</h2><ul>{col(['/expertise', '/pharmaceuticals', '/nutraceuticals', '/research-development'])}</ul></div>
          <div><h2 className="fh">Facilities</h2><ul>{PLANTS.map(p => <li key={p.id}><TLink to={`/manufacturing/${p.id}`}>{p.name} · {p.place}</TLink></li>)}<li><TLink to="/global-presence">Global presence</TLink></li></ul></div>
        </div>
        <div className="foot-word" aria-hidden="true">SWISS GARNIERS</div>
        <div className="foot-bot"><span>© {new Date().getFullYear()} Swiss Garniers Group of Companies. All rights reserved.</span><span>Mehatpur, Himachal Pradesh · Sikkim, India</span><span><TLink to="/contact">Contact</TLink></span></div>
      </div>
    </footer>
  );
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia('(pointer:coarse)').matches) return;
    const c = ref.current!; let x = -100, y = -100, cx = x, cy = y;
    const mv = (e: PointerEvent) => { x = e.clientX; y = e.clientY; c.classList.add('on'); c.classList.toggle('big', !!(e.target as Element).closest?.('a,button,[data-cursor]')); };
    const tick = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; c.style.transform = `translate(${cx}px,${cy}px)`; };
    addEventListener('pointermove', mv, { passive: true }); gsap.ticker.add(tick);
    return () => { removeEventListener('pointermove', mv); gsap.ticker.remove(tick); };
  }, []);
  return <div className="cursor" ref={ref} aria-hidden="true" />;
}

function Loader({ done }: { done: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion()) { done(); return; }
    const o = { v: 0 };
    const upd = () => { if (num.current) num.current.textContent = String(Math.round(o.v)).padStart(3, '0'); if (bar.current) bar.current.style.width = o.v + '%'; };
    const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise(r => setTimeout(r, 1400))]);
    const tl = gsap.timeline();
    tl.to(o, { v: 82, duration: 0.9, ease: 'power2.out', onUpdate: upd });
    fonts.then(() => tl.to(o, { v: 100, duration: 0.35, ease: 'power2.out', onUpdate: upd }).to(ref.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', onStart: done }));
    return () => { tl.kill(); };
  }, [done]);
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <Logo />
      <button className="skipl" type="button" onClick={() => { gsap.to(ref.current, { yPercent: -100, duration: 0.6, ease: 'power4.inOut' }); done(); }}>SKIP</button>
      <div className="lrow"><span>GROUP OF COMPANIES</span><span>PRECISION IN MOTION</span></div>
      <div className="lnum" ref={num}>000</div>
      <div className="lbar"><b ref={bar} /></div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fab, setFab] = useState(false);
  const wipe = useRef<HTMLDivElement>(null), label = useRef<HTMLDivElement>(null);
  const busy = useRef(false), pending = useRef(false);

  const go = useCallback((to: string) => {
    setMenu(false);
    if (busy.current) return;
    if (reducedMotion()) { navigate(to); return; }
    busy.current = true; pending.current = true;
    const bars = wipe.current!.children;
    const base = to.split('?')[0]; const r = ROUTES.find(x => x.path === base) ?? (base.startsWith('/manufacturing') ? route('/manufacturing') : null);
    if (label.current) label.current.textContent = r?.label ?? '';
    gsap.timeline()
      .set(bars, { transformOrigin: 'bottom' })
      .to(bars, { scaleY: 1, duration: 0.5, ease: 'power3.inOut', stagger: 0.035 })
      .to(label.current, { autoAlpha: 1, duration: 0.2 }, '-=0.2')
      .add(() => navigate(to));
  }, [navigate]);

  // reveal after the new route has rendered
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const h1 = document.querySelector('main h1') as HTMLElement | null;
    if (h1 && !loading) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
    if (!pending.current) return;
    pending.current = false;
    const bars = wipe.current!.children;
    gsap.timeline({ onComplete: () => { busy.current = false; ScrollTrigger.refresh(); } })
      .to(label.current, { autoAlpha: 0, duration: 0.2, delay: 0.15 })
      .set(bars, { transformOrigin: 'top' })
      .to(bars, { scaleY: 0, duration: 0.6, ease: 'power3.inOut', stagger: 0.035 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const on = () => setFab(scrollY > innerHeight * 0.9);
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);

  return (
    <NavCtx.Provider value={go}>
      <a className="skip" href="#main">Skip to content</a>
      {loading && <Loader done={() => setTimeout(() => setLoading(false), 900)} />}
      <Header menuOpen={menu} onMenu={() => setMenu(m => !m)} />
      <Menu open={menu} close={() => setMenu(false)} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      {pathname !== '/contact' && <TLink to="/contact" className={`btn pri fab${fab ? ' show' : ''}`} aria-hidden={!fab} tabIndex={fab ? 0 : -1}>Business enquiry <Arrow /></TLink>}
      <Cursor />
      <div className="wipe" ref={wipe} aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
      <div className="wipe-label" ref={label} aria-hidden="true" />
    </NavCtx.Provider>
  );
}
