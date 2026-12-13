import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import { COUNTRIES, DIAL, DOSAGE } from '../data/content';
import { usePage } from '../lib/page';
import { gsap, reducedMotion } from '../lib/motion';
import { Split } from '../components/Split';
import { Arrow, Btn, Eyebrow, TLink } from '../components/ui';

const MAX_FILE = 3 * 1024 * 1024;
const TOPICS: Record<string, string> = {
  profile: 'Please send me the Swiss Garniers company profile.',
  quality: 'Please share your current quality documentation, certificates and approvals.',
  regulatory: 'I would like to discuss dossier availability for a product and market.',
  csr: 'Please share information on your CSR and sustainability programmes.',
  media: 'Media enquiry: ',
  visit: 'I would like to arrange a facility visit or audit.',
};
const req = (m = 'This field is required.') => z.string().trim().min(1, m);
const steps = [
  z.object({ etype: req(), name: req().max(120), company: req().max(160), email: z.string().trim().email('Enter a valid business email.'), cc: req(), phone: z.string().trim().regex(/^[\d\s-]{6,15}$/, 'Enter a valid phone number.'), country: req('Select a country.'), btype: req('Select a business type.') }),
  z.object({ service: req(), category: req('Select a product category.'), form: req('Select a dosage form.'), requirement: z.string().max(300).optional() }),
  z.object({ message: z.string().max(4000).optional(), consent: z.literal(true, { errorMap: () => ({ message: 'Please confirm to continue.' }) }) }),
];
type Data = Record<string, string | boolean>;
const INITIAL: Data = { etype: 'Domestic', name: '', company: '', email: '', cc: '+91', phone: '', country: 'India', btype: '', service: 'CMO', category: '', form: '', requirement: '', message: '', consent: false, website: '' };

function Field({ id, label, error, children, full }: { id: string; label: string; error?: string; children: React.ReactNode; full?: boolean }) {
  return <div className={`fld${full ? ' full' : ''}${error ? ' bad' : ''}`}><label htmlFor={id}>{label}</label>{children}<span className="err" id={`${id}-err`} role={error ? 'alert' : undefined}>{error}</span></div>;
}
const toBase64 = (f: File) => new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });

