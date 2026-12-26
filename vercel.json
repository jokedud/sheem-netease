const TARGET = 'https://rezenonance.onrender.com/c';

const CORS = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'GET, OPTIONS',
	'Access-Control-Allow-Headers': '*',
};

export default {
	async fetch(request) {
		if (request.method === 'OPTIONS') {
			return new Response(null, { status: 204, headers: CORS });
		}

		const url = new URL(request.url);
		const upstreamUrl = `${TARGET}${url.pathname}${url.search}`;

		try {
			const upstream = await fetch(upstreamUrl);
			const headers = new Headers(CORS);
			headers.set('Content-Type', upstream.headers.get('content-type') || 'application/json');

			return new Response(upstream.body, {
				status: upstream.status,
				headers,
			});
		} catch {
			return new Response(JSON.stringify({ error: 'Upstream failed' }), {
				status: 502,
				headers: { ...CORS, 'Content-Type': 'application/json' },
			});
		}
	},
};
