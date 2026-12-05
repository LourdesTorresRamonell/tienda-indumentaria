import { useState } from 'react'
import Spinner from '../Spinner.jsx'
import MensajeError from '../MensajeError.jsx'
import { useDatos } from '../../hooks/useDatos.js'
import { crearCupon, eliminarCupon, obtenerCupones } from '../../services/cuponesService.js'
import { mensajeError } from '../../utils/errores.js'

function AdminCupones() {
  const { datos: cupones, cargando, error, recargar } = useDatos(obtenerCupones)
  const [codigo, setCodigo] = useState('')
  const [descuento, setDescuento] = useState('')
  const [errores, setErrores] = useState({})
  const [errorAccion, setErrorAccion] = useState('')
  const [exito, setExito] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Create
  const handleSubmit = async (e) => {
    e.preventDefault()
    setExito('')
    setErrorAccion('')

    const codigoLimpio = codigo.trim().toUpperCase()
    const porcentaje = Number(descuento)
    const erroresEncontrados = {}

    if (!/^[A-Z0-9]{3,15}$/.test(codigoLimpio)) {
      erroresEncontrados.codigo = 'Usá entre 3 y 15 letras o números, sin espacios.'
    }
    if (descuento === '' || !Number.isInteger(porcentaje) || porcentaje < 1 || porcentaje > 100) {
      erroresEncontrados.descuento = 'El descuento debe ser un número entero entre 1 y 100.'
    }

    setErrores(erroresEncontrados)
    if (Object.keys(erroresEncontrados).length > 0) return

    setEnviando(true)
    try {
      await crearCupon({ codigo: codigoLimpio, descuento: porcentaje })
      setCodigo('')
      setDescuento('')
      setExito('Cupón creado correctamente.')
      recargar()
    } catch (err) {
      setErrorAccion(mensajeError(err))
    } finally {
      setEnviando(false)
    }
  }

  // Delete
  const handleEliminar = async (cupon) => {
    if (!window.confirm(`¿Seguro que querés eliminar el cupón "${cupon.codigo}"?`)) return

    setExito('')
    setErrorAccion('')
    try {
      await eliminarCupon(cupon.id)
      setExito('Cupón eliminado correctamente.')
      recargar()
    } catch (err) {
      setErrorAccion(mensajeError(err))
    }
  }

  return (
    <div>
      <h3>Nuevo cupón</h3>
      <form className="form form--horizontal" onSubmit={handleSubmit} noValidate>
        <label>
          Código
          <input
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="VERANO20"
          />
          {errores.codigo && <span className="form__campo-error">{errores.codigo}</span>}
        </label>

        <label>
          Descuento (%)
          <input
            type="number"
            min="1"
            max="100"
            value={descuento}
            onChange={(e) => setDescuento(e.target.value)}
            placeholder="20"
          />
          {errores.descuento && <span className="form__campo-error">{errores.descuento}</span>}
        </label>

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Creando...' : 'Crear cupón'}
        </button>
      </form>

      {exito && (
        <p className="mensaje mensaje--ok" role="status">
          {exito}
        </p>
      )}
      {errorAccion && <MensajeError mensaje={errorAccion} />}

      <h3 className="admin__subtitulo">Lista de cupones</h3>

      {cargando && <Spinner texto="Cargando cupones..." />}
      {error && <MensajeError mensaje={error} onReintentar={recargar} />}

      {!cargando && !error && cupones.length === 0 && (
        <p className="mensaje">Todavía no hay cupones creados.</p>
      )}

      <ul className="filas">
        {cupones.map((cupon) => (
          <li className="fila" key={cupon.id}>
            <div className="fila__info">
              <h4>{cupon.codigo}</h4>
              <p>{cupon.descuento}% de descuento</p>
            </div>
            <button
              type="button"
              className="boton boton--peligro boton--chico"
              onClick={() => handleEliminar(cupon)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AdminCupones
