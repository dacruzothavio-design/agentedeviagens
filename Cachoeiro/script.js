document.addEventListener("DOMContentLoaded", function() {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });
    }

    // Menu Mobile
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            mobileMenuOverlay.classList.add('active');
        });
        const closeMenu = () => {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        };
        mobileMenuClose.addEventListener('click', closeMenu);
        mobileMenuOverlay.addEventListener('click', closeMenu);
    }

    // Modal Genérico (Saiba mais)
    window.abrirModal = function(titulo, descricao) {
        const modalOverlay = document.getElementById('modalOverlay');
        if (!modalOverlay) return;
        document.getElementById('modalTitulo').textContent = titulo;
        document.getElementById('modalDescricao').textContent = descricao;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    window.fecharModal = function() {
        const modalOverlay = document.getElementById('modalOverlay');
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Lupa de Pesquisa Global
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const globalSearchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('searchResults');

    const siteDatabase = [
        { title: "Parque Natural do Itabira", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Pedra da Penha", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Casa de Cultura Roberto Carlos", desc: "Pontos turísticos", link: "pontos-turisticos.html" },
        { title: "Casa dos Braga", desc: "Cultura", link: "cultura.html" },
        { title: "Museu Ferroviário Domingos Lage", desc: "Cultura", link: "cultura.html" },
        { title: "Roberto Carlos", desc: "Personalidades", link: "personalidades.html" },
        { title: "Rubem Braga", desc: "Personalidades", link: "personalidades.html" },
        { title: "Aloisio's Restaurante", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "K-Skina Lanches e Pizzaria", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "Kioto Culinária Japonesa", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "River's Grill", desc: "Gastronomia", link: "gastronomia.html" },
        { title: "Hotel Fazenda Cafundó", desc: "Hospedagem", link: "hospedagem.html" },
        { title: "Floresta Nacional de Pacotuba", desc: "Natureza", link: "natureza.html" },
        { title: "Cachoeira Alta", desc: "Natureza", link: "natureza.html" },
        { title: "Ponte do Arco", desc: "História", link: "historia.html" },
        { title: "Roteiro de 1 Dia", desc: "Roteiros", link: "roteiros.html" },
        { title: "Como Chegar", desc: "Informações", link: "informacoes.html" }
    ];

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchModal.classList.add('active');
            globalSearchInput.focus();
        });
        closeSearch.addEventListener('click', () => {
            searchModal.classList.remove('active');
            globalSearchInput.value = '';
            searchResults.innerHTML = '';
        });
        globalSearchInput.addEventListener('input', (e) => {
            const termo = e.target.value.toLowerCase();
            searchResults.innerHTML = '';
            if (termo.length < 2) return;
            const filtrados = siteDatabase.filter(item => 
                item.title.toLowerCase().includes(termo) || item.desc.toLowerCase().includes(termo)
            );
            if (filtrados.length === 0) {
                searchResults.innerHTML = '<div class="search-result-item"><p>Nenhum resultado encontrado.</p></div>';
                return;
            }
            filtrados.forEach(item => {
                const div = document.createElement('a');
                div.href = item.link;
                div.className = 'search-result-item';
                div.innerHTML = `<h4>${item.title}</h4><p>${item.desc}</p>`;
                searchResults.appendChild(div);
            });
        });
    }
});