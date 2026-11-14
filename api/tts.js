export default async function handler(req, res) {
  const { text = '', lang = 'hi' } = req.query;
  if (!text) {
    return res.status(400).send('Missing text parameter');
  }

  const cleanText = String(text).slice(0, 200);
  const targetUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(cleanText)}&tl=${lang}&client=tw-ob`;

  try {
    const upstreamRes = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Referer': 'https://translate.google.com/'
      }
    });

    if (!upstreamRes.ok) {
      return res.status(upstreamRes.status).send('Upstream error');
    }

    const audioBuffer = await upstreamRes.arrayBuffer();

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(Buffer.from(audioBuffer));
  } catch (err) {
    return res.status(500).send(err.message);
  }
}
