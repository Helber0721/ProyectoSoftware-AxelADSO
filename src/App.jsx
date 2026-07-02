import "./App.css"
import { Routes, Route, useLocation, Navigate } from "react-router-dom"

import Header from "./components/Header"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Login from "./pages/Login"
import Registro from "./pages/Registro"
import Inicio from "./pages/Inicio"
import Productos from "./pages/Productos"
import Clientes from "./pages/Clientes"
import Inventario from "./pages/Inventario"
import Ventas from "./pages/Ventas"
import Proveedores from "./pages/Proveedores"

function App() {
  const location = useLocation()

  const ocultarMenu =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/registro"

  const usuario = localStorage.getItem("usuario")

  return (
    <>
      {!ocultarMenu && <Header />}
      {!ocultarMenu && <Navbar />}

      <main className={ocultarMenu ? "" : "contenedor"}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          <Route
            path="/inicio"
            element={usuario ? <Inicio /> : <Navigate to="/login" />}
          />

          <Route
            path="/productos"
            element={usuario ? <Productos /> : <Navigate to="/login" />}
          />

          <Route
            path="/clientes"
            element={usuario ? <Clientes /> : <Navigate to="/login" />}
          />

          <Route
            path="/inventario"
            element={usuario ? <Inventario /> : <Navigate to="/login" />}
          />

          <Route
            path="/ventas"
            element={usuario ? <Ventas /> : <Navigate to="/login" />}
          />

          <Route
            path="/proveedores"
            element={usuario ? <Proveedores /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>

      {!ocultarMenu && <Footer />}
    </>
  )
}

export default App