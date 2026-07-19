//Recuperar los datos de DOM

const campoNombre = document.getElementById('tunombre');
const campoCorreo = document.getElementById('tucorreo');
const campoMensaje = document.getElementById('tumensaje');
const formulario = document.getElementById('formulariocontacto');

//Cargar datos guardados al abrir la página

document.addEventListener('DOMContentLoaded', () => {
    // localStorage : nombre y correo persisten ente visitas
    campoNombre.value = localStorage.getItem('contacto_nombre' || '');
    campoCorreo.value = localStorage.getItem('contacto_correo' || '');
    // sessionStorage : asunto y mensaje  solo duran esta sesion
    campoMensaje.value = sessionStorage.getItem('contacto_mensaje' || '');

})

//Guardar mientras el usuario escribe
//localStorage guardamos nombre y correo en cada tecla que el usuario presiona
campoNombre.addEventListener('input', () => {
    localStorage.setItem('contacto_nombre', campoNombre.value);
});

campoCorreo.addEventListener('input', () => {
    localStorage.setItem('contacto_correo', campoCorreo.value);
});

//sessionStorage guardamos asunto y mensaje en cada tecla que el usuario presiona
campoMensaje.addEventListener('input', () => {
    sessionStorage.setItem('contacto_mensaje', campoMensaje.value);
});

//Limpiar datos al enviar el formulario
formulario.addEventListener('submit', () => {
    // Limpiar localStorage
    localStorage.removeItem('contacto_nombre');
    localStorage.removeItem('contacto_correo');
    // Limpiar sessionStorage
    sessionStorage.removeItem('contacto_mensaje');
});