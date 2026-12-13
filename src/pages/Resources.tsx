import { usePage } from '../lib/page';
import type { IllustrationKind } from '../illustrations';
import { Btn, CTA, Media, PageHero, SectionHead } from '../components/ui';

const RES: [string, string, IllustrationKind, string, string][] = [
  ['Company profile', 'An overview of our plants, capabilities, dosage forms and markets.', 'campus', 'profile', 'Request the profile'],
  ['Quality documentation', 'Current certificates, approvals and quality-system information for partners.', 'dossier', 'quality', 'Request documentation'],
  ['Regulatory dossiers', 'Discuss ACTD / CTD dossier availability for specific products and markets.', 'qc', 'regulatory', 'Ask about dossiers'],
  ['CSR & sustainability', 'Our environmental commitments and community programmes.', 'sustainability', 'csr', 'Request CSR information'],
  ['Media enquiries', 'Interviews, company information and brand assets for journalists.', 'network', 'media', 'Contact media relations'],
  ['Facility visits', 'Arrange a visit or audit at one of our four plants.', 'hall', 'visit', 'Plan a visit'],
];
export default function Resources() {
  const ref = usePage('/resources');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Resources' }]} eyebrow="Resources & media" art="dossier"
        title={<>Documents, media <span className="it g">& information.</span></>}
        lead="Everything partners, regulators and journalists ask us for, available directly from our team." />
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Request a resource" title={<>What would you <span className="it">like to receive?</span></>} lead="Each request goes straight to the right team, who will reply with the current version." />
          <div className="res-grid" data-stagger>{RES.map(([t, d, k, topic, cta]) => <article className="res" key={t}><Media kind={k} /><div className="rb"><h3>{t}</h3><p>{d}</p><Btn to={`/contact?topic=${topic}`} sm>{cta}</Btn></div></article>)}</div>
        </div>
      </section>
      <CTA />
    </div>
  );
}
