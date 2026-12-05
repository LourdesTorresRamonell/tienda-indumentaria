import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config.js'

const COLECCION = 'cupones'

// Read: lista de cupones
export async function obtenerCupones() {
  const snapshot = await getDocs(collection(obtenerDb(), COLECCION))
  return snapshot.docs
    .map((documento) => ({ id: documento.id, ...documento.data() }))
    .sort((a, b) => a.codigo.localeCompare(b.codigo))
}

// Create: no permite códigos repetidos
export async function crearCupon({ codigo, descuento }) {
  const cupones = collection(obtenerDb(), COLECCION)
  const existente = await getDocs(query(cupones, where('codigo', '==', codigo)))

  if (!existente.empty) {
    const error = new Error('Cupón duplicado')
    error.code = 'cupon/duplicado'
    throw error
  }

  return addDoc(cupones, { codigo, descuento })
}

// Delete
export function eliminarCupon(id) {
  return deleteDoc(doc(obtenerDb(), COLECCION, id))
}
