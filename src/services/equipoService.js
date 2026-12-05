import { collection, getDocs } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config.js'

// Read: integrantes del equipo (ordenados por el campo "orden")
export async function obtenerEquipo() {
  const snapshot = await getDocs(collection(obtenerDb(), 'equipo'))
  return snapshot.docs
    .map((documento) => ({ id: documento.id, ...documento.data() }))
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
}
