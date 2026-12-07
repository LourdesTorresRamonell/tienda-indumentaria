import { createContext, useContext, useState } from 'react'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([])
  const [cupon, setCupon] = useState(null) // { codigo, descuento (%) }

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

  const vaciar = () => {
    setItems([])
    setCupon(null)
  }

  const aplicarCupon = (nuevoCupon) => setCupon(nuevoCupon)
  const quitarCupon = () => setCupon(null)

  const totalUnidades = items.reduce((suma, item) => suma + item.cantidad, 0)
  const subtotal = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0)
  const montoDescuento = cupon ? Math.round((subtotal * cupon.descuento) / 100) : 0
  const totalPrecio = subtotal - montoDescuento

  return (
    <CarritoContext.Provider
      value={{
        items,
        cupon,
        agregar,
        eliminar,
        vaciar,
        aplicarCupon,
        quitarCupon,
        cantidadEnCarrito,
        totalUnidades,
        subtotal,
        montoDescuento,
        totalPrecio,
      }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

export function useCarrito() {
  return useContext(CarritoContext)
}
