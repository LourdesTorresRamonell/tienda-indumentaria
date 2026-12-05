import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { ADMIN_EMAIL, auth, obtenerAuth } from '../firebase/config.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [, setVersion] = useState(0) // sirve para volver a renderizar al cambiar el nombre

  // Firebase avisa cada vez que el usuario inicia o cierra sesión
  useEffect(() => {
    if (!auth) {
      setCargando(false)
      return undefined
    }
    return onAuthStateChanged(auth, (usuarioFirebase) => {
      setUsuario(usuarioFirebase)
      setCargando(false)
    })
  }, [])

  const iniciarSesion = (email, password) =>
    signInWithEmailAndPassword(obtenerAuth(), email, password)

  const registrar = async (nombre, email, password) => {
    const credencial = await createUserWithEmailAndPassword(obtenerAuth(), email, password)
    await updateProfile(credencial.user, { displayName: nombre })
    setVersion((v) => v + 1)
  }

  const cerrarSesion = () => signOut(obtenerAuth())

  const esAdmin = Boolean(usuario?.email) && usuario.email.toLowerCase() === ADMIN_EMAIL

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, esAdmin, iniciarSesion, registrar, cerrarSesion }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
