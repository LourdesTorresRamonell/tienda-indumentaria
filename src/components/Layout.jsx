import Header from './Header.jsx'
import Footer from './Footer.jsx'

function Layout({ children }) {
  return (
    <>
      <Header />
      <nav className="nav">
        <a href="#productos">Productos</a>
        <a href="#equipo">Equipo</a>
      </nav>
      <main className="main">{children}</main>
      <Footer />
    </>
  )
}

export default Layout
