// Efecto navbar + desvanecer título
window.addEventListener("scroll", function() {
  const navbar = document.getElementById("navbar");
  const titulo = document.getElementById("tituloNav");

  // Cambiar fondo y tamaño navbar
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Desvanecer título progresivamente
  let opacity = 1 - window.scrollY / 200; // a los 200px ya desaparece
  if (opacity < 0) opacity = 0;
  if (titulo) titulo.style.opacity = opacity;
});

// Simulación de envío de formulario
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Gracias por contactarnos. Te responderemos pronto.");
  });
}

// Reproducir/Pausar video al entrar/salir de pantalla con reinicio
const video = document.getElementById("videoMdp");

if (video) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        video.currentTime = 0; // reinicia desde el inicio
        video.play();
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 }); // cuando al menos el 50% esté visible

  observer.observe(video);
}