import { usePage } from '../lib/page';
import { Split } from '../components/Split';
import { Btn, CTA, Eyebrow, Media, PageHero, SectionHead } from '../components/ui';

export default function Quality() {
  const ref = usePage('/quality');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Quality' }]} eyebrow="Quality & compliance" art="qc"
        title={<>Quality you can <span className="it g">verify.</span></>}
        lead="Quality assurance, quality control and regulatory compliance, documented so partners and regulators can audit every step."
        facts={[{ b: 'QA', s: 'Assurance' }, { b: 'QC', s: 'Control' }, { b: 'GMP', s: 'Manufacturing practice' }, { b: 'Docs', s: 'Audit-ready' }]} />
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Quality philosophy" title={<>Engineered in. <span className="it">Not inspected in.</span></>} lead="Quality starts in development and runs through every batch record." />
          <div className="cards c4" data-stagger>{[['Quality assurance', 'Systems, SOPs, change control and batch release.'], ['Quality control', 'Raw material, in-process and finished-product testing.'], ['Manufacturing compliance', 'GMP operations, validation and data integrity.'], ['Audit readiness', 'Documentation prepared for partner and regulator audits.']].map(([t, d], i) => <article className="card" key={t}><span className="idx">0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div>
      </section>
      <section className="light sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="How a batch is released" title={<>Four gates before <span className="it">dispatch.</span></>} />
          <div className="qa-flow" data-stagger>{[['Incoming materials', 'Every raw material is sampled, tested and approved before use.'], ['In-process control', 'Critical parameters checked and recorded during manufacture.'], ['Finished-product testing', 'Release testing against the approved specification.'], ['QA review & release', 'Batch records reviewed and the batch formally released.']].map(([t, d], i) => <div key={t}><span className="idx">GATE 0{i + 1}</span><b>{t}</b><span>{d}</span></div>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid12" style={{ alignItems: 'center' }}>
          <div style={{ gridColumn: '1/span 6', aspectRatio: '4/3' }}><Media kind="dossier" tone="dark" mask className="fill" /></div>
          <div style={{ gridColumn: '8/span 5' }}><Eyebrow accent>Certifications & approvals</Eyebrow><Split className="d-m">Credentials, <span className="it">on request.</span></Split>
            <p className="lead" style={{ marginTop: 24 }} data-fade>We share current certificates, regulatory approvals and country registrations directly with partners, so you always receive the latest version with its issuing authority, scope and validity.</p>
            <p style={{ marginTop: 30 }} data-fade><Btn to="/contact?topic=quality" kind="pri">Request quality documentation</Btn></p></div>
        </div>
      </section>
      <CTA title="Plan an audit or request our quality pack." />
    </div>
  );
}
