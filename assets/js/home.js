// Animación de aparición (timeline de experiencia) mediante IntersectionObserver.
// Evita el listener de scroll continuo y es más ligero y preciso.
document.addEventListener('DOMContentLoaded', function () {
    var elements = document.querySelectorAll('[data-aos]');

    // Navegadores sin soporte: mostrar todo directamente
    if (!('IntersectionObserver' in window)) {
        elements.forEach(function (el) { el.classList.add('aos-animate'); });
        return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(function (el) { observer.observe(el); });
});
