const TARGET = 'https://rezenonance.onrender.com/c';

export default async function handler(req, res) {
	res.setHeader('Access-Control-Allow-Origin', '*');
	res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', '*');

	if (req.method === 'OPTIONS') {
		return res.status(204).end();
	}

	try {
		const upstream = await fetch(`${TARGET}${req.url}`);
		const contentType = upstream.headers.get('content-type') || 'application/json';
		const body = Buffer.from(await upstream.arrayBuffer());

		res.setHeader('Content-Type', contentType);
		return res.status(upstream.status).send(body);
	} catch {
		return res.status(502).json({ error: 'Upstream failed' });
	}
}
