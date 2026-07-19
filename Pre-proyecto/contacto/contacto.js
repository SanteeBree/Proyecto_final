//Seleccionar los elementos
document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('formulariocontacto');
    const tunombre = document.getElementById('tunombre');
    const tucorreo = document.getElementById('tucorreo');
    const tumensaje = document.getElementById('tumensaje');

});

//Función mostrarEstadoCampo

const mostrarEstadoCampo = (input, esValido, mensaje = '') => {
    const padre = input.parentNode;
    const textoError = padre.querySelector('.texto-error');
    if (esValido) {
        padre.classList.remove('error');
        textoError.innerText = '';
    } else {
        padre.classList.add('error');
        textoError.innerText = mensaje;
    }
};

//Interceptar el submit y validar
const esCorreoValido = (correo) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
};

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    let formularioValido = true;

    if (tunombre.value.trim() === '') {
        mostrarEstadoCampo(tunombre, false, "Por favor, ingresa tu nombre.");
        formularioValido = false;
    } else {
        mostrarEstadoCampo(tunombre, true);
    }

    if (tucorreo.value.trim() === '') {
        mostrarEstadoCampo(tucorreo, false, "El correo electrónico es obligatorio.");
        formularioValido = false;
    } else if (!esCorreoValido(tucorreo.value.trim())) {
        mostrarEstadoCampo(tucorreo, false, "Ingresá un correo electrónico valido.");
        formularioValido = false;
    } else {
        mostrarEstadoCampo(tucorreo, true);
    }

    if (tumensaje.value.trim() === '') {
        mostrarEstadoCampo(tumensaje, false, "Por favor, ingresa tu mensaje.");
        formularioValido = false;
    } else {
        mostrarEstadoCampo(tumensaje, true);
    }

    if (formularioValido) {
        formulario.submit();
    }
});