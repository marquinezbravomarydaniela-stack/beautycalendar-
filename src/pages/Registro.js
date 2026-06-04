// ================================
// Registro.js
// Página de registro de nuevo usuario
// ================================

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Login.css';

/**
 * Componente de pantalla de Registro.
 * Permite crear una nueva cuenta de usuario.
 */
function Registro() {
  // Estados locales del formulario
  const [nombre, setNombre]     = useState('');
  const [correo, setCorreo]     = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [exito, setExito]       = useState('');

  // Función de navegación del contexto
  const { setPantalla } = useApp();

  /**
   * Maneja el registro del nuevo usuario.
   * Valida los campos e informa el resultado.
   */
  const handleRegistro = () => {
    // Validar campos vacíos
    if (!nombre || !correo || !password) {
      setError('Por favor complete todos los campos.');
      return;
    }

    // Validar formato de correo
    if (!correo.includes('@') || !correo.includes('.')) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }

    // Validar longitud de contraseña
    if (password.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres.');
      return;
    }

    // Registro exitoso
    setError('');
    setExito('✓ Cuenta creada. ¡Inicia sesión!');

    // Redirigir al login después de 2 segundos
    setTimeout(() => setPantalla('login'), 2000);
  };

  return (
    <div className="login-wrap">
      <div className="login-blob" />

      <div className="login-top">
        <h1 className="login-title">BEAUTY<br />CALENDAR</h1>
      </div>

      <div className="login-form">
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', color: 'var(--texto-med)', fontStyle: 'italic', textAlign: 'center' }}>
          Crear cuenta
        </p>

        {/* Campo nombre */}
        <div className="campo">
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
          />
        </div>

        {/* Campo correo */}
        <div className="campo">
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
          />
        </div>

        {/* Campo contraseña */}
        <div className="campo">
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        {/* Mensajes */}
        {error  && <p className="msg-error">{error}</p>}
        {exito  && <p className="msg-exito">{exito}</p>}

        <button className="btn-primary" onClick={handleRegistro}>
          Crear cuenta
        </button>

        <button className="btn-secondary" onClick={() => setPantalla('login')}>
          ← Volver al login
        </button>
      </div>
    </div>
  );
}

export default Registro;
