import BotonAgregar from './BotonAgregar.jsx'
import { formatearPrecio } from '../utils/formato.js'
import { imagenAlternativa } from '../utils/imagen.js'

function Item({ producto, onSeleccionar }) {
  const { nombre, precio, stock, urlImagen, oferta } = producto

  return (
    <article className="item">
      <div
        className="item__clickable"
        role="button"
        tabIndex={0}
        aria-label={`Ver detalle de ${nombre}`}
        onClick={onSeleccionar}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSeleccionar()
          }
        }}
      >
        {oferta && <span className="etiqueta">Oferta</span>}
        <img className="item__img" src={urlImagen} alt={nombre} onError={imagenAlternativa} />
        <h3>{nombre}</h3>
        <p className="item__precio">{formatearPrecio(precio)}</p>
        <p>Stock: {stock}</p>
        <span className="item__ver">Ver detalle →</span>
      </div>
      <BotonAgregar producto={producto} />
    </article>
  )
}

export default Item
