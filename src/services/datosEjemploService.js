import { doc, writeBatch } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config.js'
import { equipoEjemplo, productosEjemplo } from '../data/datosEjemplo.js'

// Carga los productos y el equipo de ejemplo en Firestore en una sola operación
export async function cargarDatosDeEjemplo() {
  const db = obtenerDb()
  const lote = writeBatch(db)

  productosEjemplo.forEach(({ id, ...datos }) => lote.set(doc(db, 'productos', id), datos))
  equipoEjemplo.forEach(({ id, ...datos }) => lote.set(doc(db, 'equipo', id), datos))

  await lote.commit()
}
