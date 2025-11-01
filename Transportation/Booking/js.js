// Efecto de header al hacer scroll
function handleHeaderScroll() {
    const header = document.querySelector('header');
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 50) {
        header.style.padding = '10px 0';
        header.style.backgroundColor = 'rgba(115, 65, 47, 0.98)';
        header.style.backdropFilter = 'blur(15px)';
    } else {
        header.style.padding = '20px 0';
        header.style.backgroundColor = 'rgba(115, 65, 47, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
}

// Animación para el formulario
function initFormAnimations() {
    const formSections = document.querySelectorAll('.form-section');
    const form = document.querySelector('.booking-form');
    
    if (form) {
        // Animación de entrada para las secciones del formulario
        formSections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, 300 + (index * 200));
        });
        
        // Validación básica del formulario
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#e74c3c';
                } else {
                    field.style.borderColor = '#e0e0e0';
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
        
        // Mostrar/ocultar campos condicionales
        const bothVehicle = document.getElementById('vehicle-both');
        const bothDetails = document.getElementById('both-details');
        const otherTransport = document.getElementById('type-other');
        const otherDetails = document.getElementById('other-details');
        
        if (bothVehicle && bothDetails) {
            bothVehicle.addEventListener('change', function() {
                bothDetails.style.display = this.checked ? 'block' : 'none';
            });
            
            // Ocultar inicialmente
            bothDetails.style.display = 'none';
        }
        
        if (otherTransport && otherDetails) {
            otherTransport.addEventListener('change', function() {
                otherDetails.style.display = this.checked ? 'block' : 'none';
            });
            
            // Ocultar inicialmente
            otherDetails.style.display = 'none';
        }
    }
}

// Manejo de enlace activo en navegación
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Remover clase active de todos los enlaces primero
        link.classList.remove('active');
        
        // Agregar clase active al enlace correspondiente
        if (linkHref === currentPage || 
            (currentPage === 'booking.html' && linkHref === 'booking.html') ||
            (currentPage === '' && linkHref === '../XE.html')) {
            link.classList.add('active');
        }
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Efecto de header al hacer scroll
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Efecto de aparición para el contenido del hero
    const heroContent = document.querySelector('.booking-hero .hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Inicializar animaciones del formulario
    initFormAnimations();
    
    // Establecer enlace activo en navegación
    setActiveNavLink();
});

// Manejo de redimensionamiento de ventana
window.addEventListener('resize', function() {
    // Recalcular cualquier efecto que dependa del tamaño de pantalla
});

// Smooth scrolling para anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});