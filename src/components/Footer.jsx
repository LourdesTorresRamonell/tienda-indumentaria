function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bloque">
        <h3>Morgan Strauss</h3>
        <p>Remeras con diseños únicos para todos los días.</p>
      </div>

      <div className="footer__bloque">
        <h4>Contacto</h4>
        <p>Merlo, Buenos Aires</p>
        <p>contacto@morganstrauss.com</p>
      </div>

      <p className="footer__copy">
        © {new Date().getFullYear()} Morgan Strauss. Todos los derechos reservados.
      </p>
    </footer>
  )
}

export default Footer
