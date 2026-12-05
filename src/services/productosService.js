import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config.js'

const COLECCION = 'productos'

const desdeDoc = (documento) => ({ id: documento.id, ...documento.data() })
const porNombre = (a, b) => a.nombre.localeCompare(b.nombre)

// Read: todos los productos
export async function obtenerProductos() {
  const snapshot = await getDocs(collection(obtenerDb(), COLECCION))
  return snapshot.docs.map(desdeDoc).sort(porNombre)
}

// Read: solo los productos con oferta: true
export async function obtenerProductosEnOferta() {
  const consulta = query(collection(obtenerDb(), COLECCION), where('oferta', '==', true))
  const snapshot = await getDocs(consulta)
  return snapshot.docs.map(desdeDoc).sort(porNombre)
}

// Create
export function crearProducto(datos) {
  return addDoc(collection(obtenerDb(), COLECCION), datos)
}

// Update
export function actualizarProducto(id, datos) {
  return updateDoc(doc(obtenerDb(), COLECCION, id), datos)
}

// Delete
export function eliminarProducto(id) {
  return deleteDoc(doc(obtenerDb(), COLECCION, id))
}