export default function Contact() {
  const ref = usePage('/contact');
  const [params] = useSearchParams();
  const [d, setD] = useState<Data>(() => ({ ...INITIAL, message: TOPICS[params.get('topic') ?? ''] ?? '' }));
  const [step, setStep] = useState(0);
  const [err, setErr] = useState<Record<string, string>>({});
  const [file, setFile] = useState<File | null>(null);
  const [over, setOver] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const setsRef = useRef<HTMLDivElement>(null);

  useEffect(() => { const t = params.get('topic'); if (t && TOPICS[t]) setD(x => ({ ...x, message: TOPICS[t] })); }, [params]);
  useEffect(() => {
    if (reducedMotion() || !setsRef.current) return;
    gsap.from(setsRef.current, { y: 18, autoAlpha: 0, duration: 0.6, ease: 'power3.out' });
    (setsRef.current.querySelector('input:not([type=radio]),select,textarea') as HTMLElement | null)?.focus({ preventScroll: true });
  }, [step]);

  const set = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const v = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setD(x => {
      const n = { ...x, [k]: v };
      if (k === 'country' && DIAL[v as string]) n.cc = DIAL[v as string];
      if (k === 'etype' && v === 'Domestic') { n.country = 'India'; n.cc = '+91'; }
      return n;
    });
    if (err[k]) setErr(({ [k]: _, ...rest }) => rest);
  };
  const validate = () => {
    const r = steps[step].safeParse(d);
    if (r.success) { setErr({}); return true; }
    const e: Record<string, string> = {};
    r.error.issues.forEach(i => { const k = String(i.path[0]); if (!e[k]) e[k] = i.message; });
    setErr(e);
    const first = Object.keys(e)[0]; (formRef.current?.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
    return false;
  };
  const pickFile = (f?: File | null) => {
    if (!f) return;
    if (f.size > MAX_FILE) { setErr(x => ({ ...x, file: 'Please attach a file smaller than 3 MB.' })); return; }
    if (!/\.(pdf|docx?)$/i.test(f.name)) { setErr(x => ({ ...x, file: 'Please attach a PDF or Word document.' })); return; }
    setErr(({ file: _, ...rest }) => rest); setFile(f);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (step < steps.length - 1) { setStep(step + 1); return; }
    if (d.website) { setStatus('done'); return; } // honeypot
    setStatus('sending');
    try {
      if (import.meta.env.VITE_DEMO_FORM !== 'true') {
        const body = { ...d, attachment: file ? { name: file.name, type: file.type, content: await toBase64(file) } : null, page: location.href };
        const res = await fetch((import.meta.env.VITE_ENQUIRY_ENDPOINT as string) || '/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (!res.ok) throw new Error(String(res.status));
      }
      setStatus('done');
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: 'enquiry_submit', service: d.service, enquiry_type: d.etype });
    } catch { setStatus('error'); }
  };

  const seg = (name: string, opts: string[], legend: string) => (
    <fieldset className="fld full" style={{ border: 0, padding: 0, margin: '0 0 28px' }}><legend>{legend}</legend><div className="seg">{opts.map(o => <label key={o}><input type="radio" name={name} value={o} checked={d[name] === o} onChange={set(name)} /><span>{o}</span></label>)}</div></fieldset>
  );
  const a = (k: string) => ({ id: `f-${k}`, name: k, 'aria-invalid': !!err[k] || undefined, 'aria-describedby': err[k] ? `f-${k}-err` : undefined });

  return (
    <div ref={ref}>
      <section className="phero" style={{ minHeight: 'auto', paddingBottom: 56 }}>
        <div className="techgrid" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><TLink to="/">Home</TLink><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
          <Eyebrow accent>Business enquiry</Eyebrow>
          <Split as="h1" className="d-xl">Start a <span className="it g">conversation.</span></Split>
        </div>
      </section>
      <section className="light sec" style={{ paddingTop: 60 }}>
        <div className="wrap enq">
          <aside className="enq-side">
            <p className="lead" data-fade>Tell us about your product and requirement. The right team, domestic, export or corporate, will respond within two business days.</p>
            <div className="offices" data-stagger>
              <div><b>Domestic business</b><span>Third-party manufacturing, loan licensing and CDMO for Indian brands.</span></div>
              <div><b>International business</b><span>Export manufacturing, dossiers and registrations.</span></div>
              <div><b>Corporate</b><span>Media, CSR, careers and general enquiries.</span></div>
              <div><b>Our plants</b><span>Mehatpur, Himachal Pradesh · Mamring and Sikkim</span></div>
            </div>
          </aside>
          <div className="enq-form">
            {status === 'done' ? (
              <div className="done-box on" role="status">
                <p className="eyebrow" style={{ color: 'var(--green-d)' }}>Enquiry received</p>
                <h2 className="d-l" style={{ margin: '20px 0' }}>Thank you. <span className="it">We&rsquo;ll be in touch.</span></h2>
                <p className="lead">{String(d.name)}, your {String(d.service)} enquiry for {String(d.company)} has been sent to our {String(d.etype).toLowerCase()} team. A confirmation will follow at {String(d.email)}.</p>
                <p style={{ marginTop: 30 }}><Btn to="/">Back to home</Btn></p>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={submit} aria-label="Business enquiry form">
                <ol className="steps" aria-label={`Step ${step + 1} of 3`}>{['01 · YOU', '02 · REQUIREMENT', '03 · DETAILS'].map((s, i) => <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>{s}</li>)}</ol>
                <div className="hp" aria-hidden="true"><label htmlFor="f-website">Website</label><input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={String(d.website)} onChange={set('website')} /></div>
                <div ref={setsRef} key={step}>
                  {step === 0 && <>
                    {seg('etype', ['Domestic', 'Export', 'General corporate'], 'Enquiry type')}
                    <div className="fgrid">
                      <Field id="f-name" label="Name *" error={err.name}><input {...a('name')} autoComplete="name" value={String(d.name)} onChange={set('name')} /></Field>
                      <Field id="f-company" label="Company name *" error={err.company}><input {...a('company')} autoComplete="organization" value={String(d.company)} onChange={set('company')} /></Field>
                      <Field id="f-email" label="Business email *" error={err.email}><input {...a('email')} type="email" autoComplete="email" value={String(d.email)} onChange={set('email')} /></Field>
                      <Field id="f-phone" label="Phone *" error={err.phone}><div className="phone"><select aria-label="Country code" name="cc" value={String(d.cc)} onChange={set('cc')}>{[...new Set(Object.values(DIAL))].map(c => <option key={c} value={c}>{c}</option>)}</select><input {...a('phone')} type="tel" inputMode="tel" autoComplete="tel-national" value={String(d.phone)} onChange={set('phone')} /></div></Field>
                      <Field id="f-country" label="Country *" error={err.country}><select {...a('country')} value={String(d.country)} onChange={set('country')}><option value="">Select</option>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</select></Field>
                      <Field id="f-btype" label="Business type *" error={err.btype}><select {...a('btype')} value={String(d.btype)} onChange={set('btype')}><option value="">Select</option>{['Pharmaceutical company', 'Nutraceutical / wellness brand', 'Distributor / importer', 'Licence holder', 'Healthcare institution', 'Media', 'Other'].map(c => <option key={c}>{c}</option>)}</select></Field>
                    </div>
                  </>}
                  {step === 1 && <>
                    {seg('service', ['CMO', 'CDMO', 'Loan Licensing', 'R&D', 'Other'], 'Interested service *')}
                    <div className="fgrid">
                      <Field id="f-category" label="Product category *" error={err.category}><select {...a('category')} value={String(d.category)} onChange={set('category')}><option value="">Select</option><option>Pharmaceutical</option><option>Nutraceutical</option><option>Both</option></select></Field>
                      <Field id="f-form" label="Dosage form *" error={err.form}><select {...a('form')} value={String(d.form)} onChange={set('form')}><option value="">Select</option>{DOSAGE.map(x => <option key={x.key}>{x.title}</option>)}<option>Not sure yet</option></select></Field>
                      <Field id="f-requirement" label="Expected manufacturing requirement" error={err.requirement} full><input {...a('requirement')} placeholder="e.g. 2 million tablets per quarter" value={String(d.requirement)} onChange={set('requirement')} /></Field>
                    </div>
                  </>}
                  {step === 2 && <div className="fgrid">
                    <Field id="f-message" label="Additional message" error={err.message} full><textarea {...a('message')} placeholder="Product, target markets, timelines" value={String(d.message)} onChange={set('message')} /></Field>
                    <div className="fld full"><span className="flabel">Specification document (optional)</span>
                      <label className={`drop${over ? ' over' : ''}`} htmlFor="f-file" onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); pickFile(e.dataTransfer.files[0]); }}>
                        {file ? `${file.name} · ${(file.size / 1024).toFixed(0)} KB` : 'Drop a PDF or Word document here, or click to choose. Max 3 MB.'}
                      </label>
                      <input id="f-file" type="file" accept=".pdf,.doc,.docx" className="sr" onChange={e => pickFile(e.target.files?.[0])} />
                      <span className="err" role={err.file ? 'alert' : undefined}>{err.file}</span>
                    </div>
                    <div className={`fld full consent${err.consent ? ' bad' : ''}`}><input type="checkbox" id="f-consent" name="consent" checked={!!d.consent} onChange={set('consent')} aria-invalid={!!err.consent || undefined} /><label htmlFor="f-consent">I agree that Swiss Garniers may use these details to respond to my enquiry.</label><span className="err" role={err.consent ? 'alert' : undefined}>{err.consent}</span></div>
                  </div>}
                </div>
                {status === 'error' && <p className="form-msg err" role="alert">We couldn&rsquo;t send your enquiry. Please try again in a moment.</p>}
                <div className="fnav">
                  {step > 0 ? <button type="button" className="btn ghost" onClick={() => setStep(step - 1)}>← Back</button> : <span />}
                  <button type="submit" className="btn pri" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : step === steps.length - 1 ? 'Submit enquiry' : 'Continue'} <Arrow /></button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
