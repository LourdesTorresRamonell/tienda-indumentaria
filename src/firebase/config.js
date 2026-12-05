import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

// Las claves se leen del archivo .env (ver .env.example y README.md)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseConfigurado = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

// Si faltan las claves no se inicializa Firebase, así la app muestra un aviso en lugar de romperse
const app = firebaseConfigurado ? initializeApp(firebaseConfig) : null

export const db = app ? getFirestore(app) : null
export const auth = app ? getAuth(app) : null

// Email del usuario administrador (el que puede ver la Gestión de productos y cupones)
export const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase()

function errorNoConfigurado() {
  const error = new Error('Firebase no está configurado')
  error.code = 'app/no-configurado'
  return error
}

export function obtenerDb() {
  if (!db) throw errorNoConfigurado()
  return db
}

export function obtenerAuth() {
  if (!auth) throw errorNoConfigurado()
  return auth
}
