/*********************************************************************
 * Proyecto: SoftwareAxel
 * Módulo: Registro de Usuarios
 * Autor: Helber Armando Cely Carreño
 
 * Descripción:
 * Este componente permite registrar nuevos usuarios en el sistema.
 * Los datos ingresados se envían al backend mediante Axios y se
 * almacenan en la tabla usuario de la base de datos MySQL.
 *
 * Funcionalidades:
 * - Captura nombre completo, correo, usuario y contraseña.
 * - Permite mostrar u ocultar la contraseña.
 * - Valida que las contraseñas coincidan.
 * - Envía los datos al backend para guardar el usuario.
 * - Redirecciona al Login después de un registro exitoso.
 *********************************************************************/

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import axios from "axios"
import logo from "../assets/logo.png"

function Registro() {
  // Hook para navegar entre páginas
  const navigate = useNavigate()

  // ===============================
  // Estados del formulario
  // ===============================

  const [nombreCompleto, setNombreCompleto] = useState("")
  const [correo, setCorreo] = useState("")
  const [usuario, setUsuario] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [confirmarContrasena, setConfirmarContrasena] = useState("")

  // Estados para mostrar u ocultar contraseñas
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false)

  // Estado para mostrar errores debajo del formulario
  const [error, setError] = useState("")

  // =========================================================
  // Función encargada de registrar un nuevo usuario
  // =========================================================
  function registrarUsuario(e) {
    e.preventDefault()

    // Validación para comprobar que las contraseñas coincidan
    if (contrasena !== confirmarContrasena) {
      setError("Las contraseñas no coinciden")
      return
    }

    setError("")

    // Objeto con los datos que serán enviados al backend
    const nuevoUsuario = {
      nombre_completo: nombreCompleto,
      correo,
      usuario,
      contrasena
    }

    // Envío de datos al backend mediante petición POST
    axios
      .post("http://localhost:3000/usuarios/registro", nuevoUsuario)

      .then((respuesta) => {
        alert(respuesta.data.mensaje)

        // Redirecciona al inicio de sesión
        navigate("/login")
      })

      .catch((error) => {
        setError(
          error.response?.data?.mensaje ||
          "Error al registrar usuario"
        )
      })
  }

  return (
    <div className="login-page">
      {/* Tarjeta principal del formulario */}
      <form
        className="login-card"
        onSubmit={registrarUsuario}
      >
        {/* Logo del sistema */}
        <img
          src={logo}
          alt="SoftwareAxel"
          className="login-logo"
        />

        {/* Título del formulario */}
        <h2>Registro de Usuario</h2>

        {/* Campo para ingresar el nombre completo */}
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
        />

        {/* Campo para ingresar el correo electrónico */}
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        {/* Campo para crear el nombre de usuario */}
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        {/* Campo para ingresar la contraseña */}
        <div className="password-container">
          <input
            type={mostrarPassword ? "text" : "password"}
            placeholder="Contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
          />

          {/* Ícono para mostrar u ocultar la contraseña */}
          <span
            className="toggle-password"
            onClick={() => setMostrarPassword(!mostrarPassword)}
          >
            {mostrarPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Campo para confirmar la contraseña */}
        <div className="password-container">
          <input
            type={mostrarConfirmar ? "text" : "password"}
            placeholder="Confirmar contraseña"
            value={confirmarContrasena}
            onChange={(e) => setConfirmarContrasena(e.target.value)}
            required
          />

          {/* Ícono para mostrar u ocultar la confirmación */}
          <span
            className="toggle-password"
            onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
          >
            {mostrarConfirmar ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Mensaje de error del formulario */}
        {error && <p className="mensaje-error">{error}</p>}

        {/* Botón para registrar usuario */}
        <button type="submit">
          Registrarse
        </button>

        {/* Enlace para volver al inicio de sesión */}
        <p>
          ¿Ya tienes cuenta?
          <Link to="/login">
            {" "}Iniciar sesión
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Registro