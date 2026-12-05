import { useState } from 'react'
import Item from './Item.jsx'
import ItemDetail from './ItemDetail.jsx'
import Modal from './Modal.jsx'
import Spinner from './Spinner.jsx'
import MensajeError from './MensajeError.jsx'
import { useDatos } from '../hooks/useDatos.js'
import { obtenerProductos, obtenerProductosEnOferta } from '../services/productosService.js'

// Con soloOfertas muestra los productos con oferta: true; si no, muestra todos
function ItemListContainer({ titulo, soloOfertas = false }) {
  const {
    datos: productos,
    cargando,
    error,
    recargar,
  } = useDatos(soloOfertas ? obtenerProductosEnOferta : obtenerProductos)
  const [seleccionado, setSeleccionado] = useState(null)

  return (
    <section>
      <h2 className="seccion__titulo">{titulo}</h2>

      {cargando && <Spinner texto="Cargando productos..." />}
      {error && <MensajeError mensaje={error} onReintentar={recargar} />}

      {!cargando && !error && productos.length === 0 && (
        <p className="mensaje">
          {soloOfertas
            ? 'No hay productos en oferta por el momento.'
            : 'Todavía no hay productos cargados.'}
        </p>
      )}

      <div className="lista">
        {productos.map((producto) => (
          <Item
            key={producto.id}
            producto={producto}
            onSeleccionar={() => setSeleccionado(producto)}
          />
        ))}
      </div>

      {seleccionado && (
        <Modal titulo={seleccionado.nombre} ancho="ancho" onCerrar={() => setSeleccionado(null)}>
          <ItemDetail producto={seleccionado} onCerrar={() => setSeleccionado(null)} />
        </Modal>
      )}
    </section>
  )
}

export default ItemListContainer
