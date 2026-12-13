import { useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { PLANTS } from '../data/content';
import { usePage } from '../lib/page';
import type { IllustrationKind } from '../illustrations';
import type { SelectHandle } from '../three/scenes';
import { Scene } from '../components/Scene';
import { Split } from '../components/Split';
import { CTA, Eyebrow, Media, PageHero, SectionHead, TLink } from '../components/ui';

const ZONES = [
  { title: 'Production block', text: 'Dosage-form manufacturing suites with controlled zones for granulation, compression, encapsulation and coating.', box: [-9, -5, 9, 6, 4.2] },
  { title: 'Quality control lab', text: 'Chemical and microbiological testing of raw materials, in-process samples and finished product.', box: [1.5, -6, 5, 4, 3] },
  { title: 'Liquids & semi-solids', text: 'Liquid and topical processing with dedicated vessels and filling lines.', box: [-9, 6, 7, 5, 3.6], tanks: true },
  { title: 'Warehouse', text: 'Raw-material quarantine, approved stores and finished-goods dispatch.', box: [13, 5, 7, 8, 4.5] },
  { title: 'Utilities', text: 'HVAC, purified water generation, compressed air and power backup.', box: [13, -6, 6, 4, 2.6], stack: true },
  { title: 'Administration', text: 'Site offices, training rooms and partner and audit reception.', box: [1.5, 6.5, 6, 4, 2.4] },
];
const GALLERY: [IllustrationKind, string][] = [['hall', 'Production'], ['press', 'Compression'], ['lab', 'Quality control'], ['packaging', 'Packaging'], ['warehouse', 'Dispatch']];

function PlantView({ i }: { i: number }) {
  const p = PLANTS[i], prev = PLANTS[(i + 3) % 4], next = PLANTS[(i + 1) % 4];
  const ref = usePage(`/manufacturing/${p.id}`, { title: `${p.name} · ${p.place}, ${p.state} · Swiss Garniers`, description: p.summary });
  const [zone, setZone] = useState<number | null>(null);
  const h = useRef<SelectHandle | null>(null);
  const pick = (z: number) => { setZone(z); h.current?.select(z); };
  return (
    <div ref={ref} key={p.id}>
      <PageHero crumbs={[{ label: 'Manufacturing', to: '/manufacturing' }, { label: p.name }]} eyebrow={`${p.name} · ${p.place}, ${p.state}`} art="campus"
        title={<>{p.name}. <span className="it g">{p.place}.</span></>} lead={p.summary} facts={p.specs.filter(([k]) => k !== 'Location' && k !== 'Role').map(([s, b]) => ({ b, s })).concat([{ s: 'State', b: p.state }]).slice(0, 4)} />
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Interactive site overview" accent title={<>Explore the <span className="it">site.</span></>} lead="Select a building or zone to see what happens there. Drag to orbit the model." />
          <div className="plant-scene">
            <Scene label="Interactive 3D site model. Drag to orbit, select a zone for details." create={(m, host) => m.campus(host, { zones: ZONES, onSelect: z => setZone(z) })} onReady={x => { h.current = x; }} />
            <div className={`hot-info${zone === null ? ' off' : ''}`} aria-live="polite">{zone !== null && <><p className="idx">ZONE 0{zone + 1}</p><h3>{ZONES[zone].title}</h3><p>{ZONES[zone].text}</p></>}</div>
            <div className="hot-legend">{ZONES.map((z, k) => <button key={z.title} aria-pressed={zone === k} onClick={() => pick(k)}>{z.title.toUpperCase()}</button>)}</div>
            <div className="hud" style={{ right: 20, bottom: 20 }}>ILLUSTRATIVE SITE MODEL</div>
          </div>
        </div>
      </section>
      <section className="light sec">
        <div className="wrap split">
          <div className="s-l sticky"><Eyebrow>Specifications</Eyebrow><Split className="d-m">{p.name} <span className="it">at a glance.</span></Split></div>
          <div className="s-r"><dl className="specs" style={{ marginTop: 0 }}>{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}<div><dt>Quality system</dt><dd>Group-wide</dd></div><div><dt>Enquiries</dt><dd><TLink to="/contact">Contact the team</TLink></dd></div></dl></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Operations" accent title={<>On the <span className="it">floor.</span></>} lead="The stages every product passes through, from production to dispatch." />
          <div className="gallery" data-stagger>{GALLERY.map(([k, l]) => <Media key={k} kind={k} tone="dark" label={`${l} illustration`} />)}</div>
        </div>
      </section>
      <section className="sec-s"><div className="wrap plant-nav">
        <TLink to={`/manufacturing/${prev.id}`} cursor><span className="idx">← PREVIOUS</span><span className="d-s">{prev.name} · {prev.place}</span></TLink>
        <TLink to={`/manufacturing/${next.id}`} cursor><span className="idx">NEXT →</span><span className="d-s">{next.name} · {next.place}</span></TLink>
      </div></section>
      <CTA title={`Discuss manufacturing at ${p.name}.`} />
    </div>
  );
}
export default function Plant() {
  const { id } = useParams();
  const i = PLANTS.findIndex(p => p.id === id);
  if (i < 0) return <Navigate to="/manufacturing" replace />;
  return <PlantView i={i} key={id} />;
}
