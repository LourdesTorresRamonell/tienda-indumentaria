import { useCarrito } from '../context/CarritoContext.jsx'

// Botón "Agregar al carrito": no deja agregar más unidades que el stock disponible
function BotonAgregar({ producto }) {
  const { agregar, cantidadEnCarrito } = useCarrito()
  const stock = Number(producto.stock)
  const enCarrito = cantidadEnCarrito(producto.id)
  const sinStock = stock <= 0
  const llegoAlMaximo = !sinStock && enCarrito >= stock

  let texto = 'Agregar al carrito'
  if (sinStock) texto = 'Sin stock'
  else if (llegoAlMaximo) texto = 'Máximo en el carrito'

  return (
    <div className="agregar">
      <button
        type="button"
        className="boton boton--bloque"
        onClick={() => agregar(producto)}
        disabled={sinStock || llegoAlMaximo}
      >
        {texto}
      </button>
      {enCarrito > 0 && <small className="agregar__estado">En tu carrito: {enCarrito}</small>}
    </div>
  )
}

export default BotonAgregar
