// Cabeçalho, rodapé e tema, iguais em todas as páginas.
const PAGINAS = [
    ['index.html', 'Início'],
    ['calculadora.html', 'Calculadora'],
    ['calculadora-financeira.html', 'Calculadora financeira'],
    ['cotacao-moedas.html', 'Cotação de moedas'],
    ['conversor-valores.html', 'Conversor de moedas'],
];
const atual = location.pathname.split('/').pop() || 'index.html';

document.querySelector('header').innerHTML = `
    <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
        <div class="container">
            <a class="navbar-brand" href="index.html"><img src="favicon.svg" alt="Início" width="28" height="28"></a>
            <button class="navbar-toggler ms-auto me-2" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
                aria-controls="menu" aria-expanded="false" aria-label="Abrir menu"><span class="navbar-toggler-icon"></span></button>
            <button type="button" id="tema" class="btn btn-outline-secondary order-lg-last" aria-label="Alternar tema claro e escuro">◐</button>
            <div class="collapse navbar-collapse" id="menu">
                <ul class="navbar-nav me-auto">
                    ${PAGINAS.map(([url, nome]) => `<li class="nav-item"><a class="nav-link${url === atual ? ' active" aria-current="page' : ''}" href="${url}">${nome}</a></li>`).join('')}
                </ul>
            </div>
        </div>
    </nav>`;

document.querySelector('footer').innerHTML =
    '<a href="https://github.com/pablolfbs/pablolfbs.github.io">Código no GitHub</a>';

document.querySelector('#tema').addEventListener('click', () => {
    const raiz = document.documentElement;
    raiz.dataset.bsTheme = raiz.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', raiz.dataset.bsTheme);
});
