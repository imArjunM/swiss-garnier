import { createContext, useContext, type ReactNode, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Illustration, type IllustrationKind } from '../illustrations';
import type { Tone } from '../illustrations/iso';
import { Split } from './Split';
import { Scene } from './Scene';
import logoUrl from '../lib/logo.webp';

export const Arrow = () => (
  <svg className="ar" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.4" /></svg>
);
export const Logo = ({ className = 'brandlogo' }: { className?: string }) => (
  <img className={className} src={logoUrl} alt="Swiss Garniers Group of Companies" width={582} height={120} decoding="async" />
);

/* ---------- route transitions ---------- */
export const NavCtx = createContext<(to: string) => void>(() => {});
export function TLink({ to, className, children, cursor, ...rest }: { to: string; className?: string; children: ReactNode; cursor?: boolean } & Record<string, unknown>) {
  const go = useContext(NavCtx);
  const { pathname } = useLocation();
  const onClick = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (to === pathname) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    go(to);
  };
  return <Link to={to} className={className} onClick={onClick} data-cursor={cursor ? '' : undefined} {...rest}>{children}</Link>;
}
export const Btn = ({ to, children, kind = 'ghost', sm }: { to: string; children: ReactNode; kind?: 'pri' | 'ghost'; sm?: boolean }) => (
  <TLink to={to} className={`btn ${kind}${sm ? ' sm' : ''}`} cursor>{children} <Arrow /></TLink>
);

/* ---------- typography blocks ---------- */
export const Eyebrow = ({ children, accent }: { children: ReactNode; accent?: boolean }) => <p className={`eyebrow${accent ? ' g' : ''}`}>{children}</p>;

export function SectionHead({ eyebrow, title, lead, accent, size = 'd-l' }: { eyebrow: string; title: ReactNode; lead?: ReactNode; accent?: boolean; size?: string }) {
  return (
    <div className="sec-head">
      <Eyebrow accent={accent}>{eyebrow}</Eyebrow>
      <Split className={size}>{title}</Split>
      {lead && <p className="lead" data-fade>{lead}</p>}
    </div>
  );
}

export function Media({ kind, tone = 'light', className = '', mask, parallax, label }: { kind: IllustrationKind; tone?: Tone; className?: string; mask?: boolean; parallax?: boolean; label?: string }) {
  return (
    <figure className={`media ${className}`} style={{ margin: 0 }} data-mask={mask ? '' : undefined} data-parallax={parallax ? '' : undefined}>
      <Illustration kind={kind} tone={tone} label={label} />
    </figure>
  );
}

/* ---------- inner-page hero ---------- */
let bgSeed = 0;
export function PageHero({ crumbs, eyebrow, title, lead, facts = [], art }: { crumbs: { label: string; to?: string }[]; eyebrow: string; title: ReactNode; lead: ReactNode; facts?: { b: string; s: string }[]; art?: IllustrationKind }) {
  const seed = ++bgSeed;
  return (
    <section className="phero">
      <Scene className="phero-art scene-host" create={(m, host) => m.pagebg(host, { seed })} />
      <div className="techgrid" />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <TLink to="/">Home</TLink>
          {crumbs.map((c, i) => <span key={i} style={{ display: 'contents' }}><span aria-hidden="true">/</span>{c.to ? <TLink to={c.to}>{c.label}</TLink> : <span aria-current="page">{c.label}</span>}</span>)}
        </nav>
        <Eyebrow accent>{eyebrow}</Eyebrow>
        <div className={art ? 'phero-grid' : ''}>
          <Split as="h1" className="d-xl">{title}</Split>
          {art && <div className="phero-ill" data-fade><Media kind={art} tone="dark" /></div>}
        </div>
        <div className="phero-foot">
          <p className="lead" data-fade>{lead}</p>
          {facts.length > 0 && <div className="facts">{facts.map(f => <div className="fact" data-fade key={f.s}><b>{f.b}</b><span>{f.s}</span></div>)}</div>}
        </div>
      </div>
    </section>
  );
}

export function CTA({ title = 'Your next pharmaceutical manufacturing partnership starts here.', sub = 'Connect with our team to discuss formulation development, contract manufacturing and global business opportunities.' }: { title?: string; sub?: string }) {
  return (
    <section className="cta" aria-label="Start a partnership">
      <svg className="cta-rings" viewBox="0 0 800 800" fill="none" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx="400" cy="400" r={60 + i * 40} stroke={i === 4 ? '#D91182' : i === 2 ? '#5A56E6' : 'rgba(247,246,251,.14)'} strokeDasharray={i % 2 ? '2 8' : undefined} />)}
        <path d="M400 0V800M0 400H800" stroke="rgba(247,246,251,.08)" />
      </svg>
      <div className="wrap">
        <Eyebrow accent>Let&rsquo;s build something that matters</Eyebrow>
        <Split className="d-xl">{title}</Split>
        <p className="lead" data-fade>{sub}</p>
        <div className="hero-ctas" data-fade><Btn to="/contact" kind="pri">Start a conversation</Btn><Btn to="/manufacturing">Explore our plants</Btn></div>
      </div>
    </section>
  );
}
