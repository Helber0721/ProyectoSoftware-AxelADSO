/*********************************************************************
 * Proyecto: SoftwareAxel
 * Módulo: Encabezado (Header)
 * Autor: Helber Armando Cely Carreño
 
 * Descripción:
 * Este componente muestra el encabezado principal del sistema,
 * incluyendo el logo, el nombre del software, el usuario que
 * inició sesión y la fecha y hora actual.
 *********************************************************************/

import { useState, useEffect } from "react"
import logo from "../assets/logo.png"

function Header() {

  // Obtiene el usuario almacenado en LocalStorage
  const usuario = JSON.parse(localStorage.getItem("usuario"))

  // Estado para la fecha y hora
  const [fechaHora, setFechaHora] = useState(new Date())

  // Actualiza la hora cada minuto
  useEffect(() => {

    const intervalo = setInterval(() => {
      setFechaHora(new Date())
    }, 60000)

    return () => clearInterval(intervalo)

  }, [])

  // Función para mostrar la hora en formato 12 horas (AM/PM)
  function obtenerHora12Horas(fecha) {
  const horaColombia = new Date(fecha)

  let horas = horaColombia.getHours()
  const minutos = String(horaColombia.getMinutes()).padStart(2, "0")
  const periodo = horas >= 12 ? "PM" : "AM"

  if (horas > 12) {
    horas = horas - 12
  }

  if (horas === 0) {
    horas = 12
  }

  return horas + ":" + minutos + " " + periodo
}
  return (

    <header className="header">

      {/* Logo del sistema */}
      <div className="logo-container">

        <img
          src={logo}
          alt="SoftwareAxel"
          className="logo"
        />

        <div>

          <h1>SoftwareAxel</h1>

          <p>
            Sistema de Facturación e Inventario para Autoservicios
          </p>

        </div>

      </div>

      {/* Información del usuario */}
      <div className="usuario-header">

        <h3>Bienvenido</h3>

        <strong>
          {usuario?.nombre_completo || usuario?.usuario}
        </strong>
        

        
        <small>
          {obtenerHora12Horas(fechaHora)}
        </small>

      </div>

    </header>

  )

}

export default Header