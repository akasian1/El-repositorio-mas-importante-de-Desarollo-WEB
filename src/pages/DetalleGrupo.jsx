import * as elementosUi from '../utils/elementosUi.jsx';

export default function DetalleGrupo({ grupo }) {
    if (grupo === null) {
        return (
            <section>
                <h1>Grupo no encontrado</h1>
                <a className="enlace-festival" href="/cartel">Volver al cartel</a>
            </section>
        );
    }

    const filas = elementosUi.crearFilasIntegrantes(grupo.integrantes);
    return (
        <section>
            <h1>{grupo.nombre}</h1>
            <div className="tarjeta-js ficha-grupo">
                <img className="imagen-grupo"
                     src={'data:image/jpeg;base64,' + grupo.imagenBase64}
                     alt={'Imagen de ' + grupo.nombre} />
                <p className="introduccion">{grupo.descripcion}</p>
                <h2>Integrantes</h2>
                <ul>{filas}</ul>
            </div>
            <a className="enlace-festival" href="/cartel">Volver al cartel</a>
        </section>
    );
}