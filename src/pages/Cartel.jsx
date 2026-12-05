import * as elementosUi from '../utils/elementosUi.jsx';

export default function Cartel({ grupos }) {
    const filas = elementosUi.crearFilasGrupos(grupos);
    return (
        <section>
            <h1>Cartel del festival</h1>
            <ul className="rejilla-js lista-festival">
                {filas}
            </ul>
        </section>
    );
}