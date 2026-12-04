window.addEventListener('DOMContentLoaded', () => {
    const rolActual = localStorage.getItem('voleygest_rol'); // 'Administrador' o 'Jugador'

    if (rolActual && rolActual.toLowerCase() === 'jugador') {
        console.log("Modo Jugador activado: Ocultando toma de asistencia activa.");

        // 1. Si estamos en la página de registrar jugadores, ocultar el formulario de alta
        if (window.location.href.includes('registrar-usuario')) {
            const formReg = document.querySelector('#formRegistroJugador, .registro-container, form');
            if (formReg) formReg.style.display = 'none';
        }

        // 2. Si estamos en la página de Asistencia, ocultar tablas y selectores superiores, dejando solo las tarjetas de historial
        if (window.location.href.includes('asistencia')) {
            // Ocultamos las tarjetas de categorías superiores, tablas de jugadores y botones de pase de lista
            const elementosAOcultar = document.querySelectorAll('.card, .user-table, .select-custom, label, form, h2 + div > div');
            elementosAOcultar.forEach(el => {
                // Nos aseguramos de no ocultar la sección ni las tarjetas del historial inferior
                if (!el.closest('#gridTarjetasHistorial') && !el.closest('.stats-section') && !el.innerHTML.includes('Registro de asistencias')) {
                    el.style.display = 'none';
                }
            });

            // Ocultar selectores o contenedores principales de arriba si persisten
            const selectorCategoria = document.querySelector('.main-content .content > div:first-of-type');
            if (selectorCategoria && !selectorCategoria.querySelector('#gridTarjetasHistorial')) {
                selectorCategoria.style.display = 'none';
            }
        }

        // 3. Ocultar botones generales de guardado o envío en otras páginas
        const botonesGuardar = document.querySelectorAll('.btn-save, button[type="submit"], .btn-registro-pro');
        botonesGuardar.forEach(btn => btn.style.display = 'none');

        // 4. Mostrar aviso visual superior indicando el modo vista
        const mainContent = document.querySelector('.main-content .content') || document.body;
        const aviso = document.createElement('div');
        aviso.innerHTML = '<i class="fas fa-eye"></i> <strong>Modo de Visualización</strong> ';
        aviso.style.cssText = 'background: rgba(0, 210, 255, 0.15); border: 1px solid #00d2ff; color: #00d2ff; padding: 10px 15px; border-radius: 8px; margin-bottom: 20px; font-size: 13px; text-align: center; z-index: 9999; position: relative;';
        if (mainContent.firstChild) {
            mainContent.insertBefore(aviso, mainContent.firstChild);
        } else {
            mainContent.appendChild(aviso);
        }
    }
});