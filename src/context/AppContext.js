// ================================
// AppContext.js
// Contexto global de la aplicación
// Maneja el estado compartido entre componentes
// ================================

import { createContext, useContext, useState } from 'react';

// Crear el contexto
const AppContext = createContext();

/**
 * Proveedor del contexto global.
 * Envuelve toda la aplicación y comparte el estado.
 * 
 * @param {ReactNode} children - Componentes hijos
 */
export function AppProvider({ children }) {
  // Estado del usuario autenticado
  const [usuario, setUsuario] = useState(null);

  // Estado de la pantalla actual
  const [pantalla, setPantalla] = useState('login');

  // Lista de citas agendadas
  const [citas, setCitas] = useState([]);

  // Contador para IDs únicos de citas
  const [contadorCitas, setContadorCitas] = useState(0);

  /**
   * Inicia sesión con los datos del usuario.
   * @param {string} correo - Correo del usuario
   */
  const iniciarSesion = (correo) => {
    const nombre = correo.split('@')[0];
    setUsuario({
      nombre: nombre.charAt(0).toUpperCase() + nombre.slice(1),
      correo
    });
    setPantalla('menu');
  };

  /**
   * Cierra la sesión y limpia el estado.
   */
  const cerrarSesion = () => {
    setUsuario(null);
    setCitas([]);
    setPantalla('login');
  };

  /**
   * Agrega una nueva cita a la lista.
   * @param {Object} cita - Datos de la cita
   */
  const agregarCita = (cita) => {
    const nuevaId = contadorCitas + 1;
    setContadorCitas(nuevaId);
    setCitas(prev => [...prev, { ...cita, id: nuevaId }]);
  };

  /**
   * Elimina una cita por su ID.
   * @param {number} id - ID de la cita a eliminar
   */
  const eliminarCita = (id) => {
    setCitas(prev => prev.filter(c => c.id !== id));
  };

  // Valores expuestos al contexto
  const valor = {
    usuario,
    pantalla,
    setPantalla,
    citas,
    iniciarSesion,
    cerrarSesion,
    agregarCita,
    eliminarCita
  };

  return (
    <AppContext.Provider value={valor}>
      {children}
    </AppContext.Provider>
  );
}

/**
 * Hook personalizado para acceder al contexto.
 * @returns {Object} Estado y funciones globales
 */
export function useApp() {
  return useContext(AppContext);
}
