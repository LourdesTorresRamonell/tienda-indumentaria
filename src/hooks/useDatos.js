import { useCallback, useEffect, useState } from 'react'
import { mensajeError } from '../utils/errores.js'

// Carga datos con una función async y maneja los estados de carga y error.
// "cargarFn" tiene que ser una función estable (definida fuera del componente).
export function useDatos(cargarFn) {
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargar = useCallback(async () => {
    setCargando(true)
    setError('')
    try {
      setDatos(await cargarFn())
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setCargando(false)
    }
  }, [cargarFn])

  useEffect(() => {
    cargar()
  }, [cargar])

  return { datos, cargando, error, recargar: cargar }
}
