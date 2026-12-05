import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'

const claseLink = ({ isActive }) => (isActive ? 'nav__link nav__link--activo' : 'nav__link')

function Nav() {
  const { usuario, esAdmin, cerrarSesion } = useAuth()
  const { totalUnidades } = useCarrito()
  const navigate = useNavigate()

  const handleSalir = async () => {
    await cerrarSesion()
    navigate('/')
  }

  return (
    <nav className="nav" aria-label="Navegación principal">
      <NavLink to="/" end className={claseLink}>
        Inicio
      </NavLink>
      <NavLink to="/productos" className={claseLink}>
        Productos
      </NavLink>
      <NavLink to="/nosotros" className={claseLink}>
        Nosotros
      </NavLink>
      <NavLink to="/carrito" className={claseLink}>
        Carrito
        {totalUnidades > 0 && <span className="nav__badge">{totalUnidades}</span>}
      </NavLink>
      {esAdmin && (
        <NavLink to="/admin" className={claseLink}>
          Gestión
        </NavLink>
      )}
      {usuario ? (
        <>
          <NavLink to="/perfil" className={claseLink}>
            Perfil
          </NavLink>
          <button type="button" className="nav__link nav__boton" onClick={handleSalir}>
            Salir
          </button>
        </>
      ) : (
        <NavLink to="/login" className={claseLink}>
          Ingresar
        </NavLink>
      )}
    </nav>
  )
}

export default Nav
