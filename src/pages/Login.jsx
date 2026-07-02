/*********************************************************************
 * Proyecto: SoftwareAxel
 * Módulo: Inicio de Sesión
 * Autor: Helber Armando Cely Carreño

  * Descripción:
 * Este componente permite autenticar a los usuarios registrados
 * en el sistema. Los datos ingresados se envían al backend para
 * validar las credenciales almacenadas en la base de datos MySQL.
 
 * Funcionalidades:
 * - Captura usuario y contraseña.
 * - Permite mostrar u ocultar la contraseña.
 * - Envía las credenciales al backend mediante Axios.
 * - Guarda la sesión del usuario en LocalStorage.
 * - Redirecciona al Dashboard después de un inicio exitoso.
 *********************************************************************/

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import axios from "axios"
import logo from "../assets/logo.png"

function Login() {

  // Hook que permite navegar entre las diferentes páginas
  const navigate = useNavigate()

  // ===============================
  // Estados del formulario
  // ===============================

  // Almacena el nombre de usuario
  const [usuario, setUsuario] = useState("")

  // Almacena la contraseña
  const [contrasena, setContrasena] = useState("")

  // Controla si la contraseña se muestra u oculta
  const [mostrarPassword, setMostrarPassword] = useState(false)

  // =========================================================
  // Función encargada de validar el inicio de sesión
  // =========================================================
  function iniciarSesion(e) {

    // Evita que el formulario recargue la página
    e.preventDefault()

    // Objeto con las credenciales del usuario
    const datosLogin = {
      usuario,
      contrasena
    }

    // Envío de datos al backend mediante una petición POST
    axios
      .post("http://localhost:3000/usuarios/login", datosLogin)

      .then((respuesta) => {

        // Guarda la información del usuario en LocalStorage
        localStorage.setItem(
          "usuario",
          JSON.stringify(respuesta.data.usuario)
        )

        // Muestra mensaje de confirmación
        alert(respuesta.data.mensaje)

        // Redirecciona al Dashboard
        navigate("/inicio")
      })

      .catch((error) => {

        // Muestra el mensaje enviado por el servidor
        alert(
          error.response?.data?.mensaje ||
          "Error al iniciar sesión"
        )

      })

  }

  return (

    <div className="login-page">

      {/* Tarjeta principal del formulario */}
      <form
        className="login-card"
        onSubmit={iniciarSesion}
      >

        {/* Logo del sistema */}
        <img
          src={logo}
          alt="SoftwareAxel"
          className="login-logo"
        />

        {/* Título del formulario */}
        <h2>Inicio de Sesión</h2>

        {/* Campo para ingresar el usuario */}
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        {/* Campo de contraseña con opción de mostrar u ocultar */}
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
            onClick={() =>
              setMostrarPassword(!mostrarPassword)
            }
          >
            {
              mostrarPassword
                ? <FaEyeSlash />
                : <FaEye />
            }
          </span>

        </div>

        {/* Botón para iniciar sesión */}
        <button type="submit">
          Iniciar sesión
        </button>

        {/* Enlace para registrar un nuevo usuario */}
        <p>

          ¿No tienes cuenta?

          <Link to="/registro">
            {" "}Crear cuenta
          </Link>

        </p>

      </form>

    </div>

  )

}

export default Login