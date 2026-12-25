import { calcularInvestimento, formatarDecimal, formatarMoeda, lerMascara } from './logica.js';

const form = document.querySelector('#form');
const erro = document.querySelector('#erro');
const resultado = document.querySelector('#resultado');
const campo = id => document.querySelector(`#${id}`);

for (const id of ['inicial', 'mensal', 'taxa']) {
    campo(id).addEventListener('input', e => e.target.value = formatarDecimal(lerMascara(e.target.value)));
}
campo('meses').addEventListener('input', e => e.target.value = e.target.value.replace(/\D/g, ''));

form.addEventListener('submit', e => {
    e.preventDefault();
    erro.hidden = resultado.hidden = true;
    try {
        const r = calcularInvestimento({
            inicial: lerMascara(campo('inicial').value),
            mensal: lerMascara(campo('mensal').value),
            taxa: lerMascara(campo('taxa').value) / 100,
            meses: Number(campo('meses').value),
        });
        for (const chave of ['investido', 'rendimento', 'montante']) campo(chave).textContent = formatarMoeda(r[chave]);
        resultado.hidden = false;
    } catch (falha) {
        erro.textContent = falha.message;
        erro.hidden = false;
    }
});

form.addEventListener('reset', () => erro.hidden = resultado.hidden = true);
