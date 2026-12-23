// Sends the website forms (contact pages and Weftora support) to hello@grownest.pro through Resend.
// Vercel runs this file as a serverless function. It needs one environment variable: RESEND_API_KEY.
const TO = 'hello@grownest.pro';
const FROM = 'Grow Nest <hello@grownest.pro>';
const SITE = 'https://www.grownest.pro';
const MAX_FILE = 3 * 1024 * 1024;

const SUBJECTS = {
  es: 'Nueva solicitud desde grownest.pro',
  en: 'New enquiry from grownest.pro (EN)',
  support: 'Weftora theme support',
};
// Only these fields are read; anything else in the request is ignored.
const FIELDS = {
  contact: { nombre: 'Name', email: 'Email', whatsapp: 'WhatsApp', web: 'Store website', servicios: 'Services', mensaje: 'Message', pagina: 'Page' },
  support: { first_name: 'First name', last_name: 'Last name', email: 'Email', store_url: 'Store URL', preset: 'Weftora preset', subject: 'Subject', problem: 'Problem' },
};
const REQUIRED = { contact: ['nombre', 'email', 'mensaje'], support: ['first_name', 'last_name', 'email', 'store_url', 'subject', 'problem'] };
const FILE_TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'application/pdf': 'pdf' };

const text = (v, max) => (typeof v === 'string' ? v.replace(/\0/g, '').trim().slice(0, max) : '');
const oneLine = (v) => v.replace(/[\r\n\t]+/g, ' ');
const esc = (v) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const isEmail = (v) => v.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(v);

function allowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // forms sent without JavaScript may leave it out
  try {
    const host = new URL(origin).host;
    return host === req.headers.host || host === 'grownest.pro' || host === 'www.grownest.pro';
  } catch (_) {
    return false;
  }
}

async function send(message) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'User-Agent': 'grownest-website/1.0' },
    body: JSON.stringify(message),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const AUTO_REPLY = [
  'Thank you for contacting Weftora support.',
  'We have received your request and will send a first reply within two business days (Monday to Friday).',
  `Meanwhile, the Weftora documentation is at ${SITE}/weftora/`,
  'Grow Nest',
].join('\n\n');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }
  if (!allowedOrigin(req)) return res.status(403).json({ ok: false, error: 'origin' });

  let body;
  try {
    body = req.body;
  } catch (_) {
    body = null;
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'body' });

  const kind = body.form === 'support' ? 'support' : 'contact';
  // A plain form post (no JavaScript) gets a page back instead of JSON.
  const plain = !String(req.headers['content-type'] || '').includes('application/json');
  const done = () => (plain && kind === 'support' ? res.redirect(303, '/weftora/support/thanks/') : res.status(200).json({ ok: true }));

  // Hidden field that only bots fill: answer as if it worked, send nothing.
  if (text(body._honey, 100)) return done();

  const data = {};
  for (const name of Object.keys(FIELDS[kind])) data[name] = text(body[name], name === 'mensaje' || name === 'problem' ? 8000 : 300);
  for (const name of REQUIRED[kind]) if (!data[name]) return res.status(422).json({ ok: false, error: 'required', field: name });
  if (!isEmail(data.email)) return res.status(422).json({ ok: false, error: 'email', field: 'email' });

  const attachments = [];
  if (kind === 'support' && body.file && typeof body.file === 'object') {
    const ext = FILE_TYPES[body.file.type];
    const content = typeof body.file.content === 'string' ? body.file.content : '';
    if (!ext || !/^[A-Za-z0-9+/]+={0,2}$/.test(content)) return res.status(422).json({ ok: false, error: 'file', field: 'attachment' });
    if (content.length * 0.75 > MAX_FILE) return res.status(413).json({ ok: false, error: 'size', field: 'attachment' });
    const base = text(body.file.name, 80).replace(/\.[^.]*$/, '').replace(/[^\w .-]+/g, '_') || 'file';
    attachments.push({ filename: `${base}.${ext}`, content });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set');
    return res.status(503).json({ ok: false, error: 'setup' });
  }

  const rows = Object.entries(FIELDS[kind]).filter(([name]) => data[name]);
  const lang = data.pagina && data.pagina.startsWith('/en/') ? 'en' : 'es';
  const who = kind === 'support' ? `${data.first_name} ${data.last_name}` : data.nombre;
  const subject = oneLine(kind === 'support' ? `${SUBJECTS.support}: ${data.subject}` : `${SUBJECTS[lang]}: ${who}`).slice(0, 200);
  const message = {
    from: FROM,
    to: [TO],
    reply_to: data.email,
    subject,
    text: rows.map(([name, label]) => `${label}: ${data[name]}`).join('\n\n'),
    html: `<table cellpadding="8" style="border-collapse:collapse;font:15px/1.5 Arial,sans-serif">${rows
      .map(([name, label]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd;white-space:nowrap">${label}</th><td style="border-bottom:1px solid #ddd">${esc(data[name]).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table>`,
  };
  if (attachments.length) message.attachments = attachments;

  try {
    await send(message);
  } catch (err) {
    console.error(err.message);
    return res.status(502).json({ ok: false, error: 'send' });
  }
  if (kind === 'support') {
    // Fixed text only, so the form can't be used to send someone else's words. A failure here doesn't fail the request.
    await send({ from: FROM, to: [data.email], reply_to: TO, subject: 'We have your Weftora support request', text: AUTO_REPLY }).catch((err) => console.error('Auto-reply:', err.message));
  }
  return done();
};
