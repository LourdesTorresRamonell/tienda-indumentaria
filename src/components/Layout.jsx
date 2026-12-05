import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import { firebaseConfigurado } from '../firebase/config.js'

function Layout() {
  return (
    <>
      <Header />
      <Nav />
      {!firebaseConfigurado && (
        <p className="aviso" role="alert">
          Firebase no está configurado: creá el archivo <code>.env</code> con tus claves (mirá el README).
        </p>
      )}
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
