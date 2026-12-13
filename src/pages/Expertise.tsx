import { useEffect, useRef, useState } from 'react';
import { EXPERTISE } from '../data/content';
import { usePage } from '../lib/page';
import { gsap, reducedMotion } from '../lib/motion';
import { Btn, CTA, Media, PageHero, SectionHead } from '../components/ui';

export default function Expertise() {
  const ref = usePage('/expertise');
  const [sel, setSel] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const s = stage.current; if (!s || reducedMotion()) return;
    gsap.fromTo(s.querySelector('.media'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power4.inOut' });
    gsap.from(s.querySelectorAll('.ex-copy > *'), { y: 20, autoAlpha: 0, stagger: 0.06, duration: 0.7, delay: 0.2, ease: 'power3.out' });
  }, [sel]);
  const key = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault(); const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + EXPERTISE.length) % EXPERTISE.length; setSel(n); tabs.current[n]?.focus();
  };
  const x = EXPERTISE[sel];
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'Our Expertise' }]} eyebrow="Our expertise" art="partnership"
        title={<>Exactly how we work <span className="it g">with you.</span></>}
        lead="Whether you need capacity, development, a licence partner or regulatory documentation, every engagement runs on the same plants, people and quality system."
        facts={[{ b: 'CMO', s: 'Contract manufacturing' }, { b: 'CDMO', s: 'Develop + manufacture' }, { b: 'Loan', s: 'Licensing partnerships' }, { b: 'R&D', s: 'Formulation & analytics' }]} />
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Capability explorer" accent title={<>Choose a service. <span className="it">See it in context.</span></>} lead="Each service has its own environment, deliverables and route to a first batch." />
          <div className="explorer">
            <div className="ex-nav" role="tablist" aria-label="Services" aria-orientation="vertical">
              {EXPERTISE.map((e, i) => <button key={e.title} ref={el => { tabs.current[i] = el; }} role="tab" id={`ex-tab-${i}`} aria-controls="ex-panel" aria-selected={i === sel} tabIndex={i === sel ? 0 : -1} onClick={() => setSel(i)} onKeyDown={ev => key(ev, i)}><span>0{i + 1}</span>{e.title}</button>)}
            </div>
            <div className="ex-stage" ref={stage} id="ex-panel" role="tabpanel" aria-labelledby={`ex-tab-${sel}`}>
              <div className="ex-panel" key={sel}>
                <div style={{ aspectRatio: '16/9', marginBottom: 34 }}><Media kind={x.art} tone="dark" className="fill" /></div>
                <div className="ex-copy">
                  <p className="idx">SERVICE 0{sel + 1} / 0{EXPERTISE.length}</p>
                  <h3 className="d-m" style={{ margin: '14px 0 18px' }}>{x.title}</h3>
                  <p className="lead">{x.text}</p>
                  <div className="rows" style={{ marginTop: 30 }}>{x.points.map((p, k) => <div className="row" key={p} style={{ gridTemplateColumns: '60px 1fr', padding: '18px 0' }}><span className="idx">0{k + 1}</span><h3 style={{ fontSize: 19 }}>{p}</h3></div>)}</div>
                  <p style={{ marginTop: 30 }}><Btn to="/contact" kind="pri" sm>Discuss {x.title.split(' (')[0].toLowerCase()}</Btn></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Partnership process" title={<>From first call to <span className="it">first batch.</span></>} lead="A transparent, documented process. Timelines depend on product, market and regulatory route." />
          <div className="rows" data-stagger>{[['Enquiry', 'Share your product, target markets and volume requirement.'], ['Confidentiality & technical review', 'Our team assesses feasibility, plant fit and the regulatory route.'], ['Proposal', 'A commercial and technical proposal with timelines.'], ['Technology transfer', 'Documents, methods and materials transferred and verified.'], ['Validation batches', 'Process validation and stability initiation.'], ['Commercial supply', 'Scheduled manufacturing, QA release and dispatch.']].map(([t, d], i) => <div className="row" key={t}><span className="idx">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <CTA title="Tell us what you need to manufacture." />
    </div>
  );
}
