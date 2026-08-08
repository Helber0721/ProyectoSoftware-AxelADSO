import Boton from "../components/Boton"
import axios from "axios"
import { useEffect, useState } from "react"

function Productos() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])

  const [codigo, setCodigo] = useState("")
  const [nombre, setNombre] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [idCategoria, setIdCategoria] = useState("")
  const [compra, setCompra] = useState("")
  const [venta, setVenta] = useState("")
  const [stock, setStock] = useState("")
  const [editandoId, setEditandoId] = useState(null)

  useEffect(() => {
    cargarProductos()
    cargarCategorias()
  }, [])

  async function cargarProductos() {
    try {
      const respuesta = await axios.get(
        "http://localhost:3000/productos"
      )

      setProductos(respuesta.data)
    } catch (error) {
      console.error("Error al cargar productos:", error)
    }
  }

  async function cargarCategorias() {
    try {
      const respuesta = await axios.get(
        "http://localhost:3000/categorias"
      )

      setCategorias(respuesta.data)
    } catch (error) {
      console.error("Error al cargar categorías:", error)
    }
  }

  async function guardarProducto(e) {
    e.preventDefault()

    const estabaEditando = editandoId !== null

    const producto = {
      codigo: codigo.trim(),
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio_compra: Number(compra),
      precio_venta: Number(venta),
      stock: Number(stock),
      id_categoria: Number(idCategoria),
      id_proveedor: 1
    }

    if (
      !producto.codigo ||
      !producto.nombre ||
      !producto.descripcion ||
      !producto.id_categoria
    ) {
      alert("Complete todos los campos obligatorios")
      return
    }

    if (
      producto.precio_compra < 0 ||
      producto.precio_venta < 0 ||
      producto.stock < 0
    ) {
      alert("Los precios y las existencias no pueden ser negativos")
      return
    }

    try {
      if (estabaEditando) {
        await axios.put(
          `http://localhost:3000/productos/${editandoId}`,
          producto
        )
      } else {
        await axios.post(
          "http://localhost:3000/productos",
          producto
        )
      }

      await cargarProductos()
      limpiarFormulario()

      alert(
        estabaEditando
          ? "Producto actualizado correctamente"
          : "Producto registrado correctamente"
      )
    } catch (error) {
      console.error("Error al guardar producto:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible guardar el producto"
      )
    }
  }

  function editarProducto(producto) {
    setEditandoId(producto.id_producto)
    setCodigo(producto.codigo || "")
    setNombre(producto.nombre || "")
    setDescripcion(producto.descripcion || "")
    setIdCategoria(String(producto.id_categoria || ""))
    setCompra(producto.precio_compra || "")
    setVenta(producto.precio_venta || "")
    setStock(producto.stock || "")

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  async function eliminarProducto(id) {
    const confirmar = window.confirm(
      "¿Está seguro de eliminar este producto?"
    )

    if (!confirmar) {
      return
    }

    try {
      await axios.delete(
        `http://localhost:3000/productos/${id}`
      )

      await cargarProductos()

      if (editandoId === id) {
        limpiarFormulario()
      }

      alert("Producto eliminado correctamente")
    } catch (error) {
      console.error("Error al eliminar producto:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible eliminar el producto"
      )
    }
  }

  function limpiarFormulario() {
    setCodigo("")
    setNombre("")
    setDescripcion("")
    setIdCategoria("")
    setCompra("")
    setVenta("")
    setStock("")
    setEditandoId(null)
  }

  function obtenerNombreCategoria(idCategoriaProducto) {
    const categoriaEncontrada = categorias.find(
      (categoria) =>
        Number(categoria.id_categoria) ===
        Number(idCategoriaProducto)
    )

    return categoriaEncontrada
      ? categoriaEncontrada.nombre
      : "Sin categoría"
  }

  return (
    <div className="pagina">
      <h1>📦 Gestión de Productos</h1>

      <form
        className="formulario-clientes"
        onSubmit={guardarProducto}
      >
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
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
        />

        <select
          value={idCategoria}
          onChange={(e) => setIdCategoria(e.target.value)}
          required
        >
          <option value="">
            Seleccione una categoría
          </option>

          {categorias.map((categoria) => (
            <option
              key={categoria.id_categoria}
              value={categoria.id_categoria}
            >
              {categoria.nombre}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Precio compra"
          value={compra}
          onChange={(e) => setCompra(e.target.value)}
          min="0"
          step="0.01"
          required
        />

        <input
          type="number"
          placeholder="Precio venta"
          value={venta}
          onChange={(e) => setVenta(e.target.value)}
          min="0"
          step="0.01"
          required
        />

        <input
          type="number"
          placeholder="Existencias"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          min="0"
          required
        />

        <Boton
          texto={
            editandoId !== null
              ? "Actualizar Producto"
              : "Guardar Producto"
          }
          tipo="primario"
          type="submit"
        />

        {editandoId !== null && (
          <button
            type="button"
            onClick={limpiarFormulario}
          >
            Cancelar edición
          </button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Compra</th>
            <th>Venta</th>
            <th>Existencias</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.length === 0 ? (
            <tr>
              <td colSpan="7">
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
                  $
                  {Number(
                    producto.precio_compra
                  ).toLocaleString()}
                </td>

                <td>
                  $
                  {Number(
                    producto.precio_venta
                  ).toLocaleString()}
                </td>

                <td>{producto.stock}</td>

                <td>
                  <Boton
                    texto="Editar"
                    tipo="editar"
                    type="button"
                    onClick={() =>
                      editarProducto(producto)
                    }
                  />

                  <Boton
                    texto="Eliminar"
                    tipo="eliminar"
                    type="button"
                    onClick={() =>
                      eliminarProducto(
                        producto.id_producto
                      )
                    }
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Productos