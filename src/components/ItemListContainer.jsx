import { useState, useEffect } from 'react'
import Item from './Item.jsx'
import ItemDetail from './ItemDetail.jsx'
import Modal from './Modal.jsx'
import ProductForm from './ProductForm.jsx'

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [modalFormAbierto, setModalFormAbierto] = useState(false)
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)

  useEffect(() => {
    fetch('/productos.json')
      .then((respuesta) => respuesta.json())
      .then((data) => setProductos(data))
      .catch((error) => console.error('Error al cargar productos:', error))
  }, [])

  const agregarProducto = (nuevo) => {
    setProductos((actuales) => [...actuales, nuevo])
  }

  return (
    <section id="productos">
      <div className="seccion__encabezado">
        <h2>Productos</h2>
        <button className="boton" onClick={() => setModalFormAbierto(true)}>
          + Agregar producto
        </button>
      </div>

      <div className="lista">
        {productos.map((producto) => (
          <Item
            key={producto.id}
            id={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
            stock={producto.stock}
            urlImagen={producto.urlImagen}
            onSeleccionar={() => setProductoSeleccionado(producto)}
          />
        ))}
      </div>

      {modalFormAbierto && (
        <Modal titulo="Agregar producto" onCerrar={() => setModalFormAbierto(false)}>
          <h2>Nuevo producto</h2>
          <ProductForm
            proximoId={String(productos.length + 1)}
            onProductoCreado={agregarProducto}
            onCerrar={() => setModalFormAbierto(false)}
          />
        </Modal>
      )}

      {productoSeleccionado && (
        <Modal
          titulo={productoSeleccionado.nombre}
          ancho="ancho"
          onCerrar={() => setProductoSeleccionado(null)}
        >
          <ItemDetail
            producto={productoSeleccionado}
            onCerrar={() => setProductoSeleccionado(null)}
          />
        </Modal>
      )}
    </section>
  )
}

export default ItemListContainer
