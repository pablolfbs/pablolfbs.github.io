import { estadoInicial, teclar } from './logica.js';

let estado = estadoInicial;
const visor = document.querySelector('#visor');
const expressao = document.querySelector('#expressao');

function apertar(tecla) {
    estado = teclar(estado, tecla);
    visor.textContent = estado.visor;
    expressao.textContent = estado.expressao;
}

document.querySelector('#teclado').addEventListener('click', e => {
    const botao = e.target.closest('[data-tecla]');
    if (botao) apertar(botao.dataset.tecla);
});

// o clique não deve tirar o foco do lugar: senão o Enter repetiria a última tecla clicada
document.querySelector('#teclado').addEventListener('mousedown', e => e.preventDefault());

const ATALHOS = { '.': ',', '-': '−', '*': '×', 'x': '×', '/': '÷', Enter: '=', Backspace: '⌫', Escape: 'C', Delete: 'C' };
document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // Enter e espaço em um botão ou link focado continuam acionando o próprio elemento
    if (e.key === 'Enter' && e.target.closest('button, a')) return;
    const tecla = ATALHOS[e.key] ?? e.key;
    if (/^([0-9]|[,+−×÷=%⌫C])$/.test(tecla)) {
        e.preventDefault();
        apertar(tecla);
    }
});
