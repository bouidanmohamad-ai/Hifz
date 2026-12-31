/* Huffaz notifications: turns a message from our database into real phone notifications (Web Push, RFC 8291 + VAPID).
   It keeps nothing and holds no password: the database sends the keys with each message. */
const crypto = require('crypto');

const b64u = (b) => Buffer.from(b).toString('base64url');
const un64 = (s) => Buffer.from(String(s || ''), 'base64url');
const HOSTS = [/^fcm\.googleapis\.com$/, /^(.+\.)?push\.apple\.com$/, /^(.+\.)?push\.services\.mozilla\.com$/, /^(.+\.)?notify\.windows\.com$/];
function goodEndpoint(u) {   // only the real notification services of Google, Apple, Mozilla and Microsoft
  try { const x = new URL(u); return x.protocol === 'https:' && !x.port && !x.username && HOSTS.some((h) => h.test(x.hostname)); } catch (e) { return false; }
}
const hkdf = (salt, ikm, info, len) => Buffer.from(crypto.hkdfSync('sha256', ikm, salt, info, len));

function encrypt(text, p256dh, auth) {
  const ua = un64(p256dh), secret = un64(auth);
  if (ua.length !== 65 || secret.length !== 16) throw new Error('bad keys');
  const ec = crypto.createECDH('prime256v1'), mine = ec.generateKeys(), shared = ec.computeSecret(ua);
  const ikm = hkdf(secret, shared, Buffer.concat([Buffer.from('WebPush: info\0'), ua, mine]), 32);
  const salt = crypto.randomBytes(16);
  const key = hkdf(salt, ikm, Buffer.from('Content-Encoding: aes128gcm\0'), 16);
  const nonce = hkdf(salt, ikm, Buffer.from('Content-Encoding: nonce\0'), 12);
  const c = crypto.createCipheriv('aes-128-gcm', key, nonce);
  const body = Buffer.concat([c.update(Buffer.concat([Buffer.from(text, 'utf8'), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const rs = Buffer.alloc(4); rs.writeUInt32BE(4096);
  return Buffer.concat([salt, rs, Buffer.from([mine.length]), mine, body]);
}

function vapid(endpoint, pub, priv) {
  const p = un64(pub);
  if (p.length !== 65) throw new Error('bad site key');
  const key = crypto.createPrivateKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', d: priv, x: b64u(p.subarray(1, 33)), y: b64u(p.subarray(33)) } });
  const head = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const claims = b64u(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'mailto:contact@hifzreview.com' }));
  const sig = crypto.sign('sha256', Buffer.from(head + '.' + claims), { key, dsaEncoding: 'ieee-p1363' });
  return `vapid t=${head}.${claims}.${b64u(sig)}, k=${pub}`;
}

async function sendOne(it, pub, priv) {
  if (!goodEndpoint(it.endpoint)) return { id: it.id, status: 0 };
  try {
    const r = await fetch(it.endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(7000),
      headers: { Authorization: vapid(it.endpoint, pub, priv), 'Content-Type': 'application/octet-stream', 'Content-Encoding': 'aes128gcm', TTL: '86400', Urgency: 'high' },
      body: encrypt(JSON.stringify(it.payload || {}).slice(0, 3000), it.p256dh, it.auth),
    });
    return { id: it.id, status: r.status };
  } catch (e) { return { id: it.id, status: 0 }; }
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(200).json({ huffaz_push: 'ready' });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  if (!b.pub || !b.priv || !Array.isArray(b.items) || b.items.length > 100) return res.status(400).json({ error: 'bad request' });
  const out = await Promise.all(b.items.map((it) => sendOne(it || {}, b.pub, b.priv)));
  const gone = out.filter((x) => x.status === 404 || x.status === 410).map((x) => x.id);   // phones that removed Huffaz: the database forgets them
  return res.status(200).json({ huffaz_push: { sent: out.filter((x) => x.status >= 200 && x.status < 300).length, gone, statuses: out.map((x) => x.status) } });
};
module.exports.encrypt = encrypt; module.exports.vapid = vapid; module.exports.goodEndpoint = goodEndpoint;
