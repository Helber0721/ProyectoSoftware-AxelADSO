import { useState } from "react"
import Boton from "../components/Boton"
function Inventario() {

  const [inventario, setInventario] = useState([
    
    {
      id: 1,
      codigo: "P001",
      producto: "Arroz Diana",
      categoria: "Granos",
      stock: 50
    },
    {
      id: 2,
      codigo: "P002",
      producto: "Azúcar",
      categoria: "Granos",
      stock: 8
    },
    {
      id: 3,
      codigo: "P003",
      producto: "Sal",
      categoria: "Condimentos",
      stock: 0
    }
  ])
const [codigoEditando, setCodigoEditando] = useState(null)
const [nuevoStock, setNuevoStock] = useState("")
  return (
    <div>

      <h1>📦 Gestión de Inventario</h1>

      <table>

        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Stock</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {inventario.map((producto) => (

            <tr key={producto.id}>

              <td>{producto.codigo}</td>
              <td>{producto.producto}</td>
              <td>{producto.categoria}</td>
              <td>{producto.stock}</td>

              <td>

                {producto.stock === 0
                  ? "🔴 Agotado"
                  : producto.stock <= 10
                  ? "🟡 Bajo stock"
                  : "🟢 Disponible"}

              </td>
               <td>
            <Boton
    
  texto="Editar"
  tipo="editar"
  onClick={() => {
    setCodigoEditando(producto.codigo)
    setNuevoStock(producto.stock)
  }}
/>
  {codigoEditando === producto.codigo && (
  <div>
    <input
      type="number"
      value={nuevoStock}
      onChange={(e) => setNuevoStock(e.target.value)}
      placeholder="Nuevo stock"
    />

    <Boton
      texto="Guardar"
      tipo="primario"
      onClick={() => {
        setInventario(
          inventario.map((item) =>
            item.codigo === producto.codigo
              ? { ...item, stock: Number(nuevoStock) }
              : item
          )
        )
        setCodigoEditando(null)
        setNuevoStock("")
      }}
    />
  </div>
)}
</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}

export default Inventario