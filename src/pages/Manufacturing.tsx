import { PLANTS } from '../data/content';
import { usePage } from '../lib/page';
import { PlantsExplorer } from '../components/sections';
import { CTA, Media, PageHero, SectionHead, TLink, Arrow } from '../components/ui';

export default function Manufacturing() {
  const ref = usePage('/manufacturing');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Manufacturing' }]} eyebrow="Manufacturing facilities" art="hall"
        title={<>Infrastructure is our <span className="it g">advantage.</span></>}
        lead="Four plants in Himachal Pradesh and Sikkim give partners capacity, continuity and a range of dosage platforms within one quality system."
        facts={[{ b: '04', s: 'Plants' }, { b: '273k', s: 'Sq ft at our largest site' }, { b: '10', s: 'Acres across Sikkim sites' }, { b: '02', s: 'States' }]} />
      <section className="sec"><div className="wrap"><SectionHead eyebrow="The network" accent title={<>Explore our <span className="it">plants.</span></>} lead="Select a plant on the map to see its specifications." /><PlantsExplorer /></div></section>
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Plant by plant" title={<>Each plant, <span className="it">in detail.</span></>} lead="Location, specifications and an interactive site model for every facility." />
          <div className="cards c4" data-stagger>{PLANTS.map(p => (
            <TLink to={`/manufacturing/${p.id}`} className="card" key={p.id} cursor style={{ padding: 0, gap: 0 }}>
              <div style={{ aspectRatio: '4/3' }}><Media kind="campus" className="fill" /></div>
              <div style={{ padding: 24 }}><span className="idx">PLANT {p.n}</span><h3 style={{ margin: '10px 0 6px' }}>{p.place}, {p.state}</h3><p>{p.highlight}</p><p style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center', opacity: 1 }}>View plant <Arrow /></p></div>
            </TLink>))}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="See it for yourself" accent title={<>Three ways to <span className="it">step inside.</span></>} lead="We welcome partners who want to see how their products are made." />
          <div className="cards" data-stagger>{[['Facility visits', 'Arrange an on-site visit to the plant that will manufacture your product.'], ['Partner audits', 'Plan a quality audit with documentation prepared in advance.'], ['Virtual site tour', 'Explore each plant online through its interactive site model.']].map(([t, d], i) => <article className="card" key={t}><span className="idx">0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div>
      </section>
      <CTA title="Book a facility visit or audit." />
    </div>
  );
}
