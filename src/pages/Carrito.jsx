import { Link } from 'react-router-dom'
import CuponCarrito from '../components/CuponCarrito.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'
import { formatearPrecio } from '../utils/formato.js'
import { imagenAlternativa } from '../utils/imagen.js'

function Carrito() {
  const { items, cupon, eliminar, vaciar, totalUnidades, subtotal, montoDescuento, totalPrecio } =
    useCarrito()

  if (items.length === 0) {
    return (
      <section>
        <h2 className="seccion__titulo">Tu carrito</h2>
        <p className="mensaje">Tu carrito está vacío.</p>
        <Link className="boton" to="/productos">
          Ver productos
        </Link>
      </section>
    )
  }

  return (
    <section>
      <div className="seccion__encabezado">
        <h2>Tu carrito</h2>
        <button type="button" className="boton boton--secundario" onClick={vaciar}>
          Vaciar carrito
        </button>
      </div>

      <ul className="filas">
        {items.map((item) => (
          <li className="fila" key={item.clave}>
            <img className="fila__img" src={item.urlImagen} alt={item.nombre} onError={imagenAlternativa} />
            <div className="fila__info">
              <h3>{item.nombre}</h3>
              <p>Talle: {item.talle}</p>
              <p>
                {formatearPrecio(item.precio)} × {item.cantidad}
              </p>
            </div>
            <p className="fila__subtotal">{formatearPrecio(item.precio * item.cantidad)}</p>
            <button
              type="button"
              className="boton boton--secundario boton--chico"
              onClick={() => eliminar(item.clave)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <CuponCarrito />

      <div className="carrito__total">
        <p>
          {totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}
        </p>
        <div className="carrito__montos">
          {cupon && (
            <>
              <p>Subtotal: {formatearPrecio(subtotal)}</p>
              <p className="carrito__descuento">
                Descuento ({cupon.codigo} - {cupon.descuento}%): -{formatearPrecio(montoDescuento)}
              </p>
            </>
          )}
          <p>
            Total: <strong>{formatearPrecio(totalPrecio)}</strong>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Carrito
