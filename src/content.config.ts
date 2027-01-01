import { defineCollection, reference, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const servicos = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/servicos' }),
	schema: ({ image }) =>
		z.object({
			seoTitle: z.string().max(60),
			description: z.string().max(160),
			h1: z.string(),
			resumo: z.string(),
			ordem: z.number(),
			destaqueHome: z.boolean(),
			imagem: image().optional(),
			imagemAlt: z.string().optional(),
			galeria: z.array(z.object({ imagem: image(), imagemAlt: z.string() })).optional(),
			faq: z
				.array(
					z.object({
						pergunta: z.string(),
						resposta: z.string(),
					}),
				)
				.optional(),
		}),
});

const cidades = defineCollection({
	loader: file('src/data/cidades.json'),
	schema: ({ image }) =>
		z.object({
			id: z.string(),
			nome: z.string(),
			uf: z.string(),
			sede: z.boolean(),
			bairros: z.array(z.string()).optional(),
			altFoto: z.string().optional(),
			/** true = gera /desentupidora-<id>/ (lista de bairros opcional) */
			pagina: z.boolean().optional(),
			tempoChegada: z.string().optional(),
			problemasComuns: z.array(z.string()).optional(),
			foto: image().optional(),
			/** Meta description própria (diferencial local); padrão do template se ausente */
			metaDescription: z.string().max(160).optional(),
			/** Parágrafos de abertura exclusivos da cidade */
			introLocal: z.array(z.string()).optional(),
			/** Blocos de contexto local verificável (título + texto) */
			contextoLocal: z
				.array(z.object({ titulo: z.string(), texto: z.string() }))
				.optional(),
			/** Perguntas frequentes próprias da cidade */
			faqLocal: z
				.array(z.object({ pergunta: z.string(), resposta: z.string() }))
				.optional(),
		}),
});

const faq = defineCollection({
	loader: file('src/data/faq.json'),
	schema: z.object({
		id: z.string(),
		pergunta: z.string(),
		resposta: z.string(),
		ordem: z.number(),
	}),
});

const blog = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/blog' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// 38 + sufixo " | Desentupidora Remax" (22) = title final de até 60.
			seoTitle: z.string().max(38),
			description: z.string().min(140).max(155),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			imagem: image(),
			imagemAlt: z.string(),
			servicoRelacionado: reference('servicos'),
			faq: z
				.array(
					z.object({
						pergunta: z.string(),
						resposta: z.string(),
					}),
				)
				.optional(),
		}),
});

export const collections = { servicos, cidades, faq, blog };
