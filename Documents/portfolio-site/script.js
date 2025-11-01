// Dados dos Projetos
const projetos = [
    {
        id: 1,
        titulo: "Sistema de E-commerce",
        descricao: "Plataforma completa de e-commerce desenvolvida com Angular no frontend e Java Spring Boot no backend. Inclui sistema de autenticação, carrinho de compras e integração com pagamento.",
        descricaoDetalhada: "Sistema completo de e-commerce desenvolvido do zero com Angular no frontend e Java Spring Boot no backend. A aplicação conta com autenticação de usuários, gerenciamento de produtos, carrinho de compras funcional, sistema de busca avançada, integração com APIs de pagamento e painel administrativo completo para gestão de pedidos e produtos.",
        tecnologias: ["Angular", "Java", "Spring Boot", "MySQL", "TypeScript"],
        imagem: "🛒",
        github: "https://github.com"
    },
    {
        id: 2,
        titulo: "Dashboard Analytics",
        descricao: "Dashboard interativo para análise de dados com gráficos em tempo real. Desenvolvido com Angular e integração com APIs REST em Java.",
        descricaoDetalhada: "Dashboard analytics completo e interativo desenvolvido para visualização de dados em tempo real. Utilizando Angular com componentes reutilizáveis, integração com APIs REST desenvolvidas em Java Spring Boot, gráficos interativos com Chart.js, exportação de relatórios em PDF/Excel, e sistema de notificações em tempo real via WebSocket.",
        tecnologias: ["Angular", "Java", "Chart.js", "REST API", "WebSocket"],
        imagem: "📊",
        github: "https://github.com"
    },
    {
        id: 3,
        titulo: "App de Gestão de Tarefas",
        descricao: "Aplicação web para gerenciamento de tarefas e projetos com funcionalidades de colaboração em equipe.",
        descricaoDetalhada: "Aplicação web completa para gerenciamento de tarefas e projetos em equipe. Desenvolvida com Angular para uma experiência de usuário fluida, backend em Java Spring Boot com arquitetura RESTful, sistema de autenticação e autorização, notificações em tempo real, upload de arquivos, comentários e histórico de atividades.",
        tecnologias: ["Angular", "Java", "Spring Boot", "PostgreSQL", "JWT"],
        imagem: "✅",
        github: "https://github.com"
    },
    {
        id: 4,
        titulo: "API REST de Biblioteca",
        descricao: "API RESTful completa para gestão de biblioteca desenvolvida em Java Spring Boot com documentação Swagger.",
        descricaoDetalhada: "API RESTful completa e documentada para sistema de gestão de biblioteca. Desenvolvida com Java Spring Boot seguindo as melhores práticas, documentação automática com Swagger/OpenAPI, autenticação JWT, validação de dados, tratamento de exceções, testes unitários e de integração, e deploy em Docker.",
        tecnologias: ["Java", "Spring Boot", "Swagger", "PostgreSQL", "Docker"],
        imagem: "📚",
        github: "https://github.com"
    },
    {
        id: 5,
        titulo: "Plataforma de Cursos Online",
        descricao: "Plataforma completa para cursos online com vídeos, certificados e sistema de avaliação.",
        descricaoDetalhada: "Plataforma completa de cursos online desenvolvida com Angular e Java. Inclui player de vídeo personalizado, sistema de progresso do aluno, emissão automática de certificados, fórum de discussão, sistema de avaliações e testes, painel administrativo para instrutores e dashboard de estatísticas.",
        tecnologias: ["Angular", "Java", "Spring Boot", "MySQL", "AWS S3"],
        imagem: "🎓",
        github: "https://github.com"
    },
    {
        id: 6,
        titulo: "Sistema de Chat em Tempo Real",
        descricao: "Aplicação de chat em tempo real com salas privadas e públicas, desenvolvida com WebSocket.",
        descricaoDetalhada: "Sistema de chat em tempo real completo desenvolvido com Angular e Java Spring Boot. Utiliza WebSocket para comunicação bidirecional, salas de chat privadas e públicas, notificações push, histórico de mensagens, compartilhamento de arquivos, e interface moderna e responsiva.",
        tecnologias: ["Angular", "Java", "WebSocket", "Spring Boot", "Redis"],
        imagem: "💬",
        github: "https://github.com"
    }
];

// Estado da aplicação
let currentSection = 'home';

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMenuMobile();
    renderProjetosPrincipais();
    renderTodosProjetos();
    showSection('home');
});

// Sistema de Navegação
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href').substring(1);
            showSection(target);
            
            // Fechar menu mobile se estiver aberto
            const navMenu = document.getElementById('nav-menu');
            navMenu.classList.remove('active');
            const navToggle = document.getElementById('nav-toggle');
            navToggle.classList.remove('active');
        });
    });

    // Atualizar menu quando navegar para projetos ou detalhes
    updateNavigation();
}

function updateNavigation() {
    const navMenu = document.getElementById('nav-menu');
    
    if (currentSection === 'mais-projetos') {
        addNavigationButton('projetos', 'Voltar para Projetos');
    } else if (currentSection === 'detalhes-projeto') {
        addNavigationButton('mais-projetos', 'Voltar para Projetos');
        addNavigationButton('home', 'Voltar para Home');
    } else {
        // Restaurar menu normal
        restoreNormalMenu();
    }
}

