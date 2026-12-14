// 410 Gone para URLs de spam legado (parasite SEO do WordPress antigo).
//
// A cobertura do Search Console (14/12/2026) mostrou ~1,84 milhão de URLs
// não indexadas, quase todas nos padrões abaixo. Os caminhos /item/… e
// /shop/… já respondem 410 (regra fora do repositório, na Vercel), mas as
// variantes com query string (/?item/…, /?cate-…, /?shop/…) caíam na home
// com 200, gerando ~1,6 milhão de URLs rastreadas e descartadas.
//
// O vercel.json não resolve: redirects só aceitam status 3xx. Por isso este
// Routing Middleware mínimo da Vercel, que roda antes do cache.
//
// Padrões ancorados nas amostras do GSC — nada além disso é bloqueado:
// query string começando com item/, shop/ ou cate-<número>, e caminhos
// /item, /shop e /cate-<número>. Parâmetros legítimos (utm_*, gclid,
// fbclid etc.) não casam com nenhum padrão e seguem normais.

const SPAM_QUERY = /^(?:item\/|shop\/|cate-\d)/;
const SPAM_PATH = /^\/(?:item|shop)(?:\/|$)|^\/cate-\d/;

export default function middleware(request) {
	const url = new URL(request.url);

	let query = url.search.replace(/^\?/, '');
	try {
		query = decodeURIComponent(query);
	} catch {
		// Query malformada: usa o valor bruto mesmo.
	}

	if (SPAM_QUERY.test(query) || SPAM_PATH.test(url.pathname)) {
		return new Response('410 Gone\n', {
			status: 410,
			headers: {
				'content-type': 'text/plain; charset=utf-8',
				'x-robots-tag': 'noindex',
				'cache-control': 'public, max-age=3600',
			},
		});
	}

	// Sem retorno: a requisição segue para o site normalmente.
}

export const config = {
	// Não roda em assets estáticos; roda nas páginas (onde a query de spam cai).
	matcher: ['/((?!_astro/|favicon\\.ico|robots\\.txt|sitemap|rss\\.xml|og-default|apple-touch-icon).*)'],
};
