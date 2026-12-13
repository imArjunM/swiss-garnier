import { useRef, useState } from 'react';
import {
  CAPABILITIES,
  CSR,
  DOSAGE,
  JOURNEY,
  MILESTONES,
  STATS,
  route,
} from '../data/content';
import { useMeta } from '../lib/meta';
import {
  gsap,
  ScrollTrigger,
  revealAll,
  reducedMotion,
  useGsap,
} from '../lib/motion';
import type { DosageHandle } from '../three/scenes';
import { Scene } from '../components/Scene';
import { Split } from '../components/Split';
import { Btn, CTA, Eyebrow, Media, SectionHead } from '../components/ui';
import {
  GlobeSection,
  MoleculeSection,
  PlantsExplorer,
} from '../components/sections';
import { CsrIcon, QualityIcon } from '../components/icons';

const QUALITY = [
  [
    'Quality systems',
    'Documented quality management across every plant.',
    'qms',
  ],
  [
    'GMP manufacturing',
    'Good Manufacturing Practice across production and QC.',
    'gmp',
  ],
  [
    'Regulatory approvals',
    'National and export approvals, held facility by facility.',
    'reg',
  ],
  [
    'Quality control',
    'Raw material, in-process and finished-product testing.',
    'qc',
  ],
  [
    'Country registrations',
    'Dossiers and registrations for each target market.',
    'cty',
  ],
  [
    'Audit readiness',
    'Documentation and data integrity ready for partner audits.',
    'aud',
  ],
] as const;

