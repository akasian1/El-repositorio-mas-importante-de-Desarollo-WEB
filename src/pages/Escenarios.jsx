export default function Escenarios({ escenarios, actuaciones }) {
    return(
        <section>
            <h1>Programación por escenarios</h1>
            <div class="rejilla-js">
                {crearBloquesEscenarios(escenarios, actuaciones)}
            </div>
        </section>
        )
}


function crearBloquesEscenarios(escenarios, actuaciones) {

    const filas = []
        for (const escenario of escenarios) {
                filas.push(
                        <section class="tarjeta-js">
                          <h2>Escenario {escenario.nombre}</h2>
                          <p>{calcularActuacionesEscenario(escenario, actuaciones)} actuaciones</p>
                          <ul class="lista-festival">
                            {crearFilasActuacionesEscenario(escenario, actuaciones)}
                          </ul>
                        </section>
                    );
            }

    return (<>{filas}</>)

}

function calcularActuacionesEscenario(escenario, actuaciones) {
        const actuacionesEscenario = []
        for (const actuacion of actuaciones) {
                if (escenario.id !== actuacion.escenarioId) continue;
                actuacionesEscenario.push(actuacion);
            }
        return actuacionesEscenario.length
    }


function crearFilasActuacionesEscenario(escenario, actuaciones) {
    const filas = []
    for (const actuacion of actuaciones) {
            if (escenario.id !== actuacion.escenarioId) continue;
            filas.push(
                <li class="fila-agenda">
                    <div>
                        <strong>{actuacion.grupo}</strong>
                        <p>{actuacion.fecha} · {actuacion.hora}</p>
                    </div>
                </li>
                );
        }

    return (<>{filas}</>)
}