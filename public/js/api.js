// js/api.js

async function obtenerUsuarios() {
    let { data: jugadores, error } = await supabaseClient
        .from('jugadores')
        .select('*')
        .order('id', { ascending: false });

    if (error) {
        console.error("Error al obtener los jugadores:", error);
        return;
    }
    renderizarTablaJugadores(jugadores);
}

function renderizarTablaJugadores(jugadores) {
    const tbody = document.querySelector('.user-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (!jugadores || jugadores.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No hay jugadores registrados.</td></tr>';
        return;
    }

    jugadores.forEach(jugador => {
        const fila = `
            <tr>
                <td><strong>${jugador.nombre_completo}</strong></td>
                <td>DNI: ${jugador.dni}</td>
                <td><span class="badge badge-trainer">${jugador.categoria}</span></td>
                <td>${jugador.posicion || 'No especificada'}</td>
                <td class="status-active"><i class="fas fa-circle status-icon"></i> ${jugador.estado || 'Activo'}</td>
                <td>
                    <button class="btn-action" onclick="editarJugador(${jugador.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-action delete" onclick="eliminarJugador(${jugador.id})"><i class="fas fa-trash-alt"></i></button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

async function registrarJugador(event) {
    event.preventDefault();
    const form = event.target;
    const inputs = form.querySelectorAll('input');
    
    if (inputs.length < 3) {
        alert("Faltan campos por completar en el formulario.");
        return;
    }

    const nombre = inputs[0].value.trim();
    const dni = inputs[1].value.trim();
    const categoria = inputs[2].value.trim();

    const { data, error } = await supabaseClient
        .from('jugadores')
        .insert([
            { nombre_completo: nombre, dni: dni, categoria: categoria }
        ]);

    if (error) {
        alert("Error al registrar el jugador: " + error.message);
        console.error(error);
        return;
    }

    alert("¡Jugador registrado con éxito!");
    window.location.href = 'usuarios.html';
}

async function eliminarJugador(id) {
    const confirmar = confirm("¿Estás seguro de eliminar este registro?");
    if (!confirmar) return;

    const { error } = await supabaseClient
        .from('jugadores')
        .delete()
        .eq('id', id);

    if (error) {
        alert("Error al eliminar: " + error.message);
        return;
    }
    
    alert("Jugador eliminado con éxito.");
    obtenerUsuarios();
}