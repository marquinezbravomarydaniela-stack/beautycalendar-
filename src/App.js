// ================================
// App.js
// Componente raíz de la aplicación
// Gestiona la navegación entre pantallas
// ================================

import { AppProvider, useApp } from './context/AppContext';

// Importar todas las pantallas
import Login    from './pages/Login';
import Registro from './pages/Registro';
import Menu     from './pages/Menu';
import Agendar  from './pages/Agendar';
import VerCitas from './pages/VerCitas';
import Perfil   from './pages/Perfil';

import './App.css';

/**
 * Componente de navegación.
 * Renderiza la pantalla activa según el estado global.
 */
function Navegacion() {
  const { pantalla } = useApp();

  // Mapa de pantallas disponibles
  const pantallas = {
    login:    <Login />,
    registro: <Registro />,
    menu:     <Menu />,
    agendar:  <Agendar />,
    citas:    <VerCitas />,
    perfil:   <Perfil />
  };

  // Renderizar pantalla activa
  return pantallas[pantalla] || <Login />;
}

/**
 * Componente principal de la aplicación.
 * Envuelve todo con el proveedor de contexto.
 */
function App() {
  return (
    <AppProvider>
      <Navegacion />
    </AppProvider>
  );
}

export default App;
