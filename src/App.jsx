import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { CarritoProvider } from './context/CarritoContext.jsx'
import Layout from './components/Layout.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import Inicio from './pages/Inicio.jsx'
import Productos from './pages/Productos.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Carrito from './pages/Carrito.jsx'
import Login from './pages/Login.jsx'
import Perfil from './pages/Perfil.jsx'
import Admin from './pages/Admin.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CarritoProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Inicio />} />
              <Route path="productos" element={<Productos />} />
              <Route path="nosotros" element={<Nosotros />} />
              <Route path="carrito" element={<Carrito />} />
              <Route path="login" element={<Login />} />
              <Route
                path="perfil"
                element={
                  <RutaProtegida>
                    <Perfil />
                  </RutaProtegida>
                }
              />
              <Route
                path="admin"
                element={
                  <RutaProtegida soloAdmin>
                    <Admin />
                  </RutaProtegida>
                }
              />
              <Route path="*" element={<NoEncontrada />} />
            </Route>
          </Routes>
        </CarritoProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
