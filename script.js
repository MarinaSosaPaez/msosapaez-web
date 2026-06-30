document.addEventListener('DOMContentLoaded', () => {
    
    // --- Hover Reveal para Proyectos (Awwwards Style) ---
    const projectItems = document.querySelectorAll('.project-item');
    const projectsSection = document.getElementById('proyectos');
    const projectsBg = document.getElementById('projects-bg');

    projectItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const bgImage = item.getAttribute('data-bg');
            if (bgImage) {
                projectsBg.style.backgroundImage = bgImage;
                projectsSection.classList.add('is-hovering');
            }
        });

        item.addEventListener('mouseleave', () => {
            // Se podría remover la clase para volver a negro, o dejar la última imagen
            projectsSection.classList.remove('is-hovering');
        });
    });

    // --- Smooth Scroll para links de la navegación ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});
