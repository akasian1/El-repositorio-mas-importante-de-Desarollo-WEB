// StrictMode ayuda a detectar problemas durante el desarrollo.
import { StrictMode } from 'react';
// createRoot conecta React con un elemento real de la página (el DOM).
import { createRoot } from 'react-dom/client';
// App es el componente que describe la interfaz de este primer paso.
import App from './App.jsx';
// Importar el CSS aplica estos estilos a la página.
import './index.css';
import * as apiFestival from './utils/apiFestival.js';

// Buscamos el contenedor declarado en index.html y creamos una raíz de React.
const root = createRoot(document.getElementById('root'));

const datosPagina = {};
if (window.location.pathname === '/cartel' || window.location.pathname === '/') {
    datosPagina.grupos = await apiFestival.listarGrupos();
}
if (window.location.pathname === '/detalle') {
    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get('id');
    datosPagina.grupo = null;
    if (id) datosPagina.grupo = await apiFestival.obtenerGrupo(id);
}
if (window.location.pathname === '/agenda' || window.location.pathname === '/' || window.location.pathname === '/detalle' || window.location.pathname === '/escenarios') {
    datosPagina.agenda = await apiFestival.listarAgenda();
}


// render muestra App dentro del contenedor. Las etiquetas con mayúscula
// representan componentes de React; las minúsculas representan elementos HTML.
root.render(
  <StrictMode>
    <App datosPagina={datosPagina} />
  </StrictMode>,
);
