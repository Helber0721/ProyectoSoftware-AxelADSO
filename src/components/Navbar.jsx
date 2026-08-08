import { Link, useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  function cerrarSesion() {
    // Eliminar completamente los datos de la sesión
    localStorage.removeItem("empleado")
    localStorage.removeItem("usuario")

    // Limpiar cualquier dato temporal de sesión
    sessionStorage.clear()

    // Regresar al Login sin permitir volver
    // al sistema con el botón "Atrás"
    navigate("/login", {
      replace: true
    })
  }

  return (
    <nav className="navbar">

      <Link to="/inicio">
        Inicio
      </Link>

      <Link to="/productos">
        Productos
      </Link>

      <Link to="/clientes">
        Clientes
      </Link>

      <Link to="/inventario">
        Inventario
      </Link>

      <Link to="/ventas">
        Ventas
      </Link>

      <Link to="/proveedores">
        Proveedores
      </Link>

      <button
        type="button"
        className="btn-cerrar-sesion"
        onClick={cerrarSesion}
      >
        Cerrar sesión
      </button>

    </nav>
  )
}

export default Navbar