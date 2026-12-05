function Spinner({ texto = 'Cargando...' }) {
  return (
    <div className="spinner__contenedor" role="status">
      <div className="spinner" />
      <p>{texto}</p>
    </div>
  )
}

export default Spinner
