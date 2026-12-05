import Spinner from '../components/Spinner.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { useDatos } from '../hooks/useDatos.js'
import { obtenerEquipo } from '../services/equipoService.js'

function Nosotros() {
  const { datos: equipo, cargando, error, recargar } = useDatos(obtenerEquipo)

  return (
    <section>
      <h2 className="seccion__titulo">Nosotros</h2>
      <p className="nosotros__texto">
        Somos Morgan Strauss, una tienda de estampado de prendas con DTF, donde encontraras los mejores diseños. Conocé al equipo que está
        detrás de cada prenda.
      </p>

      <h3 className="nosotros__subtitulo">Nuestro equipo</h3>

      {cargando && <Spinner texto="Cargando equipo..." />}
      {error && <MensajeError mensaje={error} onReintentar={recargar} />}

      {!cargando && !error && equipo.length === 0 && (
        <p className="mensaje">Todavía no hay integrantes cargados.</p>
      )}

      <div className="equipo">
        {equipo.map((persona) => (
          <article className="integrante" key={persona.id}>
            <img className="integrante__foto" src={persona.foto} alt={persona.nombre} />
            <h4>{persona.nombre}</h4>
            <p>{persona.rol}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Nosotros
