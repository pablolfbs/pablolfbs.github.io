import { buscarCotacoes } from './api.js';
import { converter, dataDaCotacao, formatarDecimal, lerMascara } from './logica.js';

const el = id => document.querySelector(`#${id}`);
let emReais = null;
let origem = 'de'; // lado que a pessoa digitou por último

function recalcular() {
    if (!emReais) return;
    const destino = origem === 'de' ? 'para' : 'de';
    const valor = converter(lerMascara(el(`valor-${origem}`).value), el(`moeda-${origem}`).value, el(`moeda-${destino}`).value, emReais);
    el(`valor-${destino}`).value = formatarDecimal(valor, 6);
}

for (const lado of ['de', 'para']) {
    el(`valor-${lado}`).addEventListener('input', e => {
        e.target.value = formatarDecimal(lerMascara(e.target.value));
        origem = lado;
        recalcular();
    });
    el(`moeda-${lado}`).addEventListener('change', recalcular);
}

el('inverter').addEventListener('click', () => {
    [el('moeda-de').value, el('moeda-para').value] = [el('moeda-para').value, el('moeda-de').value];
    recalcular();
});

async function carregar() {
    try {
        const moedas = ['USD', 'EUR', 'GBP', 'ARS'];
        const dados = await buscarCotacoes(moedas.map(m => `${m}-BRL`));
        emReais = { BRL: 1, ...Object.fromEntries(moedas.map(m => [m, Number(dados[`${m}BRL`].bid)])) };
        recalcular();
        el('status').textContent = `Cotação do dólar de ${dataDaCotacao(dados.USDBRL.create_date)}`;
    } catch (falha) {
        console.error(falha);
        el('status').textContent = 'Não foi possível carregar as cotações. Recarregue a página para tentar de novo.';
    }
}

carregar();
