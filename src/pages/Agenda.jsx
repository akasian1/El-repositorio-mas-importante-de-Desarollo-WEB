import * as React from 'react';
import * as elementosUi from '../utils/elementosUi.jsx';

export default function Agenda({ actuaciones, fechas, escenarios }) {
    const [fecha, setFecha] = React.useState('');
    const [escenario, setEscenario] = React.useState('');
    const [orden, setOrden] = React.useState('asc');
    const [grupo, setGrupo] = React.useState('');
    const [favoritas, setFavoritas] = React.useState([]);

    function cambiarGrupo(evento){
        setGrupo(evento.target.value);
    }

    function cambiarFecha(evento) {
        setFecha(evento.target.value);
    }

    function cambiarEscenario(evento) {
        setEscenario(evento.target.value);
    }

    function cambiarOrden(evento) {
        setOrden(evento.target.value);
    }

    function marcarFavorita(evento) {
        // dataset devuelve texto. Los identificadores de la agenda son números.
        const id = Number(evento.currentTarget.dataset.id);

        // Comprobamos si estamos desmarcando o marcando un nuevo favorito.
        // En ambos casos entregamos a React un array nuevo.
        if (favoritas.includes(id)) {
            const noFavoritas = [];
            for (const favoritaId of favoritas) {
                if (favoritaId !== id) noFavoritas.push(favoritaId);
            }
            setFavoritas(noFavoritas);
        } else {
            const nuevasFavoritas = favoritas.slice();
            nuevasFavoritas.push(id);
            setFavoritas(nuevasFavoritas);
        }
    }

    const visibles = obtenerActuacionesVisibles(actuaciones, fecha, escenario, orden, grupo);
    const filas = elementosUi.crearFilasActuaciones(visibles, favoritas, marcarFavorita);

    return (
        <section>
            <h1>Agenda</h1>

            <div className="tarjeta-js filtros-agenda">
                <label>Fecha
                    <select value={fecha} onChange={cambiarFecha}>
                        <option value="">Todas las fechas</option>
                        {elementosUi.crearOpciones(fechas)}
                    </select>
                </label>

                <label>Escenario
                    <select value={escenario} onChange={cambiarEscenario}>
                        <option value="">Todos los escenarios</option>
                        {elementosUi.crearOpciones(escenarios)}
                    </select>
                </label>

                <label>Grupo
                  <input type="text" name="grupo" value={grupo} onChange={cambiarGrupo} />
                </label>

                <label>Orden
                    <select value={orden} onChange={cambiarOrden}>
                        <option value="asc">De más temprana a más tardía</option>
                        <option value="desc">De más tardía a más temprana</option>
                    </select>
                </label>


            </div>

            {filas.length === 0 ?
                (<p className="resultado-js">No hay actuaciones con esos filtros.</p>) :
                (<ul className="lista-festival">{filas}</ul>)}
        </section>
    );
}

function obtenerActuacionesVisibles(actuaciones, fecha, escenario, orden, grupo) {
    const visibles = [];
    for (const actuacion of actuaciones) {
        if (fecha !== '' && actuacion.fecha !== fecha) continue;
        if (escenario !== '' && actuacion.escenario !== escenario) continue;
        if (!actuacion.grupo.trim().toLowerCase().includes(grupo.trim().toLowerCase())) continue;
        visibles.push(actuacion);
    }

    // sort modifica el array nuevo de actuaciones visibles.
    visibles.sort(compararActuaciones);
    if (orden === 'desc') visibles.reverse();
    return visibles;
}

function compararActuaciones(a, b) {
    // Con AAAA-MM-DD y HH:mm, comparar el texto equivale a comparar el momento.
    const momentoA = a.fecha + ' ' + a.hora;
    const momentoB = b.fecha + ' ' + b.hora;
    if (momentoA === momentoB) return 0;
    return momentoA < momentoB ? -1 : 1;
}

