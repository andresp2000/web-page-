// JS para la página de contacto

document.addEventListener('DOMContentLoaded', function() {
    // Busca el formulario de contacto
    const form = document.querySelector('form');
    // Si existe el formulario, agrega un evento al enviar
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Evita que la página se recargue
            alert('¡Gracias por contactarnos! Pronto te responderemos.');
            form.reset(); // Limpia el formulario
        });
    }
});