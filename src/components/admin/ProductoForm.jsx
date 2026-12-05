import { useState } from 'react'
import { actualizarProducto, crearProducto } from '../../services/productosService.js'
import { mensajeError } from '../../utils/errores.js'

// Devuelve un objeto con un mensaje por cada campo inválido
function validar(valores) {
  const errores = {}

  if (valores.nombre.trim().length < 3) {
    errores.nombre = 'El nombre es obligatorio (mínimo 3 caracteres).'
  }

  const precio = Number(valores.precio)
  if (valores.precio === '' || Number.isNaN(precio) || precio <= 0) {
    errores.precio = 'El precio debe ser mayor a 0.'
  }

  const stock = Number(valores.stock)
  if (valores.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errores.stock = 'El stock debe ser un número entero, 0 o mayor.'
  }

  const urlImagen = valores.urlImagen.trim()
  if (!urlImagen) {
    errores.urlImagen = 'La imagen es obligatoria.'
  } else if (!/^(https?:\/\/|\/)/i.test(urlImagen)) {
    errores.urlImagen =
      'Ingresá una URL (https://...) o una ruta local que empiece con / (ej: /img/remera.jpg).'
  }

  if (valores.descripcion.length > 300) {
    errores.descripcion = 'La descripción puede tener hasta 300 caracteres.'
  }

  return errores
}

// Sirve para crear (sin "producto") y para editar (con "producto")
function ProductoForm({ producto, onGuardado, onCancelar }) {
  const [valores, setValores] = useState({
    nombre: producto?.nombre ?? '',
    descripcion: producto?.descripcion ?? '',
    precio: producto?.precio ?? '',
    stock: producto?.stock ?? '',
    urlImagen: producto?.urlImagen ?? '',
    oferta: producto?.oferta ?? false,
  })
  const [errores, setErrores] = useState({})
  const [errorEnvio, setErrorEnvio] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setValores((actuales) => ({ ...actuales, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorEnvio('')

    const erroresEncontrados = validar(valores)
    setErrores(erroresEncontrados)
    if (Object.keys(erroresEncontrados).length > 0) return

    const datos = {
      nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim(),
      precio: Number(valores.precio),
      stock: Number(valores.stock),
      urlImagen: valores.urlImagen.trim(),
      oferta: valores.oferta,
    }

    setEnviando(true)
    try {
      if (producto) await actualizarProducto(producto.id, datos)
      else await crearProducto(datos)
      onGuardado()
    } catch (err) {
      setErrorEnvio(mensajeError(err))
      setEnviando(false)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Nombre
        <input name="nombre" type="text" value={valores.nombre} onChange={handleChange} />
        {errores.nombre && <span className="form__campo-error">{errores.nombre}</span>}
      </label>

      <div className="form__fila">
        <label>
          Precio ($)
          <input
            name="precio"
            type="number"
            min="0"
            step="any"
            value={valores.precio}
            onChange={handleChange}
          />
          {errores.precio && <span className="form__campo-error">{errores.precio}</span>}
        </label>

        <label>
          Stock
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            value={valores.stock}
            onChange={handleChange}
          />
          {errores.stock && <span className="form__campo-error">{errores.stock}</span>}
        </label>
      </div>

      <label>
        Imagen (URL o ruta local)
        <input
          name="urlImagen"
          type="text"
          placeholder="https://... o /img/remera.jpg"
          value={valores.urlImagen}
          onChange={handleChange}
        />
        {errores.urlImagen && <span className="form__campo-error">{errores.urlImagen}</span>}
      </label>

      <label>
        Descripción (opcional)
        <textarea
          name="descripcion"
          rows="3"
          value={valores.descripcion}
          onChange={handleChange}
        />
        {errores.descripcion && <span className="form__campo-error">{errores.descripcion}</span>}
      </label>

      <label className="form__check">
        <input name="oferta" type="checkbox" checked={valores.oferta} onChange={handleChange} />
        Producto en oferta (aparece en el Inicio)
      </label>

      {errorEnvio && (
        <p className="mensaje mensaje--error" role="alert">
          {errorEnvio}
        </p>
      )}

      <div className="form__botones">
        <button type="button" className="boton boton--secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Guardando...' : producto ? 'Guardar cambios' : 'Crear producto'}
        </button>
      </div>
    </form>
  )
}

export default ProductoForm
