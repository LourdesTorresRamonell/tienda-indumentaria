import { createContext, useContext, useState } from 'react'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([])

  const cantidadEnCarrito = (id) => items.find((item) => item.id === id)?.cantidad ?? 0

  // Agrega una unidad. No deja superar el stock disponible. Devuelve true si se agregó.
  const agregar = (producto) => {
    if (cantidadEnCarrito(producto.id) >= Number(producto.stock)) return false

    setItems((actuales) => {
      const existente = actuales.find((item) => item.id === producto.id)
      if (existente) {
        return actuales.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        )
      }
      return [
        ...actuales,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: Number(producto.precio),
          stock: Number(producto.stock),
          urlImagen: producto.urlImagen,
          cantidad: 1,
        },
      ]
    })
    return true
  }

  const eliminar = (id) => setItems((actuales) => actuales.filter((item) => item.id !== id))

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
