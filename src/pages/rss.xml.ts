import { getCollection } from 'astro:content';
import { site } from '../config/site';

// RSS manual, sem dependência nova: o build estático gera /rss.xml.
function escapeXml(texto: string): string {
	return texto
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export async function GET() {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	const siteUrl = site.url.replace(/\/$/, '');

	const items = posts
		.map((post) => {
			const url = `${siteUrl}/blog/${post.id}/`;
			return [
				'\t\t<item>',
				`\t\t\t<title>${escapeXml(post.data.title)}</title>`,
				`\t\t\t<link>${url}</link>`,
				`\t\t\t<guid isPermaLink="true">${url}</guid>`,
				`\t\t\t<description>${escapeXml(post.data.description)}</description>`,
				`\t\t\t<pubDate>${post.data.pubDate.toUTCString()}</pubDate>`,
				'\t\t</item>',
			].join('\n');
		})
		.join('\n');

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0">',
		'\t<channel>',
		`\t\t<title>${escapeXml(site.nome)} — Blog</title>`,
		`\t\t<link>${siteUrl}/blog/</link>`,
		'\t\t<description>Guias práticos de desentupimento e manutenção da Desentupidora Remax, de Registro/SP e do Vale do Ribeira.</description>',
		'\t\t<language>pt-BR</language>',
		items,
		'\t</channel>',
		'</rss>',
		'',
	].join('\n');

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
	});
}
