// Spring Boot sirve la API en un puerto distinto del frontend de Vite.
const urlApi = 'http://127.0.0.1:8000/api';

export async function listarGrupos() {
    const respuesta = await fetch(urlApi + '/grupos');

    // fetch también recibe respuestas HTTP de error. Comprobamos el estado antes de leer el JSON.
    if (!respuesta.ok) {
        throw new Error('GET /api/grupos devolvió HTTP ' + respuesta.status + '.');
    }

    return respuesta.json();
}

export async function obtenerGrupo(id) {
    const respuesta = await fetch(urlApi + '/grupos/' + encodeURIComponent(id));

    // La ficha recibe null cuando la API indica que el grupo no existe.
    if (respuesta.status === 404) {
        return null;
    }

    if (!respuesta.ok) {
        throw new Error('La consulta del grupo devolvió HTTP ' + respuesta.status + '.');
    }

    return respuesta.json();
}

export async function listarAgenda() {
    const respuesta = await fetch(urlApi + '/agenda');

    if (!respuesta.ok) {
        throw new Error('GET /api/agenda devolvió HTTP ' + respuesta.status + '.');
    }

    return respuesta.json();
}