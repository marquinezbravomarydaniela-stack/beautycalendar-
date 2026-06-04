// ================================
// Agendar.js
// Pantalla para agendar nuevas citas
// ================================

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import './Inner.css';

// Lista de servicios disponibles
const SERVICIOS = [
  { valor: 'Cabello',    icono: '💇' },
  { valor: 'Facial',     icono: '🧖' },
  { valor: 'Maquillaje', icono: '💄' },
  { valor: 'Manicure',   icono: '💅' },
  { valor: 'Pedicure',   icono: '💅' },
  { valor: 'Depilación', icono: '✨' },
];

/**
 * Componente para agendar una nueva cita.
 * Valida todos los campos antes de guardar.
 */
function Agendar() {
  // Estados del formulario
  const [servicio, setServicio] = useState('');
  const [fecha, setFecha]       = useState('');
  const [hora, setHora]         = useState('');
  const [error, setError]       = useState('');
  const [exito, setExito]       = useState('');

  // Función para agregar cita del contexto
  const { agregarCita } = useApp();

  /**
   * Formatea la fecha de YYYY-MM-DD a DD/MM/YYYY.
   * @param {string} f - Fecha en formato YYYY-MM-DD
   * @returns {string} Fecha formateada
   */
  const formatearFecha = (f) => {
    const [a, m, d] = f.split('-');
    return `${d}/${m}/${a}`;
  };

  /**
   * Formatea la hora de HH:MM a HH:MM AM/PM.
   * @param {string} h - Hora en formato HH:MM
   * @returns {string} Hora formateada
   */
  const formatearHora = (h) => {
    const [hh, mm] = h.split(':');
    const num = parseInt(hh);
    const periodo = num >= 12 ? 'PM' : 'AM';
    const h12 = num % 12 || 12;
    return `${h12}:${mm} ${periodo}`;
  };

  /**
   * Guarda la cita validando todos los campos.
   */
  const handleGuardar = () => {
    // Validar campos vacíos
    if (!servicio || !fecha || !hora) {
      setError('Complete todos los campos para agendar.');
      return;
    }

    // Validar que no sea fecha pasada
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaCita = new Date(fecha + 'T00:00:00');
    if (fechaCita < hoy) {
      setError('No puedes agendar en una fecha pasada.');
      return;
    }

    // Buscar ícono del servicio seleccionado
    const servicioObj = SERVICIOS.find(s => s.valor === servicio);

    // Agregar la cita al contexto global
    agregarCita({
      servicio,
      icono:  servicioObj?.icono || '📅',
      fecha:  formatearFecha(fecha),
      hora:   formatearHora(hora)
    });

    // Mostrar éxito y limpiar formulario
    setError('');
    setExito(`✓ ¡Cita de ${servicio} agendada!`);
    setServicio('');
    setFecha('');
    setHora('');

    setTimeout(() => setExito(''), 3000);
  };

  return (
    <div className="inner-wrap">
      {/* Encabezado con botón de regreso */}
      <Header titulo="Agendar citas" />

      {/* Formulario */}
      <div className="form-inner">

        {/* Selector de servicio */}
        <div className="campo-inner">
          <label>Seleccionar Servicio</label>
          <select value={servicio} onChange={e => setServicio(e.target.value)}>
            <option value="">— Elige un servicio —</option>
            {SERVICIOS.map(s => (
              <option key={s.valor} value={s.valor}>
                {s.icono} {s.valor}
              </option>
            ))}
          </select>
        </div>

        {/* Selector de fecha */}
        <div className="campo-inner">
          <label>Seleccionar Fecha</label>
          <input
            type="date"
            value={fecha}
            onChange={e => setFecha(e.target.value)}
          />
        </div>

        {/* Selector de hora */}
        <div className="campo-inner">
          <label>Seleccionar Hora</label>
          <input
            type="time"
            value={hora}
            onChange={e => setHora(e.target.value)}
          />
        </div>

        {/* Mensajes de validación */}
        {error && <p className="msg-error">{error}</p>}
        {exito && <p className="msg-exito">{exito}</p>}

        {/* Botón guardar */}
        <button className="btn-guardar" onClick={handleGuardar}>
          Guardar Citas
        </button>
      </div>
    </div>
  );
}

export default Agendar;