export default function Home() {
  const r = route('/');
  useMeta(r.title, r.description, '/');
  const root = useRef<HTMLDivElement>(null);
  const heroProgress = useRef(0);
  const huds = useRef<(HTMLDivElement | null)[]>([]);
  const dosageScene = useRef<DosageHandle | null>(null);
  const dosST = useRef<ScrollTrigger | null>(null);
  const [form, setForm] = useState(0);

  useGsap(root, (el, mm) => {
    revealAll(el);
    const rm = reducedMotion();
    // hero
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (s) => {
        heroProgress.current = s.progress;
      },
    });
    if (!rm) {
      gsap
        .timeline({ delay: 0.9 })
        .from('[data-hero-title] .line>span', {
          yPercent: 115,
          duration: 1.4,
          ease: 'power4.out',
          stagger: 0.07,
        })
        .from(
          '.hero-copy .eyebrow, [data-hero-fade]',
          {
            y: 24,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=0.9',
        )
        .from(
          '.scroll-ind, .hero-meta',
          { autoAlpha: 0, duration: 1 },
          '-=0.6',
        );
      gsap.to('.hero-copy', {
        yPercent: -30,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: '30% top',
          end: '75% top',
          scrub: true,
        },
      });
      gsap.to('.scroll-ind, .hero-meta', {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: '5% top',
          end: '20% top',
          scrub: true,
        },
      });
    }
    // stats — horizontal
    mm.add(
      '(min-width: 801px) and (prefers-reduced-motion: no-preference)',
      () => {
        const track = el.querySelector<HTMLElement>('[data-stats-track]')!;
        const dist = () => track.scrollWidth - innerWidth + 80;
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.stats-pin',
            start: 'center center',
            end: () => '+=' + dist(),
            pin: '#numbers',
            refreshPriority: 4,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      },
    );
    // capabilities — horizontal panels
    mm.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const track = el.querySelector<HTMLElement>('[data-caps-track]')!;
        const bars = el.querySelectorAll<HTMLElement>('.caps-prog b');
        const n = track.children.length;
        track.style.width = n * 100 + 'vw';
        const tw = gsap.to(track, {
          xPercent: (-100 * (n - 1)) / n,
          ease: 'none',
          scrollTrigger: {
            trigger: '.caps-pin',
            start: 'top top',
            end: () => '+=' + innerWidth * (n - 1),
            pin: true,
            refreshPriority: 3,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (s) =>
              bars.forEach((b, i) =>
                gsap.set(b, {
                  scaleX: gsap.utils.clamp(0, 1, s.progress * (n - 1) - i + 1),
                }),
              ),
          },
        });
        track.querySelectorAll<HTMLElement>('.cap-panel').forEach((p) => {
          gsap.from(p.querySelectorAll('.ctext > *'), {
            y: 40,
            autoAlpha: 0,
            stagger: 0.06,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: p,
              containerAnimation: tw,
              start: 'left 70%',
            },
          });
          gsap.fromTo(
            p.querySelector('.cmedia'),
            { clipPath: 'inset(0 0 0 100%)' },
            {
              clipPath: 'inset(0 0 0 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: p,
                containerAnimation: tw,
                start: 'left 95%',
                end: 'left 30%',
                scrub: true,
              },
            },
          );
        });
        return () => {
          track.style.width = '';
        };
      },
    );
    // dosage — pinned stepper
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      dosST.current = ScrollTrigger.create({
        trigger: '.dos-pin',
        start: 'top top',
        end: () => '+=' + innerHeight * 4.2,
        pin: true,
        refreshPriority: 2,
        onUpdate: (s) => {
          const i = Math.min(
            DOSAGE.length - 1,
            Math.floor(s.progress * DOSAGE.length),
          );
          setForm(i);
          dosageScene.current?.show(i);
        },
      });
      return () => {
        dosST.current = null;
      };
    });
    // journey line
    const path = el.querySelector<SVGPathElement>('[data-jline]');
    const dots = el.querySelectorAll<SVGCircleElement>('[data-jdot]');
    if (path) {
      path.style.strokeDasharray = '600';
      path.style.strokeDashoffset = '600';
      ScrollTrigger.create({
        trigger: '.journey-steps',
        start: 'top 60%',
        end: 'bottom 60%',
        scrub: true,
        onUpdate: (s) => {
          path.style.strokeDashoffset = String(600 * (1 - s.progress));
          dots.forEach((d, i) =>
            d.setAttribute(
              'fill',
              s.progress * 6 > i + 0.3 ? '#D91182' : '#F7F6FB',
            ),
          );
        },
      });
    }
    // timeline — horizontal
    mm.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const track = el.querySelector<HTMLElement>('[data-tl-track]')!;
        const dist = () => track.scrollWidth - innerWidth + 100;
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.tl-pin',
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            refreshPriority: 1,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      },
    );
  });

  const pickForm = (i: number) => {
    const st = dosST.current;
    if (st)
      window.scrollTo({
        top: st.start + ((i + 0.5) / DOSAGE.length) * (st.end - st.start),
        behavior: 'smooth',
      });
    else {
      setForm(i);
      dosageScene.current?.show(i);
    }
  };
  const d = DOSAGE[form];

  return (
    <div ref={root}>
      {/* 01 HERO */}
      <section className='hero' id='hero' aria-label='Introduction'>
        <div className='hero-stick'>
          <div className='hero-poster' aria-hidden='true' />
          <Scene
            create={(m, host) =>
              m.hero(host, {
                getProgress: () => heroProgress.current,
                huds: huds.current,
              })
            }
            onReady={() =>
              document.querySelector('.hero-poster')?.classList.add('off')
            }
          />
          <div className='hero-shade' />
          {['VESSEL 04 · 2,000 L', 'LINE B · COMPRESSION', 'CLEAN ZONE'].map(
            (t, i) => (
              <div
                key={t}
                className='hud'
                ref={(e) => {
                  huds.current[i] = e;
                }}
                style={{ opacity: 0 }}
              >
                {t}
              </div>
            ),
          )}
          {/* <div className='hero-meta' aria-hidden='true'>
            LAT <b>31.42° N</b> · LON <b>76.29° E</b>
            <br />
            HIMACHAL PRADESH · SIKKIM
            <br />
            EST. <b>2006</b>
          </div> */}
          <div className='hero-copy'>
            <div className='wrap'>
              <Eyebrow accent>
                Swiss Garniers · Global pharmaceutical manufacturing
              </Eyebrow>
              <Split as='h1' className='d-xxl' manual data-hero-title=''>
                Precision that powers better healthcare.
              </Split>
              <p className='lead' data-hero-fade=''>
                From advanced formulation development to global pharmaceutical
                manufacturing, we transform ideas into products that reach the
                world.
              </p>
              <div className='hero-ctas' data-hero-fade=''>
                <Btn to='/expertise' kind='pri'>
                  Explore our capabilities
                </Btn>
                <Btn to='/contact'>Partner with us</Btn>
              </div>
            </div>
          </div>
          <div className='scroll-ind' aria-hidden='true'>
            <i />
            SCROLL TO ENTER
          </div>
        </div>
      </section>

      {/* 02 WHO WE ARE */}
      <section className='intro light sec' id='who'>
        <div className='techgrid' />
        <div className='wrap grid12'>
          <div className='intro-text'>
            <Eyebrow>Who we are</Eyebrow>
            <Split className='d-l'>
              Manufacturing trust. <span className='it'>Delivering</span>{' '}
              possibilities.
            </Split>
            <p className='lead' data-fade>
              Swiss Garniers is a pharmaceutical manufacturing group that
              supports businesses with manufacturing infrastructure, technical
              expertise, research capabilities and global market access.
            </p>
            <div className='pillars' data-stagger>
              <div>
                <b>Infrastructure</b>
                <span>Four plants across two Indian states.</span>
              </div>
              <div>
                <b>Expertise</b>
                <span>CMO, CDMO and loan licensing.</span>
              </div>
              <div>
                <b>Access</b>
                <span>Dossiers and registrations for global markets.</span>
              </div>
            </div>
            <p style={{ marginTop: 44 }} data-fade>
              <Btn to='/about'>Our story</Btn>
            </p>
          </div>
          <div className='intro-media'>
            <Media kind='hall' mask parallax className='fill' />
          </div>
        </div>
      </section>

      {/* 03 NUMBERS */}
      <section className='stats sec' id='numbers' aria-label='Company figures'>
        <div className='techgrid' />
        <div className='wrap'>
          <SectionHead
            eyebrow='A global manufacturing network'
            accent
            title='The numbers behind the organisation.'
            lead='Scale you can audit: plants, people, dossiers and markets.'
          />
        </div>
        <div className='stats-pin'>
          <div
            className='stats-track'
            data-stats-track
            style={{ paddingLeft: 'var(--pad)' }}
          >
            {STATS.map((s, i) => (
              <div className='stat' key={s.label}>
                <span className='idx'>0{i + 1}</span>
                <div className='num'>
                  <span data-count={s.n} data-pad={s.pad ?? 0}>
                    {s.n}
                  </span>
                  <sup>{s.sup}</sup>
                </div>
                <p className='lbl'>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 CAPABILITIES */}
      <section className='caps alt' id='capabilities' aria-label='Capabilities'>
        <div className='caps-pin'>
          <div className='caps-head'>
            <Eyebrow accent>What we do</Eyebrow>
            <div className='caps-prog' aria-hidden='true'>
              {CAPABILITIES.map((c) => (
                <i key={c.title}>
                  <b />
                </i>
              ))}
            </div>
          </div>
          <div className='caps-track' data-caps-track>
            {CAPABILITIES.map((c, i) => (
              <article className='cap-panel' key={c.title}>
                <div className='cnum' aria-hidden='true'>
                  0{i + 1}
                </div>
                <div className='ctext'>
                  <p className='idx'>CAPABILITY 0{i + 1} / 04</p>
                  <h3 className='d-l' style={{ marginTop: 18 }}>
                    {c.title}
                  </h3>
                  <p className='lead'>{c.text}</p>
                  <ul>
                    {c.points.map(([a, b]) => (
                      <li key={a}>
                        {a}
                        <span>{b.toUpperCase()}</span>
                      </li>
                    ))}
                  </ul>
                  <Btn to={c.to} sm>
                    Learn more
                  </Btn>
                </div>
                <div className='cmedia'>
                  <Media kind={c.art} tone='dark' className='fill' />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 DOSAGE */}
      <section className='dosage light' id='dosage' aria-label='Dosage forms'>
        <div className='dos-pin'>
          <Scene
            create={(m, h) => m.dosage(h)}
            onReady={(h) => {
              dosageScene.current = h;
            }}
          />
          <div className='dos-ui'>
            <div className='dos-left'>
              <div>
                <Eyebrow>Pharmaceutical & nutraceutical expertise</Eyebrow>
                <Split
                  className='d-m'
                  style={{ margin: '18px 0 30px', maxWidth: '12ch' }}
                >
                  Seven dosage platforms. One partner.
                </Split>
              </div>
              <ul className='dos-list' role='tablist' aria-label='Dosage forms'>
                {DOSAGE.map((x, i) => (
                  <li key={x.key} className={i === form ? 'on' : ''}>
                    <button
                      role='tab'
                      aria-selected={i === form}
                      onClick={() => pickForm(i)}
                    >
                      <span>0{i + 1}</span>
                      {x.title}
                    </button>
                  </li>
                ))}
              </ul>
              <p className='dos-hint'>
                MOVE POINTER TO ROTATE · SCROLL TO ADVANCE
              </p>
            </div>
            <div className='dos-right'>
              <div className='dos-card' aria-live='polite' key={form}>
                <p className='idx'>
                  FORM 0{form + 1} / 0{DOSAGE.length}
                </p>
                <h3 className='d-m'>{d.title}</h3>
                <p>{d.text}</p>
                <dl>
                  <dt>Process</dt>
                  <dd>{d.process}</dd>
                  <dt>Programmes</dt>
                  <dd>{d.use}</dd>
                </dl>
              </div>
              <p
                style={{
                  marginTop: 22,
                  display: 'flex',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <Btn to='/pharmaceuticals' sm>
                  Pharmaceuticals
                </Btn>
                <Btn to='/nutraceuticals' sm>
                  Nutraceuticals
                </Btn>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 R&D */}
      <MoleculeSection>
        <Eyebrow accent>Research & development</Eyebrow>
        <Split className='d-l'>
          Innovation begins with <span className='it g'>understanding.</span>
        </Split>
        <p className='lead' style={{ marginTop: 30 }} data-fade>
          Our formulation and analytical scientists turn a molecule into a
          manufacturable, registrable product, with the dossiers to take it to
          market.
        </p>
        <div className='taglist' data-stagger>
          {[
            'Formulation development',
            'Analytical development',
            'Pharma & nutraceutical research',
            'ACTD / CTD dossiers',
            'Bioequivalence support',
            'Unique dosage formats',
            'Specialised drug delivery',
            'Development partnerships',
          ].map((t) => (
            <span className='tag' key={t}>
              {t}
            </span>
          ))}
        </div>
        <p style={{ marginTop: 40 }} data-fade>
          <Btn to='/research-development'>Inside our R&amp;D</Btn>
        </p>
      </MoleculeSection>

      {/* 07 JOURNEY */}
      <section className='light sec' id='journey'>
        <div className='wrap'>
          <SectionHead
            eyebrow='The manufacturing journey'
            title={
              <>
                From formulation to{' '}
                <span className='it'>finished product.</span>
              </>
            }
            lead='Six stages, one accountable partner. Each stage hands over with documentation the next one can trust.'
          />
          <div className='journey-wrap'>
            <div className='journey-line' aria-hidden='true'>
              <svg viewBox='0 0 40 600' preserveAspectRatio='none'>
                <path d='M20 0V600' stroke='rgba(12,11,34,.15)' />
                <path
                  data-jline
                  d='M20 0V600'
                  stroke='#D91182'
                  strokeWidth='2'
                />
                {JOURNEY.map((_, i) => (
                  <circle
                    key={i}
                    cx='20'
                    cy={50 + i * 100}
                    r='5'
                    fill='#F7F6FB'
                    stroke='#D91182'
                    data-jdot
                  />
                ))}
              </svg>
            </div>
            <ol className='journey-steps'>
              {JOURNEY.map(([t, x, art], i) => (
                <li className='jstep' key={t}>
                  <span className='jn'>0{i + 1}</span>
                  <div className='jtext'>
                    <h3 className='d-m'>{t}</h3>
                    <p className='muted'>{x}</p>
                  </div>
                  <div style={{ gridColumn: '7/span 5', aspectRatio: '16/10' }}>
                    <Media kind={art} mask className='fill' />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 08 FACILITIES */}
      <section className='sec' id='facilities'>
        <div className='techgrid' />
        <div className='wrap'>
          <SectionHead
            eyebrow='Manufacturing facilities'
            accent
            title={
              <>
                Four plants. <span className='it'>Two states.</span> One
                standard.
              </>
            }
            lead='Explore the network. Select a plant to see its specifications, then step inside.'
          />
          <PlantsExplorer />
        </div>
      </section>

      {/* 09 QUALITY */}
      <section className='light sec' id='quality'>
        <div className='wrap'>
          <SectionHead
            eyebrow='Quality & regulatory excellence'
            title={
              <>
                Quality is engineered into{' '}
                <span className='it'>every process.</span>
              </>
            }
            lead='Quality starts in development and runs through every batch record, so partners can audit what we do, not just read about it.'
          />
          <div className='certs' data-stagger>
            {QUALITY.map(([t, x, ic]) => (
              <article className='cert' key={t}>
                <QualityIcon kind={ic} />
                <h3>{t}</h3>
                <p>{x}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 44 }} data-fade>
            <Btn to='/quality'>Quality &amp; compliance</Btn>
          </p>
        </div>
      </section>

      {/* 10 GLOBAL */}
      <GlobeSection
        eyebrow='Global presence'
        title={
          <>
            Indian manufacturing.{' '}
            <span className='it g'>Global possibilities.</span>
          </>
        }
        lead='Products made in Himachal Pradesh and Sikkim reach partners in more than 40 countries across four continents.'
      />

      {/* 11 JOURNEY TIMELINE */}
      <section className='light tl' id='our-journey' aria-label='Our journey'>
        <div className='tl-pin'>
          <div className='wrap' style={{ width: '100%', marginBottom: 60 }}>
            <Eyebrow>Our journey</Eyebrow>
            <Split className='d-l'>
              Two decades of <span className='it'>building.</span>
            </Split>
          </div>
          <div className='tl-track' data-tl-track>
            {MILESTONES.map((m) => (
              <div className='tl-item' key={m.title}>
                <div className={`yr${/\d/.test(m.mark) ? '' : ' ph'}`}>
                  {m.mark}
                </div>
                <h3 className='d-s'>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 CSR */}
      <section className='sec' id='csr'>
        <div className='wrap'>
          <SectionHead
            eyebrow='Corporate responsibility'
            accent
            title={
              <>
                Building responsibly.{' '}
                <span className='it'>Growing sustainably.</span>
              </>
            }
            lead='Commitments on energy, water and waste, alongside the people and communities around our plants.'
          />
          <div className='csr-grid' data-stagger>
            {CSR.map((c, i) => (
              <article className='csr-item' key={c.title}>
                <CsrIcon kind={c.icon} />
                <div>
                  <p className='idx' style={{ marginBottom: 12 }}>
                    0{i + 1}
                  </p>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 44 }} data-fade>
            <Btn to='/csr-esg'>CSR &amp; ESG</Btn>
          </p>
        </div>
      </section>

      <CTA />
    </div>
  );
}
