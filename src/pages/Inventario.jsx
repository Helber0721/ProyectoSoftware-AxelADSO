import { useEffect, useState } from "react"
import axios from "axios"
import Boton from "../components/Boton"

function Inventario() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])

  const [productoEditando, setProductoEditando] = useState(null)
  const [nuevoStock, setNuevoStock] = useState("")
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    cargarDatos()
  }, [])

  async function cargarDatos() {
    try {
      setCargando(true)

      const [respuestaProductos, respuestaCategorias] =
        await Promise.all([
          axios.get("http://localhost:3000/productos"),
          axios.get("http://localhost:3000/categorias")
        ])

      setProductos(respuestaProductos.data)
      setCategorias(respuestaCategorias.data)
    } catch (error) {
      console.error("Error al cargar el inventario:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible cargar el inventario"
      )
    } finally {
      setCargando(false)
    }
  }

  function obtenerNombreCategoria(idCategoria) {
    const categoriaEncontrada = categorias.find(
      (categoria) =>
        Number(categoria.id_categoria) === Number(idCategoria)
    )

    return categoriaEncontrada
      ? categoriaEncontrada.nombre
      : "Sin categoría"
  }

  function obtenerEstado(stock) {
    const cantidad = Number(stock)

    if (cantidad === 0) {
      return "🔴 Agotado"
    }

    if (cantidad <= 10) {
      return "🟡 Stock bajo"
    }

    return "🟢 Disponible"
  }

  function iniciarEdicion(producto) {
    setProductoEditando(producto)
    setNuevoStock(String(producto.stock))
  }

  function cancelarEdicion() {
    setProductoEditando(null)
    setNuevoStock("")
  }

  async function actualizarStock() {
    if (!productoEditando) {
      return
    }

    const stockConvertido = Number(nuevoStock)

    if (
      nuevoStock === "" ||
      Number.isNaN(stockConvertido) ||
      stockConvertido < 0
    ) {
      alert("Ingrese una cantidad válida de existencias")
      return
    }

    const productoActualizado = {
      codigo: productoEditando.codigo,
      nombre: productoEditando.nombre,
      descripcion: productoEditando.descripcion,
      precio_compra: Number(productoEditando.precio_compra),
      precio_venta: Number(productoEditando.precio_venta),
      stock: stockConvertido,
      id_categoria: Number(productoEditando.id_categoria),
      id_proveedor: Number(productoEditando.id_proveedor)
    }

    try {
      await axios.put(
        `http://localhost:3000/productos/${productoEditando.id_producto}`,
        productoActualizado
      )

      await cargarDatos()
      cancelarEdicion()

      alert("Existencias actualizadas correctamente")
    } catch (error) {
      console.error("Error al actualizar existencias:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible actualizar las existencias"
      )
    }
  }

  if (cargando) {
    return (
      <div className="pagina">
        <h1>📦 Gestión de Inventario</h1>
        <p>Cargando inventario...</p>
      </div>
    )
  }

  return (
    <div className="pagina">
      <h1>📦 Gestión de Inventario</h1>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Existencias</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.length === 0 ? (
            <tr>
              <td colSpan="6">
                No hay productos registrados
              </td>
            </tr>
          ) : (
            productos.map((producto) => (
              <tr key={producto.id_producto}>
                <td>{producto.codigo}</td>

                <td>{producto.nombre}</td>

                <td>
                  {obtenerNombreCategoria(
                    producto.id_categoria
                  )}
                </td>

                <td>
                  {productoEditando?.id_producto ===
                  producto.id_producto ? (
                    <input
                      type="number"
                      value={nuevoStock}
                      min="0"
                      onChange={(e) =>
                        setNuevoStock(e.target.value)
                      }
                      style={{ width: "90px" }}
                    />
                  ) : (
                    producto.stock
                  )}
                </td>

                <td>{obtenerEstado(producto.stock)}</td>

                <td>
                  {productoEditando?.id_producto ===
                  producto.id_producto ? (
                    <>
                      <Boton
                        texto="Guardar"
                        tipo="primario"
                        type="button"
                        onClick={actualizarStock}
                      />

                      <button
                        type="button"
                        onClick={cancelarEdicion}
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <Boton
                      texto="Editar"
                      tipo="editar"
                      type="button"
                      onClick={() =>
                        iniciarEdicion(producto)
                      }
                    />
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Inventario