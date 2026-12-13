import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PLANTS, REGIONS } from '../data/content';
import { ScrollTrigger, gsap, reducedMotion } from '../lib/motion';
import type { SelectHandle } from '../three/scenes';
import { Scene, loadScenes } from './Scene';
import { Btn, Eyebrow } from './ui';
import { Split } from './Split';

/* ------------------------------ Plants explorer ------------------------------ */
export function PlantsExplorer() {
  const [sel, setSel] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let h: { dispose(): void } | undefined, alive = true;
    loadScenes().then(m => { if (alive && canvas.current) h = m.regionMap(canvas.current, pins.current.filter(Boolean) as HTMLElement[], PLANTS); });
    return () => { alive = false; h?.dispose(); };
  }, []);
  useEffect(() => { if (body.current && !reducedMotion()) gsap.from(body.current.children, { y: 18, autoAlpha: 0, stagger: 0.06, duration: 0.7, ease: 'power3.out' }); }, [sel]);
  const p = PLANTS[sel];
  return (
    <div className="campus">
      <div className="campus-map" role="group" aria-label="Plant locations">
        <canvas ref={canvas} aria-hidden="true" />
        {PLANTS.map((pl, i) => (
          <button key={pl.id} ref={el => { pins.current[i] = el; }} className={`pin${i === sel ? ' on' : ''}`} onClick={() => setSel(i)} aria-pressed={i === sel} aria-label={`${pl.name}, ${pl.place}, ${pl.state}`}>
            <span className="dot" /><span className="pl">{pl.n} · {pl.place.toUpperCase()}</span>
          </button>
        ))}
        <div className="map-legend"><span>HIMACHAL PRADESH · SIKKIM</span><span>INDIA</span></div>
      </div>
      <div className="campus-panel">
        <div className="plant-tabs" role="tablist" aria-label="Plants">
          {PLANTS.map((pl, i) => <button key={pl.id} role="tab" aria-selected={i === sel} onClick={() => setSel(i)}>PLANT {pl.n}</button>)}
        </div>
        <div className="plant-body" ref={body} aria-live="polite">
          <p className="idx">PLANT {p.n} · {p.state.toUpperCase()}</p>
          <h3 className="d-m">{p.place}</h3>
          <p className="muted">{p.summary}</p>
          <dl className="specs">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p style={{ marginTop: 'auto', display: 'flex', gap: 10, flexWrap: 'wrap' }}><Btn to={`/manufacturing/${p.id}`} kind="pri" sm>Step inside</Btn><Btn to="/contact" sm>Enquire about this plant</Btn></p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Globe ------------------------------ */
export function GlobeSection({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: ReactNode }) {
  const india = REGIONS.findIndex(r => r.key === 'india');
  const [sel, setSel] = useState(india);
  const handle = useRef<SelectHandle | null>(null);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: host.current, start: 'top 70%', once: true, onEnter: () => handle.current?.select(india) });
    return () => st.kill();
  }, [india]);
  const pick = (i: number) => { setSel(i); handle.current?.select(i); };
  return (
    <section className="global sec">
      <div className="wrap grid12">
        <div className="global-text">
          <Eyebrow accent>{eyebrow}</Eyebrow>
          <Split className="d-l">{title}</Split>
          {lead && <p className="lead" style={{ marginTop: 28 }} data-fade>{lead}</p>}
          <ul className="regions">
            {REGIONS.map((r, i) => <li key={r.key}><button aria-pressed={i === sel} onClick={() => pick(i)}>{r.title}<span>{r.key === 'india' ? 'HOME MARKET' : 'EXPORT REGION'}</span></button></li>)}
          </ul>
          <p className="region-note muted" aria-live="polite">{REGIONS[sel].text}</p>
        </div>
        <div className="global-scene" ref={host}>
          <Scene label="Interactive globe showing export regions. Drag to rotate." create={(m, h) => m.globe(h, { regions: REGIONS, origins: PLANTS.map(p => [p.lat, p.lon] as [number, number]) })} onReady={h => { handle.current = h; }} />
          <div className="hud" style={{ right: '4%', top: '8%' }}>DRAG TO ROTATE</div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Molecule ------------------------------ */
export function MoleculeSection({ children }: { children: ReactNode }) {
  const sec = useRef<HTMLElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  useEffect(() => {
    st.current = ScrollTrigger.create({ trigger: sec.current, start: 'top 85%', end: 'center 45%' });
    return () => st.current?.kill();
  }, []);
  return (
    <section className="rnd sec" ref={sec}>
      <div className="techgrid" />
      <div className="wrap grid12">
        <div className="rnd-text">{children}</div>
        <div className="rnd-scene">
          <Scene create={(m, h) => m.molecule(h, { getProgress: () => st.current?.progress ?? 1, pctEl: pct.current })} />
          <div className="hud" style={{ left: '6%', top: '10%' }}>ASSEMBLY · <span ref={pct}>0</span>%</div>
          <div className="hud" style={{ right: '6%', bottom: '10%' }}>FORMULATION SCIENCE</div>
        </div>
      </div>
    </section>
  );
}
