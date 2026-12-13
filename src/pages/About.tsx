import { MILESTONES, PLANTS, VALUES } from '../data/content';
import { usePage } from '../lib/page';
import { Split } from '../components/Split';
import { CTA, Eyebrow, Media, PageHero, SectionHead, TLink } from '../components/ui';

export default function About() {
  const ref = usePage('/about');
  return (
    <div ref={ref}>
      <PageHero crumbs={[{ label: 'About Us' }]} eyebrow="About Swiss Garniers" art="campus"
        title={<>A manufacturing partner built over <span className="it g">two decades.</span></>}
        lead="Since 2006, Swiss Garniers has grown from a single plant in Mehatpur into a four-plant pharmaceutical and nutraceutical manufacturing group serving partners across India and more than 40 countries."
        facts={[{ b: '2006', s: 'Operations began' }, { b: '04', s: 'Manufacturing plants' }, { b: '40+', s: 'Countries reached' }, { b: '1,500', s: 'People' }]} />

      <section className="light sec">
        <div className="wrap grid12" style={{ alignItems: 'center' }}>
          <div style={{ gridColumn: '1/span 6', aspectRatio: '4/3' }}><Media kind="hall" mask className="fill" /></div>
          <div style={{ gridColumn: '8/span 5' }}>
            <Eyebrow>Our approach</Eyebrow>
            <Split className="d-m">Healthcare is built on trust. <span className="it">We manufacture it.</span></Split>
            <p className="lead" style={{ marginTop: 26 }} data-fade>Every partner who puts their name on our work is trusting our people, our processes and our documentation. That is why we invest in infrastructure, quality systems and regulatory science, and why we measure ourselves by long-term partnerships rather than single orders.</p>
            <p className="muted" data-fade>From formulation to dispatch, each stage is owned by specialists and recorded so it can be verified, batch after batch.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="mv" data-stagger>
            <article><p className="idx">VISION</p><h3>To be the manufacturing partner global healthcare brands choose first.</h3><p className="muted">Recognised for precision, reliability and the quality of our documentation, in India and around the world.</p></article>
            <article><p className="idx">MISSION</p><h3>To make quality medicines and nutraceuticals accessible through precise, compliant and scalable manufacturing.</h3><p className="muted">By combining our plants, our scientists and our regulatory expertise in one partnership.</p></article>
          </div>
        </div>
      </section>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Core values" title={<>Six values. <span className="it">Every batch.</span></>} lead="The principles that shape how we develop, manufacture and partner." />
          <div className="values" data-stagger>{VALUES.map(([t, x], i) => <div key={t}><span className="idx">0{i + 1}</span><b>{t}</b><span>{x}</span></div>)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Our story" accent title={<>From one plant to <span className="it">a network.</span></>} lead="Two decades of steady investment in capacity, capability and reach." />
          <div className="rows" data-stagger>{MILESTONES.map(m => <div className="row" key={m.title}><span className="idx">{m.mark.toUpperCase()}</span><h3>{m.title}</h3><p>{m.text}</p></div>)}</div>
        </div>
      </section>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="The group" title={<>Four plants, <span className="it">one group.</span></>} lead="Each plant operates within the same quality system and reports into the same leadership." />
          <div className="cards c4" data-stagger>{PLANTS.map(p => (
            <TLink to={`/manufacturing/${p.id}`} className="card" key={p.id} cursor style={{ padding: 0, gap: 0 }}>
              <div style={{ aspectRatio: '4/3' }}><Media kind="campus" className="fill" /></div>
              <div style={{ padding: 24 }}><span className="idx">PLANT {p.n}</span><h3 style={{ margin: '10px 0 6px' }}>{p.place}</h3><p>{p.state} · {p.highlight}</p></div>
            </TLink>))}</div>
        </div>
      </section>
      <CTA title="Partner with a manufacturer that has been building since 2006." />
    </div>
  );
}
