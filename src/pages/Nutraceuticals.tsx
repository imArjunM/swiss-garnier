import { usePage } from '../lib/page';
import type { IllustrationKind } from '../illustrations';
import { Split } from '../components/Split';
import { CTA, Eyebrow, Media, PageHero, SectionHead } from '../components/ui';

const FORMATS: [string, string, IllustrationKind][] = [
  ['Tablets & capsules', 'Multivitamins, minerals, botanicals and speciality actives.', 'capsules'],
  ['Sachets & powders', 'Protein, electrolyte and functional powder blends in single-dose formats.', 'packaging'],
  ['Syrups & oral liquids', 'Tonics and liquid supplements for every age group.', 'liquids'],
  ['Specialised formulations', 'Targeted formulations developed for specific health needs.', 'molecule'],
  ['Ingredient innovation', 'Work on bioavailability, stability and taste masking.', 'lab'],
  ['Product development', 'Concept to shelf: formulation, stability and packaging.', 'dossier'],
];
export default function Nutraceuticals() {
  const ref = usePage('/nutraceuticals');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Nutraceuticals' }]} eyebrow="Nutraceuticals" art="liquids"
        title={<>Wellness, made with <span className="it g">pharmaceutical discipline.</span></>}
        lead="Supplements, wellness products and specialised nutritional formulations, made in the same quality environment as our medicines."
        facts={[{ b: '06', s: 'Format families' }, { b: 'GMP', s: 'Manufacturing environment' }]} />
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Formats" title={<>Every format a <span className="it">wellness brand needs.</span></>} lead="From everyday supplements to specialised formulations, developed and manufactured under one roof." />
          <div className="cards" data-stagger>{FORMATS.map(([t, d, k], i) => <article className="card" key={t} style={{ padding: 0, gap: 0 }}><div style={{ aspectRatio: '16/11' }}><Media kind={k} className="fill" /></div><div style={{ padding: '26px 24px 30px' }}><span className="idx">0{i + 1}</span><h3 style={{ margin: '12px 0 8px' }}>{t}</h3><p>{d}</p></div></article>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid12" style={{ alignItems: 'center' }}>
          <div style={{ gridColumn: '1/span 6', aspectRatio: '4/3' }}><Media kind="capsules" tone="dark" mask className="fill" /></div>
          <div style={{ gridColumn: '8/span 5' }}><Eyebrow accent>Manufacturing & regulatory support</Eyebrow><Split className="d-m">From formula to <span className="it">registered product.</span></Split>
            <p className="lead" style={{ marginTop: 24 }} data-fade>Nutraceutical partners benefit from the same documentation discipline as our pharmaceutical work: specifications, stability data and labelling support for each target market.</p>
            <div className="taglist" data-stagger>{['Label claim support', 'Stability programmes', 'Export documentation', 'Private label', 'Small to large batches'].map(t => <span className="tag" key={t}>{t}</span>)}</div></div>
        </div>
      </section>
      <CTA title="Launch your next wellness product with us." />
    </div>
  );
}
