import { collection, deleteDoc, doc, getDoc, getDocs, setDoc } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config.js'

const COLECCION = 'cupones'

// Read: lista de cupones
export async function obtenerCupones() {
  const snapshot = await getDocs(collection(obtenerDb(), COLECCION))
  return snapshot.docs
    .map((documento) => ({ id: documento.id, ...documento.data() }))
    .sort((a, b) => a.codigo.localeCompare(b.codigo))
}

// Create: el id del documento es el propio código, así no se puede repetir
// y un cliente puede consultar un cupón puntual sin poder listar todos.
export async function crearCupon({ codigo, descuento }) {
  const referencia = doc(obtenerDb(), COLECCION, codigo)
  const existente = await getDoc(referencia)

  if (existente.exists()) {
    const error = new Error('Cupón duplicado')
    error.code = 'cupon/duplicado'
    throw error
  }

  return setDoc(referencia, { codigo, descuento })
}

// Read (cliente): busca un cupón por su código. Devuelve { codigo, descuento } o lanza 'cupon/invalido'.
export async function buscarCupon(codigoIngresado) {
  const codigo = codigoIngresado.trim().toUpperCase()
  const documento = codigo ? await getDoc(doc(obtenerDb(), COLECCION, codigo)) : null

  if (!documento || !documento.exists()) {
    const error = new Error('Cupón inválido')
    error.code = 'cupon/invalido'
    throw error
  }

  const { descuento } = documento.data()
  return { codigo, descuento: Number(descuento) }
}

// Delete
export function eliminarCupon(id) {
  return deleteDoc(doc(obtenerDb(), COLECCION, id))
}
