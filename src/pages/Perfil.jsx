import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Perfil() {
  const { usuario, esAdmin, cerrarSesion } = useAuth()
  const navigate = useNavigate()

  const handleSalir = async () => {
    await cerrarSesion()
    navigate('/')
  }

  return (
    <section className="tarjeta-form">
      <h2>Mi perfil</h2>

      <dl className="perfil">
        <dt>Nombre</dt>
        <dd>{usuario.displayName || 'Sin nombre'}</dd>
        <dt>Email</dt>
        <dd>{usuario.email}</dd>
        <dt>Rol</dt>
        <dd>{esAdmin ? 'Administrador' : 'Cliente'}</dd>
      </dl>

      <div className="perfil__acciones">
        {esAdmin && (
          <Link className="boton" to="/admin">
            Ir a la gestión
          </Link>
        )}
        <button type="button" className="boton boton--secundario" onClick={handleSalir}>
          Cerrar sesión
        </button>
      </div>
    </section>
  )
}

export default Perfil
