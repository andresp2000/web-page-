// Efecto interactivo: resalta la tarjeta al hacer clic y muestra el título en un alert
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.aplicacion-card');
  cards.forEach(card => {
    card.addEventListener('click', function () {
      // Remueve la clase activa de todas las tarjetas
      cards.forEach(c => c.classList.remove('aplicacion-card-activa'));
      // Agrega la clase activa a la tarjeta seleccionada
      card.classList.add('aplicacion-card-activa');
      // Muestra el título de la tarjeta en un alert (puedes cambiar esto por un modal o toast)
      const titulo = card.querySelector('h3');
      if (titulo) {
        alert(`Seleccionaste: ${titulo.textContent}`);
      }
    });
  });
});