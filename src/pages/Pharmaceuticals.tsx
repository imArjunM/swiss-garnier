import { useMemo, useState } from 'react';
import { DOSAGE, THERAPY } from '../data/content';
import { usePage } from '../lib/page';
import { Split } from '../components/Split';
import { Btn, CTA, Eyebrow, Media, PageHero, SectionHead } from '../components/ui';

const FILTERS = ['All', 'Chronic', 'Acute', 'Topical'];
export default function Pharmaceuticals() {
  const ref = usePage('/pharmaceuticals');
  const [q, setQ] = useState(''); const [f, setF] = useState('All');
  const list = useMemo(() => THERAPY.filter(t => (f === 'All' || t.tags.includes(f)) && (!q.trim() || (t.title + ' ' + t.text).toLowerCase().includes(q.trim().toLowerCase()))), [q, f]);
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Pharmaceuticals' }]} eyebrow="Pharmaceuticals" art="capsules"
        title={<>Therapies across <span className="it g">eight therapeutic areas.</span></>}
        lead="Tablets, capsules, oral liquids, powders, ointments and specialised formats, manufactured for partners in cardiology, anti-infectives, dermatology, diabetology and more."
        facts={[{ b: '08', s: 'Therapeutic areas' }, { b: '07', s: 'Dosage platforms' }, { b: '700', s: 'Formulations' }, { b: '120+', s: 'CTD/ACTD dossiers' }]} />
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Therapeutic areas" title={<>Find your <span className="it">therapy area.</span></>} lead="Search or filter, then talk to our team about the molecules and formats you need." />
          <div className="search"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5" stroke="currentColor" /><path d="M13 13l4 4" stroke="currentColor" /></svg>
            <label className="sr" htmlFor="taq">Search therapeutic areas</label><input id="taq" type="search" placeholder="Search therapeutic areas" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" /></div>
          <div className="filter" role="group" aria-label="Filter by type">{FILTERS.map(x => <button key={x} className="chip" aria-pressed={x === f} onClick={() => setF(x)}>{x}</button>)}</div>
          <div className="ta-grid" aria-live="polite">{list.map(t => <article className="ta" key={t.title}><span className="idx">{String(THERAPY.indexOf(t) + 1).padStart(2, '0')}</span><div><h3>{t.title}</h3><p>{t.text}</p><div className="forms">{t.tags.map(g => <i key={g}>{g}</i>)}</div></div></article>)}</div>
          {list.length === 0 && <p className="empty">No therapeutic areas match “{q}”. <Btn to="/contact" sm>Ask our team</Btn></p>}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Dosage forms" accent title={<>Seven platforms, <span className="it">validated lines.</span></>} lead="From solid orals to semi-solids, each format runs on dedicated, validated equipment." />
          <div className="cards c4" data-stagger>{DOSAGE.map((d, i) => <article className="card" key={d.key}><span className="idx">0{i + 1}</span><h3>{d.title}</h3><p>{d.text}</p></article>)}
            <article className="card" style={{ background: 'var(--blue)' }}><span className="idx" style={{ color: '#fff' }}>+</span><h3>Specialised drug delivery</h3><p style={{ opacity: 0.85 }}>Modified-release and differentiated formats from our R&amp;D team.</p></article></div>
        </div>
      </section>
      <section className="light sec">
        <div className="wrap grid12" style={{ alignItems: 'center' }}>
          <div style={{ gridColumn: '1/span 5' }}><Eyebrow>Manufacturing & compliance</Eyebrow><Split className="d-m">Made where <span className="it">it can be audited.</span></Split>
            <p className="lead" style={{ marginTop: 24 }} data-fade>Every pharmaceutical product is traceable to its plant, its line and its batch record, and supported by the documentation regulators expect.</p>
            <div className="rows" style={{ marginTop: 30 }}>{['Molecule portfolio across eight therapy areas', 'Modified-release and specialised delivery', 'GMP manufacturing with full batch records', 'Dossiers for domestic and export registration'].map((r, i) => <div className="row" key={r} style={{ gridTemplateColumns: '50px 1fr', padding: '16px 0' }}><span className="idx">0{i + 1}</span><h3 style={{ fontSize: 18 }}>{r}</h3></div>)}</div>
            <p style={{ marginTop: 30 }}><Btn to="/quality">Quality standards</Btn></p></div>
          <div style={{ gridColumn: '7/span 6', aspectRatio: '4/3' }}><Media kind="press" mask className="fill" /></div>
        </div>
      </section>
      <CTA title="Bring us your pharmaceutical brief." />
    </div>
  );
}
