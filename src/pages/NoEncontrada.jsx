import { Link } from 'react-router-dom'

function NoEncontrada() {
  return (
    <section>
      <h2 className="seccion__titulo">Página no encontrada</h2>
      <p className="mensaje">La dirección que buscás no existe.</p>
      <Link className="boton" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NoEncontrada
