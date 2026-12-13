import { usePage } from '../lib/page';
import { Split } from '../components/Split';
import { MoleculeSection } from '../components/sections';
import { CTA, Eyebrow, Media, PageHero, SectionHead } from '../components/ui';

const CAPS = [['Integrated R&D', 'Formulation, analytical and regulatory teams working as one.'], ['Formulation development', 'Robust, scalable formulations for each dosage form.'], ['Analytical development', 'Method development, validation and stability testing.'], ['Specialised delivery systems', 'Modified-release and differentiated technologies.'], ['Scale-up & tech transfer', 'From pilot batch to commercial line with documented transfer.'], ['Bioequivalence support', 'Study coordination and documentation support.'], ['ACTD / CTD documentation', 'Dossiers for registration in international markets.'], ['Research facilities', 'Laboratories, instruments and pilot equipment.'], ['Partnerships & innovation', 'Co-development with brand owners.']];
export default function RnD() {
  const ref = usePage('/research-development');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'R&D' }]} eyebrow="Research & development" art="lab"
        title={<>Science that <span className="it g">ships.</span></>}
        lead="Formulation, analytical development and regulatory science, organised around one question: can this be manufactured and registered?"
        facts={[{ b: '120+', s: 'CTD/ACTD dossiers' }, { b: 'BE', s: 'Bioequivalence support' }]} />
      <MoleculeSection>
        <Eyebrow accent>Formulation science</Eyebrow>
        <Split className="d-l">Molecules into <span className="it g">medicines.</span></Split>
        <p className="lead" style={{ marginTop: 28 }} data-fade>Pre-formulation, excipient compatibility, prototype development and process optimisation, all designed with the commercial line in mind.</p>
      </MoleculeSection>
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Capabilities" title={<>What our labs <span className="it">deliver.</span></>} lead="Nine capabilities, one integrated team." />
          <div className="cards" data-stagger>{CAPS.map(([t, d], i) => <article className="card" key={t}><span className="idx">0{i + 1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid12" style={{ alignItems: 'center' }}>
          <div style={{ gridColumn: '1/span 6', aspectRatio: '4/3' }}><Media kind="dossier" tone="dark" mask className="fill" /></div>
          <div style={{ gridColumn: '8/span 5' }}><Eyebrow accent>Regulatory science</Eyebrow><Split className="d-m">Documentation that <span className="it">opens markets.</span></Split>
            <p className="lead" style={{ marginTop: 24 }} data-fade>Our regulatory team compiles ACTD and CTD dossiers and supports bioequivalence studies, so partners can register products across Asia, Africa, LATAM and Europe.</p></div>
        </div>
      </section>
      <CTA title="Start a development project." />
    </div>
  );
}
