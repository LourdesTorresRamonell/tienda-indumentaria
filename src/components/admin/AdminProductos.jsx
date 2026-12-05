import { useState } from 'react'
import Modal from '../Modal.jsx'
import Spinner from '../Spinner.jsx'
import MensajeError from '../MensajeError.jsx'
import ProductoForm from './ProductoForm.jsx'
import { useDatos } from '../../hooks/useDatos.js'
import { eliminarProducto, obtenerProductos } from '../../services/productosService.js'
import { mensajeError } from '../../utils/errores.js'
import { formatearPrecio } from '../../utils/formato.js'
import { imagenAlternativa } from '../../utils/imagen.js'

function AdminProductos() {
  const { datos: productos, cargando, error, recargar } = useDatos(obtenerProductos)
  const [formAbierto, setFormAbierto] = useState(false)
  const [productoEditando, setProductoEditando] = useState(null) // null = producto nuevo
  const [exito, setExito] = useState('')
  const [errorAccion, setErrorAccion] = useState('')

  const abrirNuevo = () => {
    setProductoEditando(null)
    setFormAbierto(true)
  }

  const abrirEditar = (producto) => {
    setProductoEditando(producto)
    setFormAbierto(true)
  }

  const handleGuardado = () => {
    setFormAbierto(false)
    setErrorAccion('')
    setExito(productoEditando ? 'Producto actualizado correctamente.' : 'Producto creado correctamente.')
    recargar()
  }

  const handleEliminar = async (producto) => {
    if (!window.confirm(`¿Seguro que querés eliminar "${producto.nombre}"?`)) return

    setExito('')
    setErrorAccion('')
    try {
      await eliminarProducto(producto.id)
      setExito('Producto eliminado correctamente.')
      recargar()
    } catch (err) {
      setErrorAccion(mensajeError(err))
    }
  }

  return (
    <div>
      <div className="seccion__encabezado">
        <h3>Lista de productos</h3>
        <button type="button" className="boton" onClick={abrirNuevo}>
          + Nuevo producto
        </button>
      </div>

      {exito && (
        <p className="mensaje mensaje--ok" role="status">
          {exito}
        </p>
      )}
      {errorAccion && <MensajeError mensaje={errorAccion} />}

      {cargando && <Spinner texto="Cargando productos..." />}
      {error && <MensajeError mensaje={error} onReintentar={recargar} />}

      {!cargando && !error && productos.length === 0 && (
        <p className="mensaje">
          No hay productos. Creá uno nuevo o cargá los datos de ejemplo al final de la página.
        </p>
      )}

      <ul className="filas">
        {productos.map((producto) => (
          <li className="fila" key={producto.id}>
            <img
              className="fila__img"
              src={producto.urlImagen}
              alt={producto.nombre}
              onError={imagenAlternativa}
            />
            <div className="fila__info">
              <h4>
                {producto.nombre}
                {producto.oferta && <span className="etiqueta etiqueta--inline">Oferta</span>}
              </h4>
              <p>
                {formatearPrecio(producto.precio)} · Stock: {producto.stock}
              </p>
            </div>
            <div className="fila__acciones">
              <button
                type="button"
                className="boton boton--secundario boton--chico"
                onClick={() => abrirEditar(producto)}
              >
                Editar
              </button>
              <button
                type="button"
                className="boton boton--peligro boton--chico"
                onClick={() => handleEliminar(producto)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>

      {formAbierto && (
        <Modal
          titulo={productoEditando ? 'Editar producto' : 'Nuevo producto'}
          onCerrar={() => setFormAbierto(false)}
        >
          <h2>{productoEditando ? 'Editar producto' : 'Nuevo producto'}</h2>
          <ProductoForm
            producto={productoEditando}
            onGuardado={handleGuardado}
            onCancelar={() => setFormAbierto(false)}
          />
        </Modal>
      )}
    </div>
  )
}

export default AdminProductos
