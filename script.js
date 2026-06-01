// Banco de Dados de Conteúdo Interno via Array de Objetos
const depoimentosData = [
    { texto: "A EduInclusiva mudou a forma como meu filho autista estuda matemática. Sem poluição visual, ele se concentra perfeitamente.", autor: "Mariana R., Mãe do Pedro" },
    { texto: "Como professor, consigo direcionar atividades estruturadas e sem sobrecarga para meus alunos laudados com TDAH.", autor: "Prof. Roberto Silva" },
    { texto: "Consigo aumentar as fontes e organizar os dados visuais. Pela primeira vez sinto prazer em resolver problemas de matemática.", autor: "Lucas B., Aluno com Discalculia" }
];

const faqData = [
    { pergunta: "Como funciona a adaptação automática?", resposta: "Ao escolher o perfil no cadastro ou nas configurações, o sistema reescreve as regras visuais, alterando espaçamentos, tipografia, reduzindo brilho ou aumentando elementos geométricos." },
    { pergunta: "Quais conteúdos de matemática estão disponíveis?", resposta: "A plataforma foca na trilha completa de matemática da educação especial, contemplando operações estruturadas, geometria assistida e lógica de forma fragmentada." },
    { pergunta: "O painel do professor é pago?", resposta: "Não. O ecossistema completo é gratuito para redes públicas e escolas parceiras focadas na inclusão educacional." }
];

// Estado Inicial da Aplicação
let currentFontSize = 16;
let currentTestimonialIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    initAccessibility();
    initCarousel();
    initAccordion();
    initFormHandling();
});

// Módulo de Acessibilidade (Fonte, Contraste, Modo Leitura)
function initAccessibility() {
    const body = document.body;
    
    document.getElementById('btn-font-increase').addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            body.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    document.getElementById('btn-font-decrease').addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            body.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    document.getElementById('btn-contrast').addEventListener('click', () => {
        body.classList.toggle('high-contrast');
    });

    document.getElementById('btn-reader-mode').addEventListener('click', () => {
        body.classList.toggle('reader-mode');
    });
}

// Módulo do Carrossel Dinâmico
function initCarousel() {
    const container = document.getElementById('carousel-container');
    if (!container) return;

    function renderCard(index) {
        const item = depoimentosData[index];
        container.innerHTML = `
            <div class="carousel-card">
                <p>"${item.texto}"</p>
                <span>— ${item.autor}</span>
            </div>
        `;
    }

    renderCard(currentTestimonialIndex);

    // Rotação Automática de Alta Usabilidade
    setInterval(() => {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % depoimentosData.length;
        renderCard(currentTestimonialIndex);
    }, 5000);
}

// Módulo do Acordeão de FAQ
function initAccordion() {
    const container = document.getElementById('accordion-container');
    if (!container) return;

    faqData.forEach((item, index) => {
        const accItem = document.createElement('div');
        accItem.className = 'accordion-item';
        
        accItem.innerHTML = `
            <button class="accordion-header" aria-expanded="false" data-index="${index}">
                ${item.pergunta}
                <span class="acc-icon">+</span>
            </button>
            <div class="accordion-content">
                <p style="padding: 1.5rem 0;">${item.resposta}</p>
            </div>
        `;
        
        container.appendChild(accItem);
    });

    container.addEventListener('click', (e) => {
        const header = e.target.closest('.accordion-header');
        if (!header) return;

        const content = header.nextElementSibling;
        const isOpened = header.getAttribute('aria-expanded') === 'true';

        // Fecha todos antes de abrir o atual (Sanfona clássica)
        document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = null);
        document.querySelectorAll('.accordion-header').forEach(h => h.setAttribute('aria-expanded', 'false'));

        if (!isOpened) {
            header.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}

// Mecanismo de Ajuste em Tempo Real baseado na Neurodivergência selecionada
function initFormHandling() {
    const form = document.getElementById('app-registration-form');
    const selectNeuro = document.getElementById('student-neuro');
    const body = document.body;

    form.addEventListener('submit', () => {
        const selectedProfile = selectNeuro.value;
        
        // Remove perfis anteriores
        body.classList.remove('profile-tdah', 'profile-autismo', 'profile-discalculia');

        // Aplica o novo estado comportamental da interface
        if (selectedProfile !== 'regular') {
            body.classList.add(`profile-${selectedProfile}`);
            alert(`Configurações de acessibilidade aplicadas com sucesso para o perfil detectado!`);
        } else {
            alert('Perfil padrão configurado com sucesso!');
        }
    });
}