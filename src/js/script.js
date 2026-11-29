// 1. Campo estelar e cometas animados em Canvas
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let estrelas = [];
let cometas = [];

function redimensionarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function criarEstrelas(quantidade = 120) {
    estrelas = Array.from({ length: quantidade }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        raio: Math.random() * 1.4 + 0.3,
        opacidade: Math.random(),
        velocidade: (Math.random() - 0.5) * 0.015
    }));
}

function criarCometa() {
    // 30% em dourado solar (tema do portfólio) e 70% em branco estelar
    const dourado = Math.random() < 0.3;
    const angulo = (Math.PI / 5) + (Math.random() * 0.15);

    cometas.push({
        x: Math.random() * (canvas.width * 0.85),
        y: Math.random() * (canvas.height * 0.35),
        comprimento: Math.random() * 130 + 110,
        velocidade: Math.random() * 5 + 8,
        angulo: angulo,
        opacidade: 0,
        vida: 0,
        vidaMaxima: Math.random() * 45 + 55,
        cor: dourado ? '250, 204, 21' : '255, 255, 255'
    });
}

function desenharCometas() {
    // Surge de forma espaçada (máximo de 2 simultâneos) para não poluir a leitura
    if (cometas.length < 2 && Math.random() < 0.005) {
        criarCometa();
    }

    for (let i = cometas.length - 1; i >= 0; i--) {
        const c = cometas[i];
        c.vida++;

        // Deslocamento diagonal
        c.x += Math.cos(c.angulo) * c.velocidade;
        c.y += Math.sin(c.angulo) * c.velocidade;

        // Entrada e saída suaves (fade-in e fade-out)
        const progresso = c.vida / c.vidaMaxima;
        if (progresso < 0.2) {
            c.opacidade = progresso / 0.2;
        } else {
            c.opacidade = Math.max(0, 1 - (progresso - 0.2) / 0.8);
        }

        // Posição final da cauda
        const caudaX = c.x - Math.cos(c.angulo) * c.comprimento;
        const caudaY = c.y - Math.sin(c.angulo) * c.comprimento;

        // Gradiente da cauda
        const gradiente = ctx.createLinearGradient(c.x, c.y, caudaX, caudaY);
        gradiente.addColorStop(0, `rgba(${c.cor}, ${c.opacidade * 0.9})`);
        gradiente.addColorStop(0.3, `rgba(${c.cor}, ${c.opacidade * 0.35})`);
        gradiente.addColorStop(1, `rgba(${c.cor}, 0)`);

        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(caudaX, caudaY);
        ctx.strokeStyle = gradiente;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Núcleo brilhante na ponta
        ctx.beginPath();
        ctx.arc(c.x, c.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.cor}, ${c.opacidade})`;
        ctx.fill();

        // Remove após concluir o trajeto
        if (c.vida >= c.vidaMaxima || c.x > canvas.width + 200 || c.y > canvas.height + 200) {
            cometas.splice(i, 1);
        }
    }
}

function animarCosmos() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    estrelas.forEach(estrela => {
        estrela.opacidade += estrela.velocidade;
        if (estrela.opacidade <= 0.1 || estrela.opacidade >= 0.95) {
            estrela.velocidade *= -1;
        }

        ctx.beginPath();
        ctx.arc(estrela.x, estrela.y, estrela.raio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${estrela.opacidade})`;
        ctx.fill();
    });

    desenharCometas();

    requestAnimationFrame(animarCosmos);
}

redimensionarCanvas();
criarEstrelas();
animarCosmos();

window.addEventListener('resize', () => {
    redimensionarCanvas();
    criarEstrelas();
});

// 2. Menu Mobile e Scroll Spy
const btnMobile = document.getElementById('btn-mobile');
const nav = document.getElementById('nav');
const linksMenu = document.querySelectorAll('.navegacao-primaria a');
const secoes = document.querySelectorAll('section');

btnMobile.addEventListener('click', () => {
    nav.classList.toggle('ativo');
    btnMobile.setAttribute('aria-expanded', nav.classList.contains('ativo'));
});

linksMenu.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('ativo');
        btnMobile.setAttribute('aria-expanded', 'false');
    });
});

window.addEventListener('scroll', () => {
    let secaoAtual = '';

    secoes.forEach(secao => {
        if (window.scrollY >= secao.offsetTop - 180) {
            secaoAtual = secao.getAttribute('id');
        }
    });

    linksMenu.forEach(link => {
        link.classList.toggle('ativo', link.getAttribute('href') === `#${secaoAtual}`);
    });
});

// 3. Filtro de Projetos por Categoria
const botoesFiltro = document.querySelectorAll('.filtro-btn');
const cardsProjeto = document.querySelectorAll('.card-projeto');

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');

        const filtro = botao.dataset.filtro;

        cardsProjeto.forEach(card => {
            const categorias = card.dataset.categoria;
            const mostrar = filtro === 'todos' || categorias.includes(filtro);
            card.classList.toggle('oculto', !mostrar);
        });
    });
});

// 4. Copiar e-mail no bloco dourado de contato
const btnCopiar = document.querySelector('[data-copiar]');
if (btnCopiar) {
    btnCopiar.addEventListener('click', () => {
        const texto = btnCopiar.dataset.copiar;
        const status = btnCopiar.querySelector('.status-copia');

        navigator.clipboard.writeText(texto).then(() => {
            status.textContent = 'Copiado!';
            setTimeout(() => {
                status.textContent = 'Copiar e-mail';
            }, 2500);
        });
    });
}

// 5. Envio do Formulário
const formContato = document.getElementById('form-contato');
const feedback = document.getElementById('feedback-form');

formContato.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    feedback.textContent = `Transmissão recebida, ${nome}. Retornarei em breve!`;
    formContato.reset();

    setTimeout(() => {
        feedback.textContent = '';
    }, 5000);
});