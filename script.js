// ========================================
// SCRIPT DE INTERATIVIDADE DO PORTFÓLIO
// ========================================

/**
 * Menu hamburguer responsivo
 */
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

/**
 * Scroll suave para seções
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/**
 * Detectar quando as seções entram na viewport e adicionar animação
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Adicionar observador a todos os cards
document.querySelectorAll('.experiencia-item, .projeto-card, .reconhecimento-item, .formacao-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

/**
 * Animação de contadores (para possível uso futuro)
 */
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

/**
 * Validação de email (para possível formulário futuro)
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Copiar email para clipboard
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Email copiado para a área de transferência!');
    }).catch(() => {
        alert('Erro ao copiar. Tente novamente.');
    });
}

/**
 * Marcar link ativo na navegação baseado no scroll
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

/**
 * Inicializar aplicação
 */
document.addEventListener('DOMContentLoaded', function () {
    console.log('Portfólio Thalu Nova carregado com sucesso!');
    
    // Adicionar classe de carregamento
    document.body.classList.add('loaded');
});

/**
 * Busca acessível e alternância de tema (futuro)
 */
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

/**
 * Restaurar tema salvo
 */
function restoreTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

// Restaurar tema ao carregar
restoreTheme();

/**
 * Rastreamento de cliques para analytics (opcional)
 */
function trackClick(elementId) {
    console.log(`Clique em: ${elementId}`);
    // Aqui você pode enviar dados para um serviço de analytics
}

/**
 * Função auxiliar para logs de acessibilidade
 */
function logAccessibilityEvent(message) {
    console.log(`[Acessibilidade] ${message}`);
}

// Log inicial de acessibilidade
logAccessibilityEvent('Site carregado com suporte a acessibilidade');
