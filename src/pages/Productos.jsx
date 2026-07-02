
import Boton from "../components/Boton"
import axios from "axios"
import { useState, useEffect } from "react"
function Productos() {
  const [productos, setProductos] = useState([])
  const [codigo, setCodigo] = useState("")
const [nombre, setNombre] = useState("")
const [categoria, setCategoria] = useState("Granos")
const [compra, setCompra] = useState("")
const [venta, setVenta] = useState("")
const [stock, setStock] = useState("")
const [editandoId, setEditandoId] = useState(null)

useEffect(() => {
  cargarProductos()
}, [])

function cargarProductos() {
  axios
    .get("http://localhost:3000/productos")
    .then((respuesta) => {
      setProductos(respuesta.data)
    })
    .catch((error) => {
      console.error(error)
    })
}

  function guardarProducto(e) {
    e.preventDefault()

    const producto = {
      nombre,
      descripcion: codigo,
      precio_compra: compra,
      precio_venta: venta,
      stock,
      id_categoria: 1,
      id_proveedor: 1
    }

    if (editandoId !== null) {
      fetch(`http://localhost:3000/productos/${editandoId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(producto)
      })
        .then((res) => res.json())
        .then(() => {
          cargarProductos()
          limpiarFormulario()
        })
    } else {
      fetch("http://localhost:3000/productos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(producto)
      })
        .then((res) => res.json())
        .then(() => {
          cargarProductos()
          limpiarFormulario()
        })
    }
  }

  function editarProducto(producto) {
    setEditandoId(producto.id_producto)
    setCodigo(producto.descripcion)
    setNombre(producto.nombre)
    setCategoria("Granos")
    setCompra(producto.precio_compra)
    setVenta(producto.precio_venta)
    setStock(producto.stock)
  }

  function eliminarProducto(id) {
    fetch(`http://localhost:3000/productos/${id}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then(() => cargarProductos())
  }

  function limpiarFormulario() {
    setCodigo("")
    setNombre("")
    setCategoria("Granos")
    setCompra("")
    setVenta("")
    setStock("")
    setEditandoId(null)
  }

  return (
    <div className="pagina">
      <h1>📦 Gestión de Productos</h1>

      <form className="formulario-clientes" onSubmit={guardarProducto}>
        <input
          type="text"
          placeholder="Código"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio compra"
          value={compra}
          onChange={(e) => setCompra(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio venta"
          value={venta}
          onChange={(e) => setVenta(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <Boton
          texto={editandoId !== null ? "Actualizar Producto" : "Guardar Producto"}
          tipo="primario"
          type="submit"
        />
      </form>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Compra</th>
            <th>Venta</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id_producto}>
              <td>{producto.descripcion}</td>
              <td>{producto.nombre}</td>
              <td>{categoria}</td>
              <td>${Number(producto.precio_compra).toLocaleString()}</td>
              <td>${Number(producto.precio_venta).toLocaleString()}</td>
              <td>{producto.stock}</td>
              <td>
                <Boton
                  texto="Editar"
                  tipo="editar"
                  onClick={() => editarProducto(producto)}
                />

                <Boton
                  texto="Eliminar"
                  tipo="eliminar"
                  onClick={() => eliminarProducto(producto.id_producto)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Productos