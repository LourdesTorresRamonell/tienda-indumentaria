import { useState } from 'react'

function ProductForm({ proximoId, onCerrar }) {
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')
  const [imagen, setImagen] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      console.log('Subiendo imagen a Imgbb...')

      const formData = new FormData()
      formData.append('image', imagen)

      const respuesta = await fetch(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
        { method: 'POST', body: formData },
      )
      const resultado = await respuesta.json()
      const urlImagen = resultado.data.url

      console.log('Imagen subida con éxito.')
      console.log('URL:', urlImagen)

      const producto = { id: proximoId, nombre, precio, stock, urlImagen }

      console.log('Enviando los siguientes datos COMPLETOS a la API:')
      console.log(producto)

      onCerrar()
    } catch (error) {
      console.error('Error al subir la imagen:', error)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Nombre
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      </label>

      <label>
        Precio
        <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} required />
      </label>

      <label>
        Stock
        <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
      </label>

      <label>
        Imagen
        <input type="file" accept="image/*" onChange={(e) => setImagen(e.target.files[0])} required />
      </label>

      <div className="form__botones">
        <button type="button" className="boton boton--secundario" onClick={onCerrar}>
          Cancelar
        </button>
        <button type="submit" className="boton">
          Enviar
        </button>
      </div>
    </form>
  )
}

export default ProductForm
