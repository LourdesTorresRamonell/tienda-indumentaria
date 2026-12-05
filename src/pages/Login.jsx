import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { mensajeError } from '../utils/errores.js'

function Login() {
  const { usuario, iniciarSesion, registrar } = useAuth()
  const location = useLocation()
  const [modo, setModo] = useState('login') // 'login' | 'registro'
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const esRegistro = modo === 'registro'

  // Si ya hay sesión iniciada, vuelve a la página que se quería visitar (o al inicio)
  if (usuario) return <Navigate to={location.state?.desde?.pathname || '/'} replace />

  const cambiarModo = () => {
    setModo(esRegistro ? 'login' : 'registro')
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (esRegistro && nombre.trim().length < 2) {
      setError('Ingresá tu nombre.')
      return
    }
    if (!email.trim()) {
      setError('Ingresá tu email.')
      return
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }

    setEnviando(true)
    try {
      if (esRegistro) await registrar(nombre.trim(), email.trim(), password)
      else await iniciarSesion(email.trim(), password)
    } catch (err) {
      setError(mensajeError(err))
      setEnviando(false)
    }
  }

  return (
    <section className="tarjeta-form">
      <h2>{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h2>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {esRegistro && (
          <label>
            Nombre
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" />
          </label>
        )}

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={esRegistro ? 'new-password' : 'current-password'}
          />
        </label>

        {error && (
          <p className="mensaje mensaje--error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Un momento...' : esRegistro ? 'Registrarme' : 'Ingresar'}
        </button>
      </form>

      <p className="tarjeta-form__cambio">
        {esRegistro ? '¿Ya tenés cuenta?' : '¿Todavía no tenés cuenta?'}{' '}
        <button type="button" className="enlace" onClick={cambiarModo}>
          {esRegistro ? 'Iniciá sesión' : 'Registrate'}
        </button>
      </p>
    </section>
  )
}

export default Login
