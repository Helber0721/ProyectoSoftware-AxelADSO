import { useState } from "react"
import Boton from "../components/Boton"

function Ventas() {
  const [cliente, setCliente] = useState("")
  const [codigo, setCodigo] = useState("")
  const [producto, setProducto] = useState("")
  const [precio, setPrecio] = useState("")
  const [cantidad, setCantidad] = useState("")
  const [ventas, setVentas] = useState([])
const totalVenta = ventas.reduce(
  (total, venta) => total + venta.subtotal,
  0
)
  const clientes = [
    "Juan Pérez",
    "María Gómez",
    "Carlos López",
    "Ana Torres"
  ]

  const productos = [
    { codigo: "P001", nombre: "Arroz Diana", precio: 3500 },
    { codigo: "P002", nombre: "Azúcar", precio: 4200 },
    { codigo: "P003", nombre: "Sal", precio: 1800 }
  ]

  function buscarProducto(codigoIngresado) {
    setCodigo(codigoIngresado)

    const encontrado = productos.find(
      (p) => p.codigo === codigoIngresado
    )

    if (encontrado) {
      setProducto(encontrado.nombre)
      setPrecio(encontrado.precio)
    } else {
      setProducto("")
      setPrecio("")
    }
  }

  function agregarProducto(e) { 
    e.preventDefault()

    const nuevaVenta = {
      cliente,
      codigo,
      producto,
      precio,
      cantidad,
      subtotal: Number(precio) * Number(cantidad)
    }

    setVentas([...ventas, nuevaVenta])

    setCodigo("")
    setProducto("")
    setPrecio("")
    setCantidad("")
  }
function finalizarVenta() {

  if (ventas.length === 0) {
    alert("No hay productos en la venta")
    return
  }

  alert("✅ Venta registrada correctamente")

  setVentas([])
  setCliente("")
  setCodigo("")
  setProducto("")
  setPrecio("")
  setCantidad("")
}
  return (
    <div className="pagina">
      <h1>💰 Gestión de Ventas</h1>

      <form className="formulario-clientes" onSubmit={agregarProducto}>
        <select
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          required
        >
          <option value="">Seleccione un cliente</option>

          {clientes.map((c, index) => (
            <option key={index} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Código"
          value={codigo}
          onChange={(e) => buscarProducto(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Producto"
          value={producto}
          readOnly
          style={{
    backgroundColor: "#f2f2f2",
    cursor: "not-allowed"
  }}
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          readOnly
          style={{
    backgroundColor: "#f2f2f2",
    cursor: "not-allowed"
  }}
        />

        <input
          type="number"
          placeholder="Cantidad"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          required
        />

        <Boton
          texto="Agregar Producto"
          tipo="primario"
          type="submit"
        />
      </form>

      <table>
        
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Código</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Total parcial</th>
          </tr>
        </thead>

        <tbody>
          {ventas.map((venta, index) => (
            <tr key={index}>
              <td>{venta.cliente}</td>
              <td>{venta.codigo}</td>
              <td>{venta.producto}</td>
              <td>${venta.precio}</td>
              <td>{venta.cantidad}</td>
              <td>${venta.subtotal}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "25px", textAlign: "center" }}>
  <h2>Total de la venta: ${totalVenta}</h2>
  <div style={{ marginTop: "15px" }}></div>
  <Boton
  texto="Finalizar Venta"
  tipo="primario"
  onClick={finalizarVenta}
/>
</div>
    </div>
  )
}

export default Ventas