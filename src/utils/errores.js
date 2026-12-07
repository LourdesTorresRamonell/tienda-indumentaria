// Traduce los errores de Firebase a mensajes claros para el usuario
const MENSAJES = {
  'app/no-configurado': 'Firebase no está configurado. Revisá que exista el archivo .env con tus claves.',
  'permission-denied': 'No tenés permisos para realizar esta acción. Revisá las reglas de Firestore.',
  unavailable: 'No hay conexión con el servidor. Revisá tu internet e intentá de nuevo.',
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'Email o contraseña incorrectos.',
  'auth/invalid-email': 'El email no es válido.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos e intentá de nuevo.',
  'auth/network-request-failed': 'No hay conexión. Revisá tu internet e intentá de nuevo.',
  'cupon/duplicado': 'Ya existe un cupón con ese código.',
  'cupon/invalido': 'El cupón no existe o no es válido.',
}

// Errores que provoca el usuario (clave incorrecta, cupón repetido...): se muestran en pantalla pero no se registran en la consola
const ERRORES_DEL_USUARIO = [
  'auth/invalid-credential',
  'auth/wrong-password',
  'auth/user-not-found',
  'auth/invalid-email',
  'auth/email-already-in-use',
  'auth/weak-password',
  'cupon/duplicado',
  'cupon/invalido',
]

export function mensajeError(error) {
  if (!ERRORES_DEL_USUARIO.includes(error?.code)) console.error(error)
  return MENSAJES[error?.code] ?? 'Ocurrió un error inesperado. Intentá de nuevo.'
}
