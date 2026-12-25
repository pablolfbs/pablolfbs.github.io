import { buscarCotacoes } from './api.js';
import { dataDaCotacao, formatarMoeda } from './logica.js';

const MOEDAS = [
    ['USD', 'BRL', 'Dólar'],
    ['EUR', 'BRL', 'Euro'],
    ['GBP', 'BRL', 'Libra esterlina'],
    ['ARS', 'BRL', 'Peso argentino'],
    ['BTC', 'BRL', 'Bitcoin em reais'],
    ['BTC', 'USD', 'Bitcoin em dólares'],
];
const lista = document.querySelector('#lista');
const status = document.querySelector('#status');

function item([de, para, nome], c) {
    const variacao = Number(c.pctChange);
    const cor = variacao > 0 ? 'text-success' : variacao < 0 ? 'text-danger' : 'text-body-secondary';
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center gap-2';
    const titulo = document.createElement('span');
    titulo.textContent = nome;
    const valores = document.createElement('span');
    valores.className = 'text-end';
    const preco = document.createElement('strong');
    // o peso vale centavos: 4 casas
    preco.textContent = de === 'ARS'
        ? Number(c.bid).toLocaleString('pt-BR', { style: 'currency', currency: para, minimumFractionDigits: 4 })
        : formatarMoeda(Number(c.bid), para);
    const delta = document.createElement('small');
    delta.className = `d-block ${cor}`;
    delta.textContent = `${variacao > 0 ? '▲ +' : variacao < 0 ? '▼ ' : ''}${variacao.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}%`;
    valores.append(preco, delta);
    li.append(titulo, valores);
    return li;
}

async function atualizar() {
    try {
        const dados = await buscarCotacoes(MOEDAS.map(([de, para]) => `${de}-${para}`));
        lista.replaceChildren(...MOEDAS.map(m => item(m, dados[m[0] + m[1]])));
        status.textContent = `Cotação do dólar de ${dataDaCotacao(dados.USDBRL.create_date)} · consultada às ${new Date().toLocaleTimeString('pt-BR')}`;
    } catch (falha) {
        console.error(falha);
        status.textContent = lista.children.length
            ? 'Sem conexão com a fonte; mostrando as últimas cotações recebidas.'
            : 'Não foi possível carregar as cotações. Nova tentativa em um minuto.';
    }
}

atualizar();
setInterval(() => { if (!document.hidden) atualizar(); }, 60000);
