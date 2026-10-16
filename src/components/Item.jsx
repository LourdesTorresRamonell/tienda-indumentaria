function Item({ id, nombre, precio, stock, urlImagen, onSeleccionar }) {
  return (
    <article
      className="item"
      role="button"
      tabIndex={0}
      onClick={onSeleccionar}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSeleccionar()
        }
      }}
    >
      <img src={urlImagen} alt={nombre} />
      <h3>{nombre}</h3>
      <p>Código: {id}</p>
      <p>Precio: ${precio}</p>
      <p>Stock: {stock}</p>
      <span className="item__ver">Ver detalle →</span>
    </article>
  )
}

export default Item
