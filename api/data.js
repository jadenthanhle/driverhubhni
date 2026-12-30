const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PASSWORD = process.env.ADMIN_PASSWORD || '02112020';

async function redis(cmd) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || r.status);
  return j.result;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const ready = URL_ && TOKEN;
  try {
    if (req.method === 'POST') {
      const { password, data } = req.body || {};
      if (password !== PASSWORD) return res.status(401).json({ error: 'Sai mật khẩu' });
      if (data) {
        if (!ready) throw new Error('Chưa kết nối Redis trên Vercel nên chưa lưu được');
        await redis(['SET', 'driverhub3', JSON.stringify(data)]);
      }
      return res.json({ ok: true });
    }
    const raw = ready ? await redis(['GET', 'driverhub3']) : null;
    res.json({ data: raw ? JSON.parse(raw) : null });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
