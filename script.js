document.addEventListener('DOMContentLoaded', function() {

    // --- Lógica para el menú de hamburguesa en móvil ---
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mainNav = document.getElementById('main-nav');

    if (hamburgerMenu && mainNav) {
        hamburgerMenu.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            // Cambiar ícono de hamburguesa a 'X' y viceversa
            if (mainNav.classList.contains('active')) {
                hamburgerMenu.innerHTML = '✕';
            } else {
                hamburgerMenu.innerHTML = '☰';
            }
        });
    }


    // --- Animación de contadores para la sección de métricas ---
    const metricNumbers = document.querySelectorAll('.metric-number');

    // Opciones para el Intersection Observer
    const observerOptions = {
        root: null, // el viewport
        rootMargin: '0px',
        threshold: 0.5 // se activa cuando el 50% del elemento es visible
    };

    const animateNumber = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const suffix = element.innerText.replace(/[0-9]/g, ''); // Obtener el sufijo (+ o %)
        let current = 0;
        const increment = target / 100; // Velocidad de la animación

        const updateNumber = () => {
            if (current < target) {
                current += increment;
                // Usamos Math.ceil para asegurar que llegue al objetivo
                element.innerText = Math.ceil(current) + suffix;
                requestAnimationFrame(updateNumber);
            } else {
                element.innerText = target + suffix; // Asegurar que el número final es exacto
            }
        };
        updateNumber();
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Si el elemento está en el viewport y no ha sido animado aún
            if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                animateNumber(entry.target);
                entry.target.setAttribute('data-animated', 'true'); // Marcar como animado
                observer.unobserve(entry.target); // Dejar de observar una vez animado
            }
        });
    }, observerOptions);

    metricNumbers.forEach(number => {
        observer.observe(number);
    });


    // --- Validación básica de formularios (ejemplo para formulario de contacto) ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevenir el envío real del formulario

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            let isValid = true;

            if (name === '') {
                alert('Por favor, ingresa tu nombre.');
                isValid = false;
            } else if (email === '' || !email.includes('@')) {
                alert('Por favor, ingresa un correo electrónico válido.');
                isValid = false;
            } else if (message === '') {
                alert('Por favor, escribe un mensaje.');
                isValid = false;
            }

            if (isValid) {
                alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
                contactForm.reset(); // Limpiar el formulario
            }
        });
    }
});
