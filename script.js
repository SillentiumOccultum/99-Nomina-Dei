// Variáveis Globais
let searchTimeout;
const SEARCH_DELAY = 300;

// Inicialização do Sistema
document.addEventListener('DOMContentLoaded', function() {
    console.log('🕌 Os 99 Nomes de Allah - Sistema Inicializado');
    
    initializeAnimations();
    initializeSearch();
    initializeBackToTop();
    initializeTheme();
    updateVisibleCount();
    setupKeyboardShortcuts();
    
    console.log('✓ Total de categorias:', document.querySelectorAll('.category-card').length);
    console.log('✓ Sistema carregado com sucesso');
});

// Animações de Entrada
function initializeAnimations() {
    const categoryCards = document.querySelectorAll('.category-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    categoryCards.forEach(card => {
        observer.observe(card);
    });
}

// Sistema de Busca
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            const query = e.target.value.trim();
            
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, SEARCH_DELAY);
        });

        // Limpar busca com ESC
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                this.value = '';
                performSearch('');
                this.blur();
            }
        });
    }
}

// Função de Busca Aprimorada
function performSearch(query) {
    const lowerQuery = query.toLowerCase();
    const allNames = document.querySelectorAll('.names-list li');
    const allPairs = document.querySelectorAll('.pair-item');
    let visibleCount = 0;

    // Buscar em nomes individuais
    allNames.forEach(item => {
        const text = item.textContent.toLowerCase();
        const arabicText = item.querySelector('.name-ar-inline')?.textContent || '';
        
        if (!query || text.includes(lowerQuery) || arabicText.includes(query)) {
            item.classList.remove('hidden');
            if (query) {
                item.classList.add('highlighted');
            } else {
                item.classList.remove('highlighted');
            }
            visibleCount++;
        } else {
            item.classList.add('hidden');
            item.classList.remove('highlighted');
        }
    });

    // Buscar em pares
    allPairs.forEach(item => {
        const text = item.textContent.toLowerCase();
        const arabicTexts = item.querySelectorAll('.name-ar');
        let hasArabicMatch = false;
        
        arabicTexts.forEach(ar => {
            if (ar.textContent.includes(query)) {
                hasArabicMatch = true;
            }
        });
        
        if (!query || text.includes(lowerQuery) || hasArabicMatch) {
            item.classList.remove('hidden');
            if (query) {
                item.classList.add('highlighted');
            } else {
                item.classList.remove('highlighted');
            }
            visibleCount++;
        } else {
            item.classList.add('hidden');
            item.classList.remove('highlighted');
        }
    });

    // Expandir categorias com resultados
    if (query) {
        expandCategoriesWithResults();
    }

    updateVisibleCount(visibleCount);
    
    // Feedback visual
    const searchInput = document.getElementById('searchInput');
    if (query && visibleCount === 0) {
        searchInput.style.borderColor = '#ef4444';
    } else {
        searchInput.style.borderColor = '';
    }
}

// Expandir categorias que têm resultados
function expandCategoriesWithResults() {
    const categories = document.querySelectorAll('.category-card');
    
    categories.forEach(category => {
        const content = category.querySelector('.category-content');
        const visibleItems = content.querySelectorAll('li:not(.hidden), .pair-item:not(.hidden)');
        
        if (visibleItems.length > 0) {
            const header = category.querySelector('.category-header');
            content.classList.add('show');
            header.classList.add('active');
        }
    });
}

