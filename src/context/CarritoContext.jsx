import { createContext, useContext, useState } from 'react'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([])

  // Unidades de un producto en el carrito, sumando todos sus talles (el stock es por producto)
  const cantidadEnCarrito = (id) =>
    items.filter((item) => item.id === id).reduce((suma, item) => suma + item.cantidad, 0)

  // Agrega una unidad del talle elegido. No deja superar el stock disponible. Devuelve true si se agregó.
  // El mismo producto en distintos talles se guarda como líneas separadas.
  const agregar = (producto, talle) => {
    if (!talle || cantidadEnCarrito(producto.id) >= Number(producto.stock)) return false

    const clave = `${producto.id}-${talle}`

    setItems((actuales) => {
      const existente = actuales.find((item) => item.clave === clave)
      if (existente) {
        return actuales.map((item) =>
          item.clave === clave ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }
      return [
        ...actuales,
        {
          clave,
          id: producto.id,
          talle,
          nombre: producto.nombre,
          precio: Number(producto.precio),
          urlImagen: producto.urlImagen,
          cantidad: 1,
        },
      ]
    })
    return true
  }

  const eliminar = (clave) => setItems((actuales) => actuales.filter((item) => item.clave !== clave))

  const vaciar = () => setItems([])

  const totalUnidades = items.reduce((suma, item) => suma + item.cantidad, 0)
  const totalPrecio = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{ items, agregar, eliminar, vaciar, cantidadEnCarrito, totalUnidades, totalPrecio }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

export function useCarrito() {
  return useContext(CarritoContext)
}
