/**
 * Enquiry endpoint (Vercel serverless function, Node runtime).
 * Sends the enquiry to the right team via Resend (https://resend.com) and an acknowledgement to the sender.
 *
 * Environment variables:
 *   RESEND_API_KEY            Resend API key
 *   ENQUIRY_FROM              Verified sender, e.g. "Swiss Garniers <enquiries@swissgarnier.com>"
 *   ENQUIRY_TO_DOMESTIC       Inbox for domestic enquiries
 *   ENQUIRY_TO_EXPORT         Inbox for export enquiries
 *   ENQUIRY_TO_CORPORATE      Inbox for general corporate enquiries
 */
type Body = Record<string, unknown> & { attachment?: { name: string; type: string; content: string } | null };
type Req = { method?: string; body: Body | string };
type Res = { status(c: number): Res; json(b: unknown): void; setHeader(k: string, v: string): void };

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const FIELDS: [string, string][] = [['etype', 'Enquiry type'], ['name', 'Name'], ['company', 'Company'], ['email', 'Email'], ['phone', 'Phone'], ['country', 'Country'], ['btype', 'Business type'], ['service', 'Service'], ['category', 'Product category'], ['form', 'Dosage form'], ['requirement', 'Requirement'], ['message', 'Message'], ['page', 'Submitted from']];

async function send(payload: Record<string, unknown>) {
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  const b: Body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  if (b.website) return res.status(200).json({ ok: true }); // honeypot
  const email = String(b.email ?? '');
  if (!b.name || !b.company || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || b.consent !== true) return res.status(400).json({ error: 'Invalid enquiry' });
  const to = b.etype === 'Export' ? process.env.ENQUIRY_TO_EXPORT : b.etype === 'Domestic' ? process.env.ENQUIRY_TO_DOMESTIC : process.env.ENQUIRY_TO_CORPORATE;
  if (!to || !process.env.RESEND_API_KEY || !process.env.ENQUIRY_FROM) return res.status(500).json({ error: 'Enquiry routing is not configured' });
  const rows = FIELDS.filter(([k]) => b[k]).map(([k, l]) => `<tr><td style="padding:6px 12px 6px 0;color:#55578A">${l}</td><td style="padding:6px 0">${esc(k === 'phone' ? `${b.cc} ${b.phone}` : b[k])}</td></tr>`).join('');
  try {
    await send({ from: process.env.ENQUIRY_FROM, to: to.split(','), reply_to: email, subject: `New ${esc(b.service)} enquiry · ${esc(b.company)} (${esc(b.country)})`, html: `<h2>New business enquiry</h2><table>${rows}</table>`,
      attachments: b.attachment ? [{ filename: b.attachment.name, content: b.attachment.content }] : undefined });
    await send({ from: process.env.ENQUIRY_FROM, to: [email], subject: 'We have received your enquiry · Swiss Garniers', html: `<p>Dear ${esc(b.name)},</p><p>Thank you for contacting Swiss Garniers. Your ${esc(b.service)} enquiry has reached our ${esc(String(b.etype).toLowerCase())} team, who will reply within two business days.</p><p>Swiss Garniers Group of Companies</p>` });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'Could not send enquiry' });
  }
}
