/*********************************************************************
 * Proyecto: SoftwareAxel
 * Módulo: Dashboard (Inicio)
 * Autor: Helber Armando Cely Carreño
 * 
 * Descripción:
 * Este componente representa la página principal del sistema.
 * Desde aquí el usuario puede acceder a todos los módulos del
 * software y visualizar un resumen general de la información.
 *********************************************************************/

import CardModulo from "../components/CardModulo"

function Inicio() {
  return (
    <>

      {/* Banner principal del Dashboard */}
      <section className="banner">
        <h2>Dashboard - SoftwareAxel</h2>

        <p>
          Administra clientes, productos, proveedores, inventario y ventas desde un solo lugar.
        </p>
      </section>

      {/* Tarjetas con información resumida del sistema */}
      <section className="resumen">

        <div className="resumen-card">
          <h3>📦 Productos</h3>
          <strong>120</strong>
          <p>Productos registrados</p>
        </div>

        <div className="resumen-card">
          <h3>👥 Clientes</h3>
          <strong>45</strong>
          <p>Clientes registrados</p>
        </div>

        <div className="resumen-card">
          <h3>💰 Ventas</h3>
          <strong>18</strong>
          <p>Ventas del día</p>
        </div>

        <div className="resumen-card">
          <h3>🚚 Proveedores</h3>
          <strong>12</strong>
          <p>Proveedores activos</p>
        </div>

        <div className="resumen-card">
          <h3>📋 Inventario</h3>
          <strong>85</strong>
          <p>Productos disponibles</p>
        </div>

        <div className="resumen-card">
          <h3>⚠️ Bajo Stock</h3>
          <strong>6</strong>
          <p>Productos por reabastecer</p>
        </div>

      </section>

      {/* Tarjetas de acceso rápido a los módulos */}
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

      {/* Información general del sistema */}
      <section className="bienvenida">

        <h2>📊 Resumen General</h2>

        <p>
          Desde este panel podrás controlar todas las operaciones del sistema:
          administrar productos, registrar clientes, gestionar proveedores,
          controlar el inventario y realizar ventas de manera rápida y segura.
        </p>

      </section>

    </>
  )
}

export default Inicio