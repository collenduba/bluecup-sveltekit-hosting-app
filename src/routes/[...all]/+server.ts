import { PUBLIC_CONVEX_SITE_URL } from '$env/static/public';

const handler = async ({ request, url }: { request: Request; url: URL }) => {
	const nextUrl = `${PUBLIC_CONVEX_SITE_URL}${url.pathname}${url.search}`;
	// Use a more reliable way to log if console.log is failing us
	try {
		const headers = new Headers(request.headers);
		headers.delete('host');
		headers.delete('connection');

		const response = await fetch(nextUrl, {
			method: request.method,
			body: ['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)
				? await request.clone().arrayBuffer()
				: undefined,
			headers,
			redirect: 'manual'
		});

		const responseHeaders = new Headers(response.headers);
		responseHeaders.delete('content-encoding');
		responseHeaders.delete('content-length');

		return new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers: responseHeaders
		});
	} catch (error) {
		return new Response(JSON.stringify({ error: 'Proxy failed', details: String(error) }), {
			status: 500,
			headers: { 'content-type': 'application/json' }
		});
	}
};

export const GET = handler;
export const POST = handler;
