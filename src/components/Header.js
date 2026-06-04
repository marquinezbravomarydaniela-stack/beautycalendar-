// ================================
// Header.js
// Componente de encabezado reutilizable
// para pantallas interiores
// ================================

import { useApp } from '../context/AppContext';
import './Header.css';

/**
 * Componente Header reutilizable.
 * Muestra logo BC, botón de regreso y título.
 * 
 * @param {string} titulo - Título de la pantalla
 */
function Header({ titulo }) {
  // Función de navegación del contexto
  const { setPantalla } = useApp();

  return (
    <>
      {/* Fila superior con logo y botón back */}
      <div className="inner-header">
        <button className="btn-back" onClick={() => setPantalla('menu')}>
          ←
        </button>
        <div className="bc-logo-small">BC</div>
        <div style={{ width: '36px' }} />
      </div>

      {/* Título de la pantalla */}
      <h2 className="inner-title">{titulo}</h2>
    </>
  );
}

export default Header;
