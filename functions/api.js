// Edge-compatible handlers: adapt this module to your provider's fetch signature.
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (context.request.method === 'GET' && url.pathname.endsWith('/challenge')) {
    return json({ id: crypto.randomUUID(), type: 'slider', expiresIn: 120, difficulty: 'standard' });
  }
  if (context.request.method === 'POST' && url.pathname.endsWith('/verify')) {
    const payload = await context.request.json().catch(() => ({}));
    const valid = Boolean(payload.challengeId && payload.answer);
    return json({ success: valid, score: valid ? 0.96 : 0.08, action: valid ? 'allow' : 'retry' }, valid ? 200 : 400);
  }
  return json({ error: 'Not found' }, 404);
}
