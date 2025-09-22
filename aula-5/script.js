document.addEventListener('DOMContentLoaded', () => {
    const abrirMenuBtn = document.getElementById('abrir-menu-btn');
    const opcoesMenu = document.getElementById('opcoes-menu');
    const fontSizeControl = document.getElementById('font-size');
    const contrasteBtn = document.getElementById('contraste-btn');
    const espacamentoBtn = document.getElementById('espacamento-btn');
    const body = document.body;

    // Função para alternar a visibilidade do menu
    abrirMenuBtn.addEventListener('click', () => {
        const isHidden = opcoesMenu.classList.contains('opcoes-menu-hidden');
        if (isHidden) {
            opcoesMenu.classList.remove('opcoes-menu-hidden');
            opcoesMenu.classList.add('opcoes-menu-visible');
            opcoesMenu.setAttribute('aria-hidden', 'false');
        } else {
            opcoesMenu.classList.remove('opcoes-menu-visible');
            opcoesMenu.classList.add('opcoes-menu-hidden');
            opcoesMenu.setAttribute('aria-hidden', 'true');
        }
    });

    // Ajuste de tamanho da fonte
    fontSizeControl.addEventListener('input', (event) => {
        const value = event.target.value;
        body.style.fontSize = `${value / 100}em`;
    });

    // Modo de alto contraste
    contrasteBtn.addEventListener('click', () => {
        const isPressed = contrasteBtn.getAttribute('aria-pressed') === 'true';
        if (isPressed) {
            body.classList.remove('alto-contraste');
            contrasteBtn.setAttribute('aria-pressed', 'false');
            contrasteBtn.textContent = 'Ativar';
        } else {
            body.classList.add('alto-contraste');
            contrasteBtn.setAttribute('aria-pressed', 'true');
            contrasteBtn.textContent = 'Desativar';
        }
    });

    // Maior espaçamento de texto
    espacamentoBtn.addEventListener('click', () => {
        const isPressed = espacamentoBtn.getAttribute('aria-pressed') === 'true';
        if (isPressed) {
            body.classList.remove('maior-espacamento');
            espacamentoBtn.setAttribute('aria-pressed', 'false');
            espacamentoBtn.textContent = 'Ativar';
        } else {
            body.classList.add('maior-espacamento');
            espacamentoBtn.setAttribute('aria-pressed', 'true');
            espacamentoBtn.textContent = 'Desativar';
        }
    });
});