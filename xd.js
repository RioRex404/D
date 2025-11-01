// Función para activar/desactivar audio
function toggleAudio() {
    const video = document.getElementById('video-background');
    const soundWave = document.getElementById('sound-wave');
    const muteLine = document.getElementById('mute-line');
    
    if (video.muted) {
        video.muted = false;
        soundWave.style.display = 'block';
        muteLine.style.display = 'none';
    } else {
        video.muted = true;
        soundWave.style.display = 'none';
        muteLine.style.display = 'block';
    }
}

// Precargar video para mejor rendimiento
window.addEventListener('load', function() {
    const video = document.getElementById('video-background');
    
    // Reproducir el video
    video.play().catch(error => {
        console.log('La reproducción automática fue prevenida:', error);
    });
});

// Efecto de escritura para el texto principal (opcional)
function initTypewriter() {
    const heroText = document.querySelector('.hero p');
    if (!heroText || window.innerWidth < 768) return;
    
    const originalText = heroText.textContent;
    heroText.textContent = '';
    
    let i = 0;
    const typeWriter = setInterval(function() {
        if (i < originalText.length) {
            heroText.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typeWriter);
        }
    }, 30);
}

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

// Funcionalidad para la sección de servicios
function initServices() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const link = this.querySelector('.service-link');
            if (link) {
                window.location.href = link.href;
            }
        });
        
        // Efecto hover adicional para servicios
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });
}

// Aplicar filtro blanco y negro al mapa
function applyMapFilter() {
    const mapIframe = document.getElementById('tunupa-map');
    if (mapIframe) {
        // Esperar a que el mapa cargue
        mapIframe.addEventListener('load', function() {
            // Aplicar filtro blanco y negro usando JavaScript
            mapIframe.style.filter = 'grayscale(100%) contrast(90%)';
        });
        
        // Aplicar también directamente por si ya está cargado
        setTimeout(() => {
            mapIframe.style.filter = 'grayscale(100%) contrast(90%)';
        }, 1000);
    }
}

// Animación de aparición para elementos al hacer scroll
function initScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .about-grid, .location-header');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Efecto de máquina de escribir para pantallas grandes
    if (window.innerWidth > 768) {
        initTypewriter();
    }
    
    // Efecto de header al hacer scroll
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Efecto de aparición para elementos al hacer scroll
    window.addEventListener('scroll', function() {
        const elements = document.querySelectorAll('.hero h1, .hero p, .cta-button');
        const scrollPosition = window.scrollY;
        
        if (scrollPosition > 50) {
            elements.forEach(function(element, index) {
                setTimeout(function() {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }
    });
    
    // Inicializar estilos para animación
    const elements = document.querySelectorAll('.hero h1, .hero p, .cta-button');
    elements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // Inicializar servicios
    initServices();
    
    // Inicializar animaciones de scroll
    initScrollAnimations();
    
    // Asegurar que el video no tenga transformaciones no deseadas
    const video = document.getElementById('video-background');
    video.style.transform = 'none';
    
    // Aplicar filtro al mapa
    applyMapFilter();
});

// Manejar resize de ventana para responsive
window.addEventListener('resize', function() {
    // Re-inicializar typewriter si cambia el tamaño
    if (window.innerWidth > 768) {
        initTypewriter();
    }
});