// JS para la página de aplicaciones de IA

document.addEventListener('DOMContentLoaded', function() {
    // Ejemplo: alerta al hacer clic en un botón de la página
    const exploreBtn = document.querySelector('.hero-content .btn-primary');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            alert('¡Explora las aplicaciones de la Inteligencia Artificial!');
        });
    }

    // JS para la sección IA Creatividad: ejemplo de alerta al hacer clic en un enlace
    const creatividadLinks = document.querySelectorAll('.ia-creatividad-table a');
    creatividadLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Puedes personalizar este mensaje o eliminarlo si no lo necesitas
            // alert('Vas a salir a una aplicación externa de IA.');
        });
    });
});