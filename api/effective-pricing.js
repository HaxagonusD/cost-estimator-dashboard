export default async function handler(req, res) {
  const { permaslug } = req.query;
  if (!permaslug) {
    return res.status(400).json({ error: 'permaslug required' });
  }

  const upstream = `https://openrouter.ai/api/frontend/stats/effective-pricing?permaslug=${encodeURIComponent(permaslug)}`;
  const response = await fetch(upstream);
  const data = await response.json();

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(response.status).json(data);
}
