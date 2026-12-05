import { useState } from 'react'
import AdminProductos from '../components/admin/AdminProductos.jsx'
import AdminCupones from '../components/admin/AdminCupones.jsx'
import DatosEjemplo from '../components/admin/DatosEjemplo.jsx'

function Admin() {
  const [pestania, setPestania] = useState('productos')
  const [version, setVersion] = useState(0) // al cambiar, las listas se vuelven a cargar

  return (
    <section>
      <h2 className="seccion__titulo">Panel de gestión</h2>

      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={pestania === 'productos'}
          className={pestania === 'productos' ? 'tab tab--activa' : 'tab'}
          onClick={() => setPestania('productos')}
        >
          Productos
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={pestania === 'cupones'}
          className={pestania === 'cupones' ? 'tab tab--activa' : 'tab'}
          onClick={() => setPestania('cupones')}
        >
          Cupones
        </button>
      </div>

      {pestania === 'productos' ? (
        <AdminProductos key={version} />
      ) : (
        <AdminCupones key={version} />
      )}

      <DatosEjemplo onCargados={() => setVersion((v) => v + 1)} />
    </section>
  )
}

export default Admin
