import { REGIONS } from '../data/content';
import { usePage } from '../lib/page';
import { GlobeSection } from '../components/sections';
import { CTA, Media, PageHero, SectionHead } from '../components/ui';

export default function Global() {
  const ref = usePage('/global-presence');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Global Presence' }]} eyebrow="Global presence" art="network"
        title={<>From India to <span className="it g">40+ countries.</span></>}
        lead="A domestic manufacturing base with international reach across Asia, Africa, LATAM and Europe, supported by registrations and dossiers."
        facts={[{ b: '40+', s: 'Countries' }, { b: '~400', s: 'Registrations' }, { b: '120+', s: 'CTD/ACTD dossiers' }, { b: '04', s: 'Continents' }]} />
      <GlobeSection eyebrow="Interactive map" title={<>Select a <span className="it g">region.</span></>} />
      <section className="light sec">
        <div className="wrap">
          <div className="cards c2" data-stagger>
            <article className="card" style={{ padding: 0, gap: 0 }}><div style={{ aspectRatio: '16/9' }}><Media kind="campus" className="fill" /></div><div style={{ padding: 32 }}><span className="idx">DOMESTIC</span><h3 className="d-s" style={{ margin: '12px 0 10px' }}>Manufacturing partner to Indian pharmaceutical brands.</h3><p>Third-party manufacturing, loan licensing and CDMO programmes for domestic companies.</p></div></article>
            <article className="card" style={{ padding: 0, gap: 0 }}><div style={{ aspectRatio: '16/9' }}><Media kind="warehouse" className="fill" /></div><div style={{ padding: 32 }}><span className="idx">INTERNATIONAL</span><h3 className="d-s" style={{ margin: '12px 0 10px' }}>Registered products in export markets.</h3><p>Dossiers, registrations and export supply across four continents.</p></div></article>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Regions" accent title={<>Where we <span className="it">work.</span></>} lead="Each region is supported with market-specific documentation and registrations." />
          <div className="rows" data-stagger>{REGIONS.filter(r => r.key !== 'india').map((r, i) => <div className="row" key={r.key}><span className="idx">0{i + 1}</span><h3>{r.title}</h3><p>{r.text}</p></div>)}</div>
        </div>
      </section>
      <CTA title="Discuss export manufacturing." sub="Tell us your target market and product. Our international team will come back with the regulatory route and a manufacturing plan." />
    </div>
  );
}
