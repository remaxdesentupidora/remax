export const site = {
	nome: 'Desentupidora Remax',
	telefone: '(13) 99620-2540',
	telefoneE164: '+5513996202540',
	whatsappUrl:
		'https://wa.me/5513996202540?text=' +
		encodeURIComponent('Olá! Preciso de um orçamento de desentupimento.'),
	atendimento24h: true,
	/** Placeholder — não inventar; ocultar bloco se null */
	anosNoMercado: null as number | null,
	/** Placeholder — não inventar; ocultar bloco se null */
	clientesAtendidos: null as number | null,
	url: 'https://desentupidoraremax.com.br',
	email: null as string | null,
	/** Cidade-sede confirmada no site; endereço completo ainda não confirmado — não inventar */
	cidadeSede: 'Registro',
	ufSede: 'SP',
	/**
	 * Perfis oficiais verificados (sameAs do schema + links no rodapé).
	 * Vazio de propósito: os canais encontrados na web usam outros nomes
	 * (ex.: "Desentupidora Supercano") com o mesmo telefone. Só preencher
	 * com URLs confirmadas como sendo da Desentupidora Remax.
	 */
	sameAs: [] as string[],
	/** Link do Perfil da Empresa no Google (GBP) — preencher quando confirmado */
	googleBusinessUrl: null as string | null,
} as const;

/** @id estável da empresa no schema (entidade única em todas as páginas) */
export const empresaId = `${site.url}/#empresa`;

export type SiteConfig = typeof site;

/** Link WhatsApp com mensagem específica do serviço */
export function whatsappServico(nome: string): string {
	return (
		'https://wa.me/5513996202540?text=' +
		encodeURIComponent(`Olá! Preciso de orçamento para ${nome.toLowerCase()}.`)
	);
}

/** Link WhatsApp com mensagem específica da cidade */
export function whatsappCidade(nome: string): string {
	return (
		'https://wa.me/5513996202540?text=' +
		encodeURIComponent(`Olá! Preciso de desentupimento em ${nome}.`)
	);
}
