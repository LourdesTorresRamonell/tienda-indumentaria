import { useState } from 'react'
import { cargarDatosDeEjemplo } from '../../services/datosEjemploService.js'
import { mensajeError } from '../../utils/errores.js'

// Carga los productos y el equipo de ejemplo en Firestore (para arrancar con datos)
function DatosEjemplo({ onCargados }) {
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  const handleClick = async () => {
    const confirmar = window.confirm(
      'Se van a cargar 4 productos y 3 integrantes de ejemplo. Si ya los cargaste antes, se restablecen a sus valores originales. ¿Continuar?',
    )
    if (!confirmar) return

    setCargando(true)
    setMensaje(null)
    try {
      await cargarDatosDeEjemplo()
      setMensaje({ tipo: 'ok', texto: 'Datos de ejemplo cargados correctamente.' })
      onCargados()
    } catch (err) {
      setMensaje({ tipo: 'error', texto: mensajeError(err) })
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="ejemplo">
      <h3>Datos de ejemplo</h3>
      <p className="ejemplo__texto">
        Cargá productos y equipo de muestra en Firestore para empezar a probar la tienda.
      </p>
      <button type="button" className="boton boton--secundario" onClick={handleClick} disabled={cargando}>
        {cargando ? 'Cargando...' : 'Cargar datos de ejemplo'}
      </button>
      {mensaje && (
        <p
          className={mensaje.tipo === 'ok' ? 'mensaje mensaje--ok' : 'mensaje mensaje--error'}
          role={mensaje.tipo === 'ok' ? 'status' : 'alert'}
        >
          {mensaje.texto}
        </p>
      )}
    </div>
  )
}

export default DatosEjemplo
