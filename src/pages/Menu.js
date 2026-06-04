// ================================
// Menu.js
// Pantalla principal de navegación
// ================================

import { useApp } from '../context/AppContext';
import './Menu.css';

/**
 * Componente de menú principal.
 * Muestra las opciones de navegación disponibles.
 */
function Menu() {
  // Datos del usuario y función de navegación
  const { usuario, setPantalla } = useApp();

  return (
    <div className="menu-wrap">
      {/* Logo BC */}
      <div className="bc-logo">BC</div>

      {/* Bienvenida */}
      <p className="bc-bienvenida">
        ¡Bienvenida, <span>{usuario?.nombre}</span>!
      </p>

      {/* Botones de navegación */}
      <nav className="menu-nav">
        <button className="btn-menu" onClick={() => setPantalla('agendar')}>
          Agendar Citas
        </button>
        <button className="btn-menu" onClick={() => setPantalla('citas')}>
          Ver Citas
        </button>
        <button className="btn-menu" onClick={() => setPantalla('perfil')}>
          Perfil
        </button>
        <button className="btn-menu btn-cerrar" onClick={() => setPantalla('login')}>
          Cerrar Sesión
        </button>
      </nav>
    </div>
  );
}

export default Menu;
