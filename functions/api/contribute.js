// Saves submissions from /contribute to the "herriman-history" D1 database. Nothing here is ever shown publicly.
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const clean = (v, n) => String(v ?? '').trim().slice(0, n);

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'The form isn’t available right now. Please try again later.' }, 503);
  if (Number(request.headers.get('content-length') || 0) > 1900000) return json({ error: 'That picture is too large.' }, 413);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'That didn’t come through correctly.' }, 400); }
  if (b.website) return json({ ok: true }); // filled in by a bot
  const story = clean(b.story, 8000), name = clean(b.name, 120), email = clean(b.email, 200);
  if (!story || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.ok !== true) return json({ error: 'Please fill in your name, email, and story, and check the permission box.' }, 400);
  const photo = typeof b.photo === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.photo) && b.photo.length <= 1500000 ? b.photo : null;

  // A few submissions per person per day. Only a salted one-day hash of the address is kept.
  const day = new Date().toISOString().slice(0, 10);
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(day + '|herriman|' + (request.headers.get('cf-connecting-ip') || '')));
  const who = [...new Uint8Array(raw)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
  try {
    const seen = await env.DB.prepare('SELECT COUNT(*) AS n FROM contributions WHERE who = ?').bind(who).first();
    if (seen && seen.n >= 8) return json({ error: 'That’s a lot for one day! Please send the rest tomorrow.' }, 429);
    await env.DB.prepare('INSERT INTO contributions (created_at, kind, story, name, email, credit, file_name, photo, who) VALUES (?,?,?,?,?,?,?,?,?)')
      .bind(new Date().toISOString(), clean(b.kind, 60), story, name, email, clean(b.credit, 200), clean(b.file, 200), photo, who).run();
    return json({ ok: true });
  } catch (e) {
    console.error('contribute', e);
    return json({ error: 'It didn’t go through. Please try again in a few minutes.' }, 500);
  }
}
