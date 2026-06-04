// ================================
// Login.js
// Página de inicio de sesión
// ================================

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Login.css';

/**
 * Componente de pantalla de Login.
 * Valida correo y contraseña antes de iniciar sesión.
 */
function Login() {
  // Estados locales del formulario
  const [correo, setCorreo]       = useState('');
  const [password, setPassword]   = useState('');
  const [error, setError]         = useState('');

  // Funciones del contexto global
  const { iniciarSesion, setPantalla } = useApp();

  /**
   * Maneja el envío del formulario de login.
   * Valida campos y llama a iniciarSesion del contexto.
   */
  const handleLogin = () => {
    // Validar campos vacíos
    if (!correo || !password) {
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

    // Limpiar error e iniciar sesión
    setError('');
    iniciarSesion(correo);
  };

  /**
   * Permite enviar el formulario con la tecla Enter.
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <div className="login-wrap">
      {/* Decoración de fondo */}
      <div className="login-blob" />

      {/* Título principal */}
      <div className="login-top">
        <h1 className="login-title">BEAUTY<br />CALENDAR</h1>
      </div>

      {/* Formulario de login */}
      <div className="login-form">

        {/* Campo correo */}
        <div className="campo">
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="email"
          />
        </div>

        {/* Campo contraseña */}
        <div className="campo">
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        {/* Mensaje de error */}
        {error && <p className="msg-error">{error}</p>}

        {/* Botón iniciar sesión */}
        <button className="btn-primary" onClick={handleLogin}>
          Iniciar Sesión
        </button>

        {/* Botón registrarse */}
        <button className="btn-secondary" onClick={() => setPantalla('registro')}>
          Registrarse
        </button>

        <p className="link-olvide">¿Olvidé mi contraseña?</p>
      </div>
    </div>
  );
}

export default Login;
