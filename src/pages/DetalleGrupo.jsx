import * as React from 'react';
import * as elementosUi from '../utils/elementosUi.jsx';

export default function DetalleGrupo({ grupo, actuaciones }) {
    const [integrantesVisible, setIntegrantesVisible] = React.useState(true);

    function mostrarOcultarIntegrantes() {
            setIntegrantesVisible(!integrantesVisible);
    }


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

                <section className="tarjeta-js">
                  <h2>Actuaciones del grupo</h2>
                  <ul className="lista-festival">
                      {listarActuaciones(grupo,actuaciones)}
                  </ul>
                </section>

                <div className="controles-js">
                  <button type="button" onClick={mostrarOcultarIntegrantes}>{integrantesVisible ? 'Ver integrantes' : 'Ocultar integrantes'}</button>
                    {!integrantesVisible ? (<ul className="lista-festival">{filas}</ul>) : null}

                </div>
            </div>
            <a className="enlace-festival" href="/cartel">Volver al cartel</a>
        </section>
    );
}

function listarActuaciones(grupo, actuaciones) {
    const filas = []
    for (const actuacion of actuaciones) {
        if (grupo.id !== actuacion.grupoId) continue;
        filas.push(<li className="fila-agenda" key={actuacion.id}>
                        <p>{actuacion.fecha} · {actuacion.hora} · Escenario {actuacion.escenario}</p>
                    </li>);
    }
    return (<>
        {filas}
        </>);
}