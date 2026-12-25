import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularInvestimento, converter, estadoInicial, lerMascara, teclar } from '../js/logica.js';

const digitar = teclas => [...teclas].reduce(teclar, estadoInicial);
const perto = (a, b) => assert.ok(Math.abs(a - b) < 0.005, `${a} ≠ ${b}`);

test('calculadora', () => {
    const casos = {
        '2+3=': '5', '0,1+0,2=': '0,3', '2+3×4=': '20', '9÷0=': 'Erro', '7+×2=': '14',
        '200+10%=': '220', '50×10%=': '5', '5±+2=': '-3', '1,,5': '1,5', '12⌫': '1', '9÷0=7': '7', '00,5': '0,5',
        '10%5': '5', '5=3': '3', '1,0±5': '-1,05', '1234567890123+1=': '1234567890124', '200+10%+': '220',
    };
    for (const [teclas, esperado] of Object.entries(casos)) assert.equal(digitar(teclas).visor, esperado, teclas);
    assert.equal(digitar('8+C').expressao, '');
});

test('juros compostos', () => {
    perto(calcularInvestimento({ inicial: 1000, mensal: 0, taxa: 0.01, meses: 12 }).montante, 1126.83);
    perto(calcularInvestimento({ inicial: 0, mensal: 100, taxa: 0.01, meses: 3 }).montante, 303.01);
    assert.equal(calcularInvestimento({ inicial: 10, mensal: 10, taxa: 0, meses: 2 }).montante, 30);
    for (const meses of [0, 721, 1.5]) assert.throws(() => calcularInvestimento({ inicial: 1, mensal: 0, taxa: 0, meses }));
});

test('máscara e conversão', () => {
    assert.equal(lerMascara('R$ 1.234,56'), 1234.56);
    assert.equal(converter(10, 'USD', 'BRL', { USD: 5, BRL: 1 }), 50);
    assert.equal(converter(50, 'BRL', 'USD', { USD: 5, BRL: 1 }), 10);
});
