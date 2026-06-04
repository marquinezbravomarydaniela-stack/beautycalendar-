// ================================
// Perfil.js
// Pantalla de perfil del usuario
// ================================

import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import './Inner.css';

/**
 * Componente de perfil de usuario.
 * Muestra los datos del usuario autenticado.
 */
function Perfil() {
  // Datos del usuario y citas del contexto
  const { usuario, citas, cerrarSesion } = useApp();

  // Obtener la inicial del nombre para el avatar
  const inicial = usuario?.nombre?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="inner-wrap">
      {/* Encabezado con botón de regreso */}
      <Header titulo="Perfil" />

      {/* Avatar con inicial */}
      <div className="perfil-avatar">
        <div className="avatar-circulo">
          <span>{inicial}</span>
        </div>
      </div>

      {/* Datos del perfil */}
      <div className="perfil-datos">
        <div className="perfil-fila">
          <span className="perfil-label">Nombre</span>
          <span className="perfil-valor">{usuario?.nombre}</span>
        </div>
        <div className="perfil-fila">
          <span className="perfil-label">Correo</span>
          <span className="perfil-valor">{usuario?.correo}</span>
        </div>
        <div className="perfil-fila">
          <span className="perfil-label">Citas agendadas</span>
          <span className="perfil-valor">{citas.length}</span>
        </div>
      </div>

      {/* Botón cerrar sesión */}
      <button className="btn-guardar" style={{ marginTop: '28px' }} onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Perfil;