// Alternar Categoria Individual
function toggleCategory(index) {
    const categoryCards = document.querySelectorAll('.category-card');
    const card = categoryCards[index];
    const header = card.querySelector('.category-header');
    const content = card.querySelector('.category-content');
    
    const isOpen = content.classList.contains('show');
    
    if (isOpen) {
        content.classList.remove('show');
        header.classList.remove('active');
    } else {
        content.classList.add('show');
        header.classList.add('active');
        
        // Scroll suave até a categoria
        setTimeout(() => {
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
    
    updateVisibleCount();
}

// Alternar Todas as Categorias
function toggleAllCategories(expand) {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach((card, index) => {
        const header = card.querySelector('.category-header');
        const content = card.querySelector('.category-content');
        
        setTimeout(() => {
            if (expand) {
                content.classList.add('show');
                header.classList.add('active');
            } else {
                content.classList.remove('show');
                header.classList.remove('active');
            }
        }, index * 30);
    });
    
    setTimeout(() => {
        updateVisibleCount();
    }, categoryCards.length * 30 + 100);
}

// Atualizar Contador de Visíveis
function updateVisibleCount(count = null) {
    const visibleCountElement = document.getElementById('visibleCount');
    
    if (!visibleCountElement) return;
    
    if (count === null) {
        const openCategories = document.querySelectorAll('.category-content.show');
        let totalVisible = 0;
        
        openCategories.forEach(category => {
            const visibleItems = category.querySelectorAll('li:not(.hidden), .pair-item:not(.hidden)');
            totalVisible += visibleItems.length;
        });
        
        count = totalVisible;
    }
    
    // Animação do número
    const currentCount = parseInt(visibleCountElement.textContent) || 0;
    animateCount(visibleCountElement, currentCount, count);
}

// Animar Contagem
function animateCount(element, start, end) {
    const duration = 300;
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// Sistema de Voltar ao Topo
function initializeBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (!backToTopButton) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Sistema de Tema Escuro
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeButton(true);
    }
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeButton(isDark);
    
    // Efeito de transição suave
    document.body.style.transition = 'background 0.3s ease, color 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeButton(isDark) {
    const themeButton = document.getElementById('themeToggle');
    if (themeButton) {
        const icon = themeButton.querySelector('.btn-icon');
        if (isDark) {
            icon.textContent = '☀️';
            themeButton.childNodes[1].textContent = ' Modo Claro';
        } else {
            icon.textContent = '🌙';
            themeButton.childNodes[1].textContent = ' Modo Escuro';
        }
    }
}

// Atalhos de Teclado
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K para focar na busca
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
        
        // Ctrl/Cmd + E para expandir tudo
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            toggleAllCategories(true);
        }
        
        // Ctrl/Cmd + R para recolher tudo
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            toggleAllCategories(false);
        }
        
        // Ctrl/Cmd + D para alternar tema
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            toggleDarkMode();
        }
        
        // ESC para fechar tudo
        if (e.key === 'Escape') {
            toggleAllCategories(false);
        }
    });
}

// Efeitos de Hover nos Itens
document.addEventListener('DOMContentLoaded', function() {
    const pairItems = document.querySelectorAll('.pair-item');
    const listItems = document.querySelectorAll('.names-list li');
    
    // Efeito nos pares
    pairItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Efeito nos itens da lista
    listItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (!this.classList.contains('hidden')) {
                this.style.transform = 'translateX(8px)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// Função para Copiar Nome
function copyNameToClipboard(name) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(name).then(() => {
            showToast('Nome copiado: ' + name);
        }).catch(err => {
            console.error('Erro ao copiar:', err);
        });
    }
}

// Sistema de Toast (Notificação)
function showToast(message, duration = 2000) {
    // Remove toast anterior se existir
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 30px;
        background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-size: 0.9rem;
        font-weight: 500;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Estatísticas do Site
function getStatistics() {
    const totalNames = document.querySelectorAll('.names-list li, .pair-item').length;
    const totalCategories = document.querySelectorAll('.category-card').length;
    const openCategories = document.querySelectorAll('.category-content.show').length;
    
    return {
        totalNames,
        totalCategories,
        openCategories,
        searchActive: document.getElementById('searchInput')?.value.length > 0
    };
}

// Exportar Nomes Visíveis (funcionalidade extra)
function exportVisibleNames() {
    const visibleNames = [];
    const allNames = document.querySelectorAll('.names-list li:not(.hidden)');
    
    allNames.forEach(item => {
        const number = item.querySelector('.name-number')?.textContent;
        const arabic = item.querySelector('.name-ar-inline')?.textContent;
        const transliteration = item.textContent.split(' ')[2]; // Pega a transliteração
        const meaning = item.querySelector('.meaning')?.textContent;
        
        visibleNames.push({
            number,
            arabic,
            transliteration,
            meaning
        });
    });
    
    console.log('📋 Nomes Visíveis:', visibleNames);
    return visibleNames;
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Log de Inicialização Completa
console.log('✨ Sistema de Navegação dos 99 Nomes de Allah');
console.log('📌 Atalhos de Teclado:');
console.log('   Ctrl/Cmd + K: Focar busca');
console.log('   Ctrl/Cmd + E: Expandir tudo');
console.log('   Ctrl/Cmd + R: Recolher tudo');
console.log('   Ctrl/Cmd + D: Alternar tema');
console.log('   ESC: Fechar tudo');
console.log('🕌 Baraka Allah Fikum!');