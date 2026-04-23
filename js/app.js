// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Menu mobile toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });
}

// Form submit
const form = document.getElementById('contactoForm');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = '✓ Enviado — te contactamos pronto';
        btn.disabled = true;
        btn.style.background = '#2BB89A';
        form.reset();
        setTimeout(() => {
            btn.textContent = 'Enviar consulta';
            btn.disabled = false;
            btn.style.background = '';
        }, 4000);
    });
}

// Animación de aparición al scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.servicio-card, .valor-item, .info-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});
