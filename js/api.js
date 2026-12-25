const URL_BASE = 'https://economia.awesomeapi.com.br/last/';

/** Ex.: buscarCotacoes(['USD-BRL']) → { USDBRL: { bid, varBid, pctChange, ... } } */
export async function buscarCotacoes(pares) {
    const resposta = await fetch(URL_BASE + pares.join(','), { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (!resposta.ok) throw new Error(`Cotações indisponíveis (HTTP ${resposta.status})`);
    return resposta.json();
}
