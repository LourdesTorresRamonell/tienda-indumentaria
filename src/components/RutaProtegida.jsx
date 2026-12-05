import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Spinner from './Spinner.jsx'

// Protege una ruta: solo entra un usuario logueado (o un admin si se indica "soloAdmin")
function RutaProtegida({ soloAdmin = false, children }) {
  const { usuario, cargando, esAdmin } = useAuth()
  const location = useLocation()

  if (cargando) return <Spinner texto="Verificando sesión..." />

  if (!usuario) return <Navigate to="/login" replace state={{ desde: location }} />

  if (soloAdmin && !esAdmin) {
    return (
      <section>
        <h2>Acceso restringido</h2>
        <p className="mensaje">Esta sección es solo para el administrador.</p>
        <Link className="boton" to="/">
          Volver al inicio
        </Link>
      </section>
    )
  }

  return children
}

export default RutaProtegida
