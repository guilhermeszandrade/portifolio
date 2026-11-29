// 1. Menu Responsivo (Mobile)
const btnMobile = document.getElementById('btn-mobile');
const nav = document.getElementById('nav');
const linksMenu = document.querySelectorAll('.navegacao-primaria a');

function toggleMenu() {
    nav.classList.toggle('ativo');
    const ativo = nav.classList.contains('ativo');
    btnMobile.setAttribute('aria-expanded', ativo);
}

btnMobile.addEventListener('click', toggleMenu);

// Fecha o menu automaticamente ao clicar em algum link no mobile
linksMenu.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('ativo');
        btnMobile.setAttribute('aria-expanded', 'false');
    });
});

// 2. Destacar link ativo conforme a rolagem da página
const secoes = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let atual = '';

    secoes.forEach(secao => {
        const topoSecao = secao.offsetTop;
        if (scrollY >= topoSecao - 150) {
            atual = secao.getAttribute('id');
        }
    });

    linksMenu.forEach(link => {
        link.classList.remove('ativo');
        if (link.getAttribute('href') === `#${atual}`) {
            link.classList.add('ativo');
        }
    });
});

// 3. Feedback de envio no formulário de contato
const formContato = document.getElementById('form-contato');
const feedback = document.getElementById('feedback-form');

formContato.addEventListener('submit', (evento) => {
    evento.preventDefault();
    
    const nome = document.getElementById('nome').value;
    feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada com sucesso.`;
    
    formContato.reset();
    
    setTimeout(() => {
        feedback.textContent = '';
    }, 5000);
});