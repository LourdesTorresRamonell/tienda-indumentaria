function ItemDetail({ producto, onCerrar }) {
  const { id, nombre, precio, stock, urlImagen, descripcion } = producto

  return (
    <div className="detalle">
      <img className="detalle__img" src={urlImagen} alt={nombre} />
      <div className="detalle__info">
        <span className="detalle__codigo">Código: {id}</span>
        <h2>{nombre}</h2>
        <p className="detalle__precio">${precio}</p>
        <p className="detalle__descripcion">{descripcion || 'Sin descripción disponible.'}</p>
        <p className="detalle__stock">Stock disponible: {stock} unidades</p>
        <button className="boton" onClick={onCerrar}>
          Volver
        </button>
      </div>
    </div>
  )
}

export default ItemDetail
