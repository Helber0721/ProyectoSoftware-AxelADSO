import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import axios from "axios"
import logo from "../assets/logo.png"

const API_URL = "http://localhost:3000"

function Login() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [procesando, setProcesando] = useState(false)

  useEffect(() => {
    // Limpiar campos cada vez que se carga el Login
    setUsuario("")
    setContrasena("")
    setMostrarPassword(false)
  }, [])

  async function iniciarSesion(e) {
    e.preventDefault()

    if (!usuario.trim() || !contrasena.trim()) {
      alert("Ingrese el usuario y la contraseña")
      return
    }

    const datosLogin = {
      usuario: usuario.trim(),
      contrasena: contrasena.trim()
    }

    try {
      setProcesando(true)

      const respuesta = await axios.post(
        `${API_URL}/usuarios/login`,
        datosLogin
      )

      const empleado = respuesta.data.empleado

      // Guardar empleado autenticado
      localStorage.setItem(
        "empleado",
        JSON.stringify(empleado)
      )

      // Se conserva porque otras partes del sistema
      // pueden estar verificando esta clave
      localStorage.setItem(
        "usuario",
        JSON.stringify(empleado)
      )

      alert(respuesta.data.mensaje)

      navigate("/inicio", {
        replace: true
      })
    } catch (error) {
      console.error(
        "Error al iniciar sesión:",
        error
      )

      alert(
        error.response?.data?.mensaje ||
          "No fue posible iniciar sesión"
      )
    } finally {
      setProcesando(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <img
          src={logo}
          alt="SoftwareAxel"
          className="login-logo"
        />

        <h2>Inicio de Sesión</h2>

        <form
          onSubmit={iniciarSesion}
          autoComplete="off"
        >
          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) =>
              setUsuario(e.target.value)
            }
            autoComplete="off"
            required
          />

          <div className="password-container">
            <input
              type={
                mostrarPassword
                  ? "text"
                  : "password"
              }
              placeholder="Contraseña"
              value={contrasena}
              onChange={(e) =>
                setContrasena(e.target.value)
              }
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="toggle-password"
              onClick={() =>
                setMostrarPassword(
                  (valorAnterior) =>
                    !valorAnterior
                )
              }
              aria-label={
                mostrarPassword
                  ? "Ocultar contraseña"
                  : "Mostrar contraseña"
              }
            >
              {mostrarPassword
                ? <FaEyeSlash />
                : <FaEye />}
            </button>
          </div>

          <button
            type="submit"
            disabled={procesando}
          >
            {procesando
              ? "Iniciando sesión..."
              : "Iniciar sesión"}
          </button>

          <p>
            ¿No tienes cuenta?{" "}
            <Link to="/registro">
              Crear cuenta
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login