// Reemplazá estos nombres por los de tu equipo real
const equipo = [
  { id: 1, nombre: 'Lourdes Torres', rol: 'Desarrollo', foto: '/img/equipo/lourdes.svg' },
  { id: 2, nombre: 'Nahuel Rodriguez', rol: 'Diseño', foto: '/img/equipo/nahuel.svg' },
  { id: 3, nombre: 'Roxana Ramonell', rol: 'Atención al cliente', foto: '/img/equipo/roxana.svg' },
]

function Footer() {
  return (
    <footer className="footer" id="equipo">
      <div className="footer__empresa">
        <h3>Morgan Strauss</h3>
        <p>Remeras con diseños únicos para todos los días.</p>
        <p>Merlo, Buenos Aires · contacto@morganstrauss.com</p>
      </div>

      <div className="footer__equipo">
        {equipo.map((persona) => (
          <div className="tarjeta" key={persona.id}>
            <img className="tarjeta__foto" src={persona.foto} alt={persona.nombre} />
            <h4>{persona.nombre}</h4>
            <p>{persona.rol}</p>
          </div>
        ))}
      </div>
    </footer>
  )
}

export default Footer
