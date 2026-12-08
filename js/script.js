const formulario = document.getElementById('formularioMensaje');
const successMessage = document.getElementById('mensajeAceptado');

formulario.addEventListener('submit', function(event) {
	event.preventDefault(); 
	mensajeAceptado.style.opacity = '100';
	setTimeout(() => {
      mensajeAceptado.style.opacity = '0';
    }, 3000);
	formulario.reset(); 
	});