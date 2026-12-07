import { useState } from 'react'
import { useCarrito } from '../context/CarritoContext.jsx'
import { TALLES } from '../data/talles.js'

// Elección de talle y botón "Agregar al carrito".
// No deja agregar más unidades que el stock disponible (el stock es por producto, sumando todos los talles).
function BotonAgregar({ producto }) {
  const { agregar, cantidadEnCarrito } = useCarrito()
  const [talle, setTalle] = useState('')
  const [aviso, setAviso] = useState('')
  const stock = Number(producto.stock)
  const enCarrito = cantidadEnCarrito(producto.id)
  const sinStock = stock <= 0
  const llegoAlMaximo = !sinStock && enCarrito >= stock

  let texto = 'Agregar al carrito'
  if (sinStock) texto = 'Sin stock'
  else if (llegoAlMaximo) texto = 'Máximo en el carrito'

  const elegirTalle = (talleElegido) => {
    setTalle(talleElegido)
    setAviso('')
  }

  const handleAgregar = () => {
    if (!talle) {
      setAviso('Elegí un talle para agregar al carrito.')
      return
    }
    agregar(producto, talle)
  }

  return (
    <div className="agregar">
      {!sinStock && (
        <div className="talles" role="group" aria-label="Talle">
          <span className="talles__titulo">Talle</span>
          {TALLES.map((t) => (
            <button
              key={t}
              type="button"
              className={talle === t ? 'talle talle--activo' : 'talle'}
              aria-pressed={talle === t}
              onClick={() => elegirTalle(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        className="boton boton--bloque"
        onClick={handleAgregar}
        disabled={sinStock || llegoAlMaximo}
      >
        {texto}
      </button>

      {aviso && (
        <small className="agregar__aviso" role="alert">
          {aviso}
        </small>
      )}
      {enCarrito > 0 && <small className="agregar__estado">En tu carrito: {enCarrito}</small>}
    </div>
  )
}

export default BotonAgregar
