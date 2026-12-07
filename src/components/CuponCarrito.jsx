import { useState } from 'react'
import { useCarrito } from '../context/CarritoContext.jsx'
import { buscarCupon } from '../services/cuponesService.js'
import { mensajeError } from '../utils/errores.js'

// Campo para ingresar un cupón de descuento en el carrito
function CuponCarrito() {
  const { cupon, aplicarCupon, quitarCupon } = useCarrito()
  const [codigo, setCodigo] = useState('')
  const [error, setError] = useState('')
  const [verificando, setVerificando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!codigo.trim()) {
      setError('Escribí el código de tu cupón.')
      return
    }

    setVerificando(true)
    try {
      aplicarCupon(await buscarCupon(codigo))
      setCodigo('')
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setVerificando(false)
    }
  }

  if (cupon) {
    return (
      <div className="cupon cupon--aplicado" role="status">
        <p>
          Cupón <strong>{cupon.codigo}</strong> aplicado: {cupon.descuento}% de descuento
        </p>
        <button type="button" className="boton boton--secundario boton--chico" onClick={quitarCupon}>
          Quitar
        </button>
      </div>
    )
  }

  return (
    <div className="cupon">
      <form className="cupon__form" onSubmit={handleSubmit} noValidate>
        <label>
          ¿Tenés un cupón?
          <input
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ingresá tu código"
            maxLength={15}
          />
        </label>
        <button type="submit" className="boton" disabled={verificando}>
          {verificando ? 'Verificando...' : 'Aplicar'}
        </button>
      </form>
      {error && (
        <p className="form__campo-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default CuponCarrito