function addNavigationButton(targetSection, text) {
    const navMenu = document.getElementById('nav-menu');
    
    // Remover botões temporários se existirem
    const tempButtons = navMenu.querySelectorAll('.temp-nav-item');
    tempButtons.forEach(btn => btn.remove());
    
    // Criar novo botão
    const li = document.createElement('li');
    li.className = 'nav-item temp-nav-item';
    const link = document.createElement('a');
    link.href = `#${targetSection}`;
    link.className = 'nav-link';
    link.textContent = text;
    link.addEventListener('click', function(e) {
        e.preventDefault();
        showSection(targetSection);
        const navMenu = document.getElementById('nav-menu');
        navMenu.classList.remove('active');
        const navToggle = document.getElementById('nav-toggle');
        navToggle.classList.remove('active');
    });
    li.appendChild(link);
    navMenu.appendChild(li);
}

function restoreNormalMenu() {
    const navMenu = document.getElementById('nav-menu');
    const tempButtons = navMenu.querySelectorAll('.temp-nav-item');
    tempButtons.forEach(btn => btn.remove());
}

function showSection(sectionId) {
    // Esconder todas as seções
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar seção atual
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        updateNavigation();
        
        // Scroll suave para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Menu Mobile com Animação
function initMenuMobile() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Animação das barras
        const bars = navToggle.querySelectorAll('.bar');
        if (navMenu.classList.contains('active')) {
            animateBars(bars, true);
        } else {
            animateBars(bars, false);
        }
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            animateBars(navToggle.querySelectorAll('.bar'), false);
        });
    });
}

function animateBars(bars, active) {
    if (active) {
        bars[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
}

// Renderizar Projetos Principais (3 primeiros)
function renderProjetosPrincipais() {
    const projetosGrid = document.getElementById('projetos-grid');
    projetosGrid.innerHTML = '';
    
    const projetosPrincipais = projetos.slice(0, 3);
    
    projetosPrincipais.forEach(projeto => {
        const card = createProjetoCard(projeto, false);
        projetosGrid.appendChild(card);
    });
}

// Renderizar Todos os Projetos
function renderTodosProjetos() {
    const projetosFullGrid = document.getElementById('projetos-full-grid');
    projetosFullGrid.innerHTML = '';
    
    projetos.forEach(projeto => {
        const card = createProjetoCard(projeto, true);
        projetosFullGrid.appendChild(card);
    });
}

// Criar Card de Projeto
function createProjetoCard(projeto, fullPage = false) {
    const card = document.createElement('div');
    card.className = 'projeto-card';
    
    card.innerHTML = `
        <div class="projeto-image">${projeto.imagem}</div>
        <div class="projeto-content">
            <h3 class="projeto-title">${projeto.titulo}</h3>
            <p class="projeto-description">${projeto.descricao}</p>
            <div class="projeto-tags">
                ${projeto.tecnologias.map(tech => `<span class="tag">${tech}</span>`).join('')}
            </div>
            <div class="projeto-links">
                <a href="${projeto.github}" target="_blank" class="projeto-link">
                    <i class="fab fa-github"></i> GitHub
                </a>
            </div>
        </div>
    `;
    
    // Adicionar evento de clique para ver detalhes
    card.addEventListener('click', function(e) {
        // Não navegar se clicar no link do GitHub
        if (e.target.closest('.projeto-link')) {
            return;
        }
        showProjetoDetalhes(projeto);
    });
    
    return card;
}

// Mostrar Detalhes do Projeto
function showProjetoDetalhes(projeto) {
    const detalhesContent = document.getElementById('detalhes-content');
    
    detalhesContent.innerHTML = `
        <div class="detalhes-content">
            <div class="detalhes-image">${projeto.imagem}</div>
            <h2 class="detalhes-title">${projeto.titulo}</h2>
            <p class="detalhes-description">${projeto.descricaoDetalhada}</p>
            <div class="detalhes-tags">
                ${projeto.tecnologias.map(tech => `<span class="tag">${tech}</span>`).join('')}
            </div>
            <a href="${projeto.github}" target="_blank" class="detalhes-link">
                <i class="fab fa-github"></i> Ver no GitHub
            </a>
        </div>
    `;
    
    showSection('detalhes-projeto');
}

// Navegação suave ao carregar a página com hash
window.addEventListener('load', function() {
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    }
});

// Atualizar hash na URL quando mudar de seção
function showSection(sectionId) {
    // Esconder todas as seções
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar seção atual
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        updateNavigation();
        
        // Atualizar hash na URL
        window.history.pushState(null, null, `#${sectionId}`);
        
        // Scroll suave para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Lidar com navegação do botão "Ver Mais Projetos"
document.addEventListener('DOMContentLoaded', function() {
    const btnMaisProjetos = document.getElementById('btn-mais-projetos');
    if (btnMaisProjetos) {
        btnMaisProjetos.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('mais-projetos');
            const navMenu = document.getElementById('nav-menu');
            navMenu.classList.remove('active');
            const navToggle = document.getElementById('nav-toggle');
            navToggle.classList.remove('active');
        });
    }
});

