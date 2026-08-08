import { useEffect, useState } from "react"
import axios from "axios"
import CardModulo from "../components/CardModulo"

const API_URL = "http://localhost:3000"

function Inicio() {
  const [resumen, setResumen] = useState({
    productos: 0,
    clientes: 0,
    ventasHoy: 0,
    proveedores: 0,
    inventario: 0,
    bajoStock: 0
  })

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    cargarResumen()
  }, [])

  async function cargarResumen() {
    try {
      setCargando(true)
      setError("")

      const respuesta = await axios.get(
        `${API_URL}/dashboard`
      )

      setResumen(respuesta.data)
    } catch (error) {
      console.error(
        "Error al cargar el dashboard:",
        error
      )

      setError(
        "No fue posible cargar la información del sistema"
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <>
      {/* Banner principal del Dashboard */}

      <section className="banner">
        <h2>Dashboard - SoftwareAxel</h2>

        <p>
          Administra clientes, productos, proveedores,
          inventario y ventas desde un solo lugar.
        </p>
      </section>

      {/* Información de carga */}

      {cargando && (
        <p
          style={{
            textAlign: "center",
            marginTop: "20px"
          }}
        >
          Cargando información del sistema...
        </p>
      )}

      {/* Mensaje de error */}

      {error && (
        <p
          style={{
            textAlign: "center",
            color: "red",
            marginTop: "20px"
          }}
        >
          {error}
        </p>
      )}

      {/* Tarjetas con datos reales */}

      <section className="resumen">

        <div className="resumen-card">
          <h3>📦 Productos</h3>

          <strong>
            {resumen.productos}
          </strong>

          <p>
            Productos registrados
          </p>
        </div>

        <div className="resumen-card">
          <h3>👥 Clientes</h3>

          <strong>
            {resumen.clientes}
          </strong>

          <p>
            Clientes registrados
          </p>
        </div>

        <div className="resumen-card">
          <h3>💰 Ventas</h3>

          <strong>
            {resumen.ventasHoy}
          </strong>

          <p>
            Ventas del día
          </p>
        </div>

        <div className="resumen-card">
          <h3>🚚 Proveedores</h3>

          <strong>
            {resumen.proveedores}
          </strong>

          <p>
            Proveedores registrados
          </p>
        </div>

        <div className="resumen-card">
          <h3>📋 Inventario</h3>

          <strong>
            {resumen.inventario}
          </strong>

          <p>
            Productos disponibles
          </p>
        </div>

        <div className="resumen-card">
          <h3>⚠️ Bajo Stock</h3>

          <strong>
            {resumen.bajoStock}
          </strong>

          <p>
            Productos por reabastecer
          </p>
        </div>

      </section>

      {/* Accesos rápidos */}

      <section className="modulos">

        <CardModulo
          icono="📦"
          titulo="Productos"
          descripcion="Registrar, consultar y administrar productos."
          ruta="/productos"
        />

        <CardModulo
          icono="👥"
          titulo="Clientes"
          descripcion="Gestionar la información de los clientes."
          ruta="/clientes"
        />

        <CardModulo
          icono="📋"
          titulo="Inventario"
          descripcion="Controlar existencias y disponibilidad."
          ruta="/inventario"
        />

        <CardModulo
          icono="💰"
          titulo="Ventas"
          descripcion="Registrar ventas y facturación."
          ruta="/ventas"
        />

        <CardModulo
          icono="🚚"
          titulo="Proveedores"
          descripcion="Administrar proveedores del autoservicio."
          ruta="/proveedores"
        />

      </section>

      {/* Información general */}

      <section className="bienvenida">

        <h2>
          📊 Resumen General
        </h2>

        <p>
          Desde este panel podrás controlar todas las
          operaciones del sistema: administrar productos,
          registrar clientes, gestionar proveedores,
          controlar el inventario y realizar ventas de
          manera rápida y segura.
        </p>

      </section>
    </>
  )
}

export default Inicio