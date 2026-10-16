import { useEffect } from 'react'

// Modal genérico: se cierra con la X, con Escape o haciendo clic afuera
function Modal({ titulo, onCerrar, ancho = 'normal', children }) {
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
        className={`modal ${ancho === 'ancho' ? 'modal--ancho' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
          ×
        </button>
        {children}
      </div>
    </div>
  )
}

export default Modal
