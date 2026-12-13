import { CSR as ITEMS } from '../data/content';
import { usePage } from '../lib/page';
import { Split } from '../components/Split';
import { CsrIcon } from '../components/icons';
import { CTA, Eyebrow, Media, PageHero, SectionHead } from '../components/ui';

const Ring = ({ c }: { c: string }) => <svg className="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="none" stroke="rgba(247,246,251,.12)" strokeWidth="4" /><circle cx="32" cy="32" r="28" fill="none" stroke={c} strokeWidth="4" strokeDasharray="120 176" strokeLinecap="round" transform="rotate(-90 32 32)" /></svg>;
export default function CSR() {
  const ref = usePage('/csr-esg');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'CSR & ESG' }]} eyebrow="CSR & ESG" art="sustainability"
        title={<>Responsibility, <span className="it g">measured.</span></>}
        lead="Our commitments on energy, water and waste, and to the people and communities around our plants." />
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Environmental commitments" accent title={<>Three resources. <span className="it">Tracked site by site.</span></>} lead="Goals for each plant, reviewed and reported every year." />
          <div className="commit" data-stagger>
            <div><Ring c="#D91182" /><h3>Energy</h3><p>Improving efficiency across production and utilities, and increasing the share of renewable power.</p></div>
            <div><Ring c="#5A56E6" /><h3>Water</h3><p>Reducing consumption per batch and recovering water wherever processes allow.</p></div>
            <div><Ring c="#F0509F" /><h3>Waste</h3><p>Segregating, reducing and safely disposing of waste, with diversion from landfill as the aim.</p></div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><div className="csr-grid" data-stagger>{ITEMS.map((c, i) => <article className="csr-item" key={c.title}><CsrIcon kind={c.icon} /><div><p className="idx" style={{ marginBottom: 12 }}>0{i + 1}</p><h3>{c.title}</h3><p>{c.text}</p></div></article>)}</div></div></section>
      <section className="light sec">
        <div className="wrap grid12" style={{ alignItems: 'center' }}>
          <div style={{ gridColumn: '1/span 6', aspectRatio: '4/3' }}><Media kind="community" mask className="fill" /></div>
          <div style={{ gridColumn: '8/span 5' }}><Eyebrow>Communities</Eyebrow><Split className="d-m">Growing with the places <span className="it">we work.</span></Split>
            <p className="lead" style={{ marginTop: 24 }} data-fade>Our plants in Himachal Pradesh and Sikkim are part of their communities. We support health, education and local employment close to where we operate.</p></div>
        </div>
      </section>
      <CTA />
    </div>
  );
}
