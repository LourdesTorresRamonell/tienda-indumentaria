import { Link } from 'react-router-dom'
import ItemListContainer from '../components/ItemListContainer.jsx'

function Inicio() {
  return (
    <>
      <ItemListContainer titulo="Productos en oferta" soloOfertas />
      <div className="centrado">
        <Link className="boton" to="/productos">
          Ver todos los productos
        </Link>
      </div>
    </>
  )
}

export default Inicio
