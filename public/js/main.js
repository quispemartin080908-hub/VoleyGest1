document.addEventListener('DOMContentLoaded', () => {
    console.log("VoleyGest iniciado correctamente.");

    if (document.querySelector('.user-table')) {
        obtenerUsuarios();
    }

    const formRegistro = document.querySelector('.config-box-register form');
    if (formRegistro) {
        formRegistro.addEventListener('submit', registrarJugador);
    }
});