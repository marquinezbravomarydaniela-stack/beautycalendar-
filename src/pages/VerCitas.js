// ================================
// VerCitas.js
// Pantalla para ver y gestionar citas
// ================================

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import './Inner.css';

/**
 * Componente para visualizar las citas agendadas.
 * Permite cancelar citas con confirmación.
 */
function VerCitas() {
  // Citas y función eliminar del contexto
  const { citas, eliminarCita } = useApp();

  // Estado del modal de confirmación
  const [citaAEliminar, setCitaAEliminar] = useState(null);

  /**
   * Solicita confirmación antes de eliminar.
   * @param {number} id - ID de la cita
   */
  const pedirConfirmacion = (id) => {
    setCitaAEliminar(id);
  };

  /**
   * Confirma y ejecuta la eliminación de la cita.
   */
  const confirmarEliminar = () => {
    eliminarCita(citaAEliminar);
    setCitaAEliminar(null);
  };

  return (
    <div className="inner-wrap">
      {/* Encabezado con botón de regreso */}
      <Header titulo="Ver Citas" />

      {/* Lista de citas */}
      <div className="lista-citas">
        {citas.length === 0 ? (
          // Mensaje cuando no hay citas
          <div className="citas-vacio">
            <span>🗓</span>
            <p>No tienes citas agendadas</p>
          </div>
        ) : (
          // Renderizar cada cita
          citas.map(cita => (
            <div key={cita.id} className="cita-card">
              {/* Ícono del servicio */}
              <div className="cita-icono">{cita.icono}</div>

              {/* Información de la cita */}
              <div className="cita-info">
                <p className="cita-servicio">{cita.servicio}</p>
                <p className="cita-detalle">{cita.fecha} · {cita.hora}</p>
              </div>

              {/* Botón cancelar */}
              <button
                className="btn-cancelar-cita"
                onClick={() => pedirConfirmacion(cita.id)}
              >
                Cancelar
              </button>
            </div>
          ))
        )}
      </div>

      {/* Modal de confirmación */}
      {citaAEliminar && (
        <div className="modal-overlay">
          <div className="modal-box">
            <p>¿Deseas cancelar esta cita?</p>
            <div className="modal-btns">
              <button className="btn-confirmar" onClick={confirmarEliminar}>
                Sí, cancelar
              </button>
              <button className="btn-no" onClick={() => setCitaAEliminar(null)}>
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VerCitas;
