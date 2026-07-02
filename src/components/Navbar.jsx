import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function cerrarSesion() {
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/inicio">Inicio</Link>
      <Link to="/productos">Productos</Link>
      <Link to="/clientes">Clientes</Link>
      <Link to="/inventario">Inventario</Link>
      <Link to="/ventas">Ventas</Link>
      <Link to="/proveedores">Proveedores</Link>

      <button
        className="btn-cerrar-sesion"
        onClick={cerrarSesion}
      >
        Cerrar sesión
      </button>
    </nav>
  );
}

export default Navbar;