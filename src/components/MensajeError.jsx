function MensajeError({ mensaje, onReintentar }) {
  return (
    <div className="mensaje mensaje--error" role="alert">
      <p>{mensaje}</p>
      {onReintentar && (
        <button type="button" className="boton boton--secundario boton--chico" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  )
}

export default MensajeError
