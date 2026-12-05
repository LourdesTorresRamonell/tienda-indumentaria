import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__marca">
        <h1>Morgan Strauss</h1>
      </Link>
      <p className="header__subtitulo">Tienda de indumentaria</p>
    </header>
  )
}

export default Header
