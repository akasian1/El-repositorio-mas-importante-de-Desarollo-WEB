export function crearFilasGrupos(grupos) {
    const filas = [];

    for (const grupo of grupos) {
        filas.push(
            <li key={grupo.id} className="tarjeta-js fila-grupo">
                <img className="imagen-grupo"
                     src={'data:image/jpeg;base64,' + grupo.imagenBase64}
                     alt={'Imagen de ' + grupo.nombre} />
                <div className="datos-grupo">
                    <span>{grupo.nombre}</span>
                    <a className="enlace-festival" href={'/detalle?id=' + grupo.id}>Ver detalle</a>
                </div>
            </li>
        );
    }
    return filas;
}

export function crearFilasIntegrantes(integrantes) {
    const filas = [];
    for (const integrante of integrantes) {
        filas.push(<li key={integrante.id}>{integrante.nombre}</li>);
    }
    return filas;
}

export function crearOpciones(opciones) {
    const filas = [];
    for (const opcion of opciones) {
        if (typeof opcion === 'string') {
            filas.push(<option key={opcion} value={opcion}>{opcion}</option>)
            continue;
        }

        filas.push(<option key={opcion.id} value={opcion.nombre}>{opcion.nombre}</option>);
    }
    return filas;
}

export function crearFilasActuaciones(actuaciones, favoritas, marcarFavorita) {
    const filas = [];

    for (const actuacion of actuaciones) {
        const esFavorita = favoritas.includes(actuacion.id);
        filas.push(
            <li key={actuacion.id} className={'tarjeta-js fila-agenda' + (esFavorita ? ' actuacion-favorita' : '')}>
                <div>
                    <strong>{actuacion.grupo}</strong>
                    <p>{actuacion.fecha} · {actuacion.hora} · {actuacion.escenario}</p>
                </div>

                <button type="button"
                        data-id={actuacion.id}
                        onClick={marcarFavorita}>
                    {esFavorita ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                </button>
            </li>
        );
    }

    return filas;
}