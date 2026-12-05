import { useEffect } from 'react'
import ProductForm from './ProductForm.jsx'

function ProductModal({ proximoId, onCerrar }) {
  // Cerrar con la tecla Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onCerrar()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onCerrar])

  return (
    <div className="modal__fondo" onClick={onCerrar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Agregar producto"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
          ×
        </button>
        <h2>Nuevo producto</h2>
        <ProductForm proximoId={proximoId} onCerrar={onCerrar} />
      </div>
    </div>
  )
}

export default ProductModal
