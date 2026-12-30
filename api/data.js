import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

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

const hash = (pw, salt) => scryptSync(String(pw), salt, 32).toString('hex');

// Mật khẩu đã đổi được lưu (dạng mã hóa) trong Redis; chưa đổi thì dùng mật khẩu gốc
async function checkPassword(pw) {
  if (typeof pw !== 'string') return false;
  const saved = URL_ && TOKEN ? await redis(['GET', 'driverhub_pw']) : null;
  if (!saved) return pw === PASSWORD;
  const [salt, h] = saved.split(':');
  return timingSafeEqual(Buffer.from(hash(pw, salt)), Buffer.from(h));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const ready = URL_ && TOKEN;
  try {
    if (req.method === 'POST') {
      const { password, data, newPassword } = req.body || {};
      if (!(await checkPassword(password))) return res.status(401).json({ error: 'Sai mật khẩu' });
      if (newPassword !== undefined) {
        if (!ready) throw new Error('Chưa kết nối Redis nên chưa đổi được mật khẩu');
        if (typeof newPassword !== 'string' || newPassword.length < 6)
          return res.status(400).json({ error: 'Mật khẩu mới cần ít nhất 6 ký tự' });
        const salt = randomBytes(16).toString('hex');
        await redis(['SET', 'driverhub_pw', `${salt}:${hash(newPassword, salt)}`]);
      }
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
