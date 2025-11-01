// Efecto de header al hacer scroll
function handleHeaderScroll() {
    const header = document.querySelector('header');
    const headerBg = document.querySelector('.header-background');
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 50) {
        header.style.padding = '10px 0';
        headerBg.style.width = '100%';
        headerBg.style.borderRadius = '0';
        headerBg.style.backgroundColor = 'rgba(115, 65, 47, 0.95)';
    } else {
        header.style.padding = '20px 0';
        headerBg.style.width = '95%';
        headerBg.style.borderRadius = '10px';
        headerBg.style.backgroundColor = 'rgba(115, 65, 47, 0.85)';
    }
}

// Animación para las tarjetas de recomendaciones
function animateRecommendationCards() {
    const cards = document.querySelectorAll('.recommendation-card');
    
    cards.forEach((card, index) => {
        // Añadir un pequeño retraso para cada tarjeta
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
}

// Precargar imágenes para mejor experiencia
function preloadImages() {
    const imageUrls = [
        'Imagenes/sacred-valley.jpg',
        'Imagenes/explore-place.jpg',
        'Imagenes/salt-mines.jpg',
        'Imagenes/moray.jpg',
        'Imagenes/pisac-market.jpg',
        'Imagenes/cusco-ollantaytambo.jpg'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Efecto de header al hacer scroll
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Efecto de aparición para el contenido del hero
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
    
    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 300);
    
    // Asegurar que el enlace activo se mantenga resaltado
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Animar las tarjetas de recomendaciones
    animateRecommendationCards();
    
    // Precargar imágenes
    preloadImages();
});

// Manejo de redimensionamiento de ventana
window.addEventListener('resize', function() {
    // Recalcular cualquier efecto que dependa del tamaño de pantalla
});