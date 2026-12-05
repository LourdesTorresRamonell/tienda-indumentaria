import BotonAgregar from './BotonAgregar.jsx'
import { formatearPrecio } from '../utils/formato.js'
import { imagenAlternativa } from '../utils/imagen.js'

function ItemDetail({ producto, onCerrar }) {
  const { nombre, precio, stock, urlImagen, descripcion, oferta } = producto

  return (
    <div className="detalle">
      <img className="detalle__img" src={urlImagen} alt={nombre} onError={imagenAlternativa} />
      <div className="detalle__info">
        {oferta && <span className="etiqueta etiqueta--inline">Oferta</span>}
        <h2>{nombre}</h2>
        <p className="detalle__precio">{formatearPrecio(precio)}</p>
        <p className="detalle__descripcion">{descripcion || 'Sin descripción disponible.'}</p>
        <p className="detalle__stock">Stock disponible: {stock} unidades</p>
        <div className="detalle__acciones">
          <BotonAgregar producto={producto} />
          <button type="button" className="boton boton--secundario" onClick={onCerrar}>
            Volver
          </button>
        </div>
      </div>
    </div>
  )
}

export default ItemDetail
