import { useEffect, useState } from "react"
import axios from "axios"
import Boton from "../components/Boton"
import logo from "../assets/logo.png"

const API_URL = "http://localhost:3000"

function Ventas() {
  const [clientes, setClientes] = useState([])
  const [productos, setProductos] = useState([])
  const [carrito, setCarrito] = useState([])

  const [idCliente, setIdCliente] = useState("")
  const [idProducto, setIdProducto] = useState("")
  const [cantidad, setCantidad] = useState("1")

  const [cargando, setCargando] = useState(true)
  const [procesandoVenta, setProcesandoVenta] = useState(false)

  // NUEVO: almacena los datos de la factura generada
  const [facturaGenerada, setFacturaGenerada] = useState(null)

  // Empleado autenticado
  const empleadoGuardado = JSON.parse(
    localStorage.getItem("empleado")
  )

  const idEmpleado = empleadoGuardado?.id_empleado

  useEffect(() => {
    cargarDatos()
  }, [])

  async function cargarDatos() {
    try {
      setCargando(true)

      const [respuestaClientes, respuestaProductos] =
        await Promise.all([
          axios.get(`${API_URL}/clientes`),
          axios.get(`${API_URL}/productos`)
        ])

      setClientes(respuestaClientes.data)
      setProductos(respuestaProductos.data)
    } catch (error) {
      console.error("Error al cargar los datos:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible cargar clientes y productos"
      )
    } finally {
      setCargando(false)
    }
  }

  // Producto seleccionado
  const productoSeleccionado = productos.find(
    (producto) =>
      Number(producto.id_producto) === Number(idProducto)
  )

  // Cantidad del producto que ya está en el carrito
  const cantidadEnCarrito = productoSeleccionado
    ? Number(
        carrito.find(
          (item) =>
            Number(item.id_producto) ===
            Number(productoSeleccionado.id_producto)
        )?.cantidad || 0
      )
    : 0

  // Stock restante disponible
  const stockRestante = productoSeleccionado
    ? Number(productoSeleccionado.stock) - cantidadEnCarrito
    : undefined

  // ==================================================
  // TOTAL DE LA VENTA
  // ==================================================

  const totalVenta = carrito.reduce((total, item) => {
    return (
      total +
      (Number(item.precio_unitario) || 0) *
        (Number(item.cantidad) || 0)
    )
  }, 0)

  function obtenerNombreCliente(cliente) {
    if (cliente?.nombre_completo) {
      return cliente.nombre_completo
    }

    const nombre = cliente?.nombre || ""
    const apellido = cliente?.apellido || ""

    return `${nombre} ${apellido}`.trim()
  }

  function obtenerNombreEmpleado() {
    if (!empleadoGuardado) {
      return "Empleado no identificado"
    }

    if (empleadoGuardado.nombre_completo) {
      return empleadoGuardado.nombre_completo
    }

    const nombre = empleadoGuardado.nombre || ""
    const apellido = empleadoGuardado.apellido || ""

    return `${nombre} ${apellido}`.trim()
  }

  // ==================================================
  // AGREGAR PRODUCTO
  // ==================================================

  function agregarProducto(e) {
    e.preventDefault()

    if (!idCliente) {
      alert("Seleccione un cliente")
      return
    }

    if (!productoSeleccionado) {
      alert("Seleccione un producto")
      return
    }

    const cantidadNumero = Number(cantidad)
    const stockDisponible = Number(productoSeleccionado.stock)
    const precioUnitario = Number(
      productoSeleccionado.precio_venta
    )

    if (
      !Number.isInteger(cantidadNumero) ||
      cantidadNumero <= 0
    ) {
      alert("Ingrese una cantidad válida")
      return
    }

    const productoExistente = carrito.find(
      (item) =>
        Number(item.id_producto) ===
        Number(productoSeleccionado.id_producto)
    )

    const cantidadActual = productoExistente
      ? Number(productoExistente.cantidad)
      : 0

    const nuevaCantidad = cantidadActual + cantidadNumero

    if (nuevaCantidad > stockDisponible) {
      alert(
        `No hay existencias suficientes. Disponible: ${
          stockDisponible - cantidadActual
        }`
      )
      return
    }

    if (productoExistente) {
      setCarrito((carritoAnterior) =>
        carritoAnterior.map((item) => {
          if (
            Number(item.id_producto) ===
            Number(productoSeleccionado.id_producto)
          ) {
            return {
              ...item,
              cantidad: nuevaCantidad
            }
          }

          return item
        })
      )
    } else {
      const nuevoItem = {
        id_producto: productoSeleccionado.id_producto,
        codigo: productoSeleccionado.codigo,
        nombre: productoSeleccionado.nombre,
        precio_unitario: precioUnitario,
        cantidad: cantidadNumero,
        stock_disponible: stockDisponible
      }

      setCarrito((carritoAnterior) => [
        ...carritoAnterior,
        nuevoItem
      ])
    }

    setIdProducto("")
    setCantidad("1")
  }

  // ==================================================
  // CAMBIAR CANTIDAD EN EL CARRITO
  // ==================================================

  function cambiarCantidad(idProductoCarrito, valor) {
    if (valor === "") {
      setCarrito((carritoAnterior) =>
        carritoAnterior.map((item) =>
          Number(item.id_producto) === Number(idProductoCarrito)
            ? {
                ...item,
                cantidad: ""
              }
            : item
        )
      )
      return
    }

    const nuevaCantidad = Number(valor)

    if (!Number.isInteger(nuevaCantidad)) {
      return
    }

    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(idProductoCarrito)
      return
    }

    setCarrito((carritoAnterior) =>
      carritoAnterior.map((item) => {
        if (
          Number(item.id_producto) !==
          Number(idProductoCarrito)
        ) {
          return item
        }

        if (
          nuevaCantidad >
          Number(item.stock_disponible)
        ) {
          alert(
            `Solo hay ${item.stock_disponible} unidades disponibles`
          )

          return item
        }

        return {
          ...item,
          cantidad: nuevaCantidad
        }
      })
    )
  }

  function confirmarCantidad(idProductoCarrito) {
    const item = carrito.find(
      (item) =>
        Number(item.id_producto) === Number(idProductoCarrito)
    )

    if (
      !item ||
      item.cantidad === "" ||
      Number(item.cantidad) <= 0
    ) {
      eliminarDelCarrito(idProductoCarrito)
    }
  }

  // ==================================================
  // ELIMINAR PRODUCTO
  // ==================================================

  function eliminarDelCarrito(idProductoEliminar) {
    setCarrito((carritoAnterior) =>
      carritoAnterior.filter(
        (item) =>
          Number(item.id_producto) !==
          Number(idProductoEliminar)
      )
    )
  }

  // ==================================================
  // LIMPIAR VENTA
  // ==================================================

  function limpiarVenta() {
    setCarrito([])
    setIdCliente("")
    setIdProducto("")
    setCantidad("1")
  }

  // ==================================================
  // FINALIZAR VENTA
  // ==================================================

  async function finalizarVenta() {
    if (!idCliente) {
      alert("Seleccione un cliente")
      return
    }

    if (carrito.length === 0) {
      alert("Agregue al menos un producto")
      return
    }

    if (
      carrito.some(
        (item) =>
          Number(item.cantidad) <= 0
      )
    ) {
      alert(
        "Hay productos con cantidad inválida en el carrito"
      )
      return
    }

    if (!idEmpleado) {
      alert("No hay un empleado autenticado")
      return
    }

    const confirmar = window.confirm(
      `¿Desea registrar la venta por $${totalVenta.toLocaleString(
        "es-CO"
      )}?`
    )

    if (!confirmar) {
      return
    }

    const clienteSeleccionado = clientes.find(
      (cliente) =>
        Number(cliente.id_cliente) === Number(idCliente)
    )

    // Guardamos copia de los productos antes de limpiar
    const productosFactura = carrito.map((item) => ({
      ...item
    }))

    const datosVenta = {
      id_cliente: Number(idCliente),
      id_empleado: Number(idEmpleado),

      productos: carrito.map((item) => ({
        id_producto: Number(item.id_producto),
        cantidad: Number(item.cantidad),
        precio_unitario: Number(item.precio_unitario)
      }))
    }

    try {
      setProcesandoVenta(true)

      const respuesta = await axios.post(
        `${API_URL}/ventas`,
        datosVenta
      )

      // ==================================================
      // GENERAR FACTURA
      // ==================================================

      setFacturaGenerada({
        id_venta: respuesta.data.id_venta,
        fecha: new Date(),
        cliente: clienteSeleccionado,
        empleado: empleadoGuardado,
        productos: productosFactura,
        total: Number(respuesta.data.total)
      })

      alert(
        `Venta registrada correctamente\n` +
          `Número de venta: ${respuesta.data.id_venta}\n` +
          `Total: $${Number(
            respuesta.data.total
          ).toLocaleString("es-CO")}`
      )

      limpiarVenta()

      await cargarDatos()
    } catch (error) {
      console.error(
        "Error al registrar la venta:",
        error
      )

      alert(
        error.response?.data?.mensaje ||
          "No fue posible registrar la venta"
      )
    } finally {
      setProcesandoVenta(false)
    }
  }

  // ==================================================
  // IMPRIMIR FACTURA
  // ==================================================

  function imprimirFactura() {
    if (!facturaGenerada) {
      return
    }

    const fecha = new Date(
      facturaGenerada.fecha
    ).toLocaleString("es-CO", {
      dateStyle: "medium",
      timeStyle: "short"
    })

    const nombreCliente =
      obtenerNombreCliente(
        facturaGenerada.cliente
      )

    const nombreEmpleado =
      facturaGenerada.empleado?.nombre_completo ||
      `${facturaGenerada.empleado?.nombre || ""} ${
        facturaGenerada.empleado?.apellido || ""
      }`.trim()

    const filasProductos =
      facturaGenerada.productos
        .map((item) => {
          const subtotal =
            Number(item.precio_unitario) *
            Number(item.cantidad)

          return `
            <tr>
              <td>${item.codigo || ""}</td>
              <td>${item.nombre}</td>
              <td>${item.cantidad}</td>
              <td>$${Number(
                item.precio_unitario
              ).toLocaleString("es-CO")}</td>
              <td>$${subtotal.toLocaleString(
                "es-CO"
              )}</td>
            </tr>
          `
        })
        .join("")

    const ventanaImpresion =
      window.open(
        "",
        "_blank",
        "width=900,height=700"
      )

    if (!ventanaImpresion) {
      alert(
        "El navegador bloqueó la ventana de impresión"
      )
      return
    }

    ventanaImpresion.document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>
          Factura ${facturaGenerada.id_venta}
        </title>

        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #222;
          }

          .factura {
            max-width: 850px;
            margin: auto;
          }

          .encabezado {
            text-align: center;
            border-bottom: 3px solid #1f4e79;
            padding-bottom: 15px;
            margin-bottom: 25px;
          }

          .encabezado h1 {
            margin: 5px 0;
            color: #1f4e79;
          }

          .encabezado h2 {
            margin: 5px 0;
          }

          .datos {
            margin-bottom: 25px;
          }

          .datos p {
            margin: 6px 0;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
          }

          th,
          td {
            border: 1px solid #ccc;
            padding: 10px;
            text-align: center;
          }

          th {
            background-color: #1f4e79;
            color: white;
          }

          .total {
            text-align: right;
            margin-top: 25px;
            font-size: 22px;
            font-weight: bold;
          }

          .gracias {
            text-align: center;
            margin-top: 35px;
            font-size: 16px;
          }

          @media print {
            body {
              margin: 15px;
            }
          }
        </style>
      </head>

      <body>

        <div class="factura">

          <div class="encabezado">
            <h1>SoftwareAxel</h1>
            <h2>FACTURA DE VENTA</h2>
          </div>

          <div class="datos">

            <p>
              <strong>Factura No.:</strong>
              ${facturaGenerada.id_venta}
            </p>

            <p>
              <strong>Fecha:</strong>
              ${fecha}
            </p>

            <p>
              <strong>Cliente:</strong>
              ${nombreCliente}
            </p>

            <p>
              <strong>Empleado:</strong>
              ${nombreEmpleado}
            </p>

          </div>

          <table>

            <thead>
              <tr>
                <th>Código</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              ${filasProductos}
            </tbody>

          </table>

          <div class="total">
            TOTAL:
            $${Number(
              facturaGenerada.total
            ).toLocaleString("es-CO")}
          </div>

          <div class="gracias">
            Gracias por su compra
          </div>

        </div>

        <script>
          window.onload = function () {
            window.print()
          }
        </script>

      </body>
      </html>
    `)

    ventanaImpresion.document.close()
  }

  // ==================================================
  // CERRAR FACTURA
  // ==================================================

  function cerrarFactura() {
    setFacturaGenerada(null)
  }

  // ==================================================
  // CARGANDO
  // ==================================================

  if (cargando) {
    return (
      <div className="pagina">
        <h1>💰 Gestión de Ventas</h1>

        <p>
          Cargando clientes y productos...
        </p>
      </div>
    )
  }

  // ==================================================
  // INTERFAZ
  // ==================================================

  return (
    <div className="pagina">

      <h1>
        💰 Gestión de Ventas
      </h1>

      {/* ============================================= */}
      {/* FORMULARIO DE VENTA */}
      {/* ============================================= */}

      <form
        className="formulario-clientes"
        onSubmit={agregarProducto}
      >

        <select
          value={idCliente}
          onChange={(e) =>
            setIdCliente(e.target.value)
          }
          required
          disabled={carrito.length > 0}
        >

          <option value="">
            Seleccione un cliente
          </option>

          {clientes.map((cliente) => (
            <option
              key={cliente.id_cliente}
              value={cliente.id_cliente}
            >
              {obtenerNombreCliente(cliente)}
            </option>
          ))}

        </select>

        <select
          value={idProducto}
          onChange={(e) => {
            setIdProducto(e.target.value)
            setCantidad("1")
          }}
          required
        >

          <option value="">
            Seleccione un producto
          </option>

          {productos.map((producto) => (
            <option
              key={producto.id_producto}
              value={producto.id_producto}
              disabled={
                Number(producto.stock) === 0
              }
            >

              {producto.codigo} -{" "}
              {producto.nombre} - Stock:{" "}
              {producto.stock}

            </option>
          ))}

        </select>

        <input
          type="text"
          placeholder="Producto"
          value={
            productoSeleccionado?.nombre || ""
          }
          readOnly
          style={{
            backgroundColor: "#f2f2f2",
            cursor: "not-allowed"
          }}
        />

        <input
          type="number"
          placeholder="Precio"
          value={
            productoSeleccionado?.precio_venta ||
            ""
          }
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
          min="1"
          max={stockRestante ?? undefined}
          onChange={(e) =>
            setCantidad(e.target.value)
          }
          required
        />

        <Boton
          texto="Agregar Producto"
          tipo="primario"
          type="submit"
        />

      </form>

      {/* ============================================= */}
      {/* TABLA DEL CARRITO */}
      {/* ============================================= */}

      <table>

        <thead>

          <tr>
            <th>Código</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Total parcial</th>
            <th>Acciones</th>
          </tr>

        </thead>

        <tbody>

          {carrito.length === 0 ? (

            <tr>
              <td colSpan="6">
                No hay productos agregados a la venta
              </td>
            </tr>

          ) : (

            carrito.map((item) => {

              const subtotal =
                (Number(item.precio_unitario) || 0) *
                (Number(item.cantidad) || 0)

              return (

                <tr key={item.id_producto}>

                  <td>
                    {item.codigo}
                  </td>

                  <td>
                    {item.nombre}
                  </td>

                  <td>
                    $
                    {Number(
                      item.precio_unitario
                    ).toLocaleString("es-CO")}
                  </td>

                  <td>

                    <input
                      type="number"
                      min="1"
                      max={
                        item.stock_disponible
                      }
                      value={item.cantidad}
                      onChange={(e) =>
                        cambiarCantidad(
                          item.id_producto,
                          e.target.value
                        )
                      }
                      onBlur={() =>
                        confirmarCantidad(
                          item.id_producto
                        )
                      }
                      style={{
                        width: "75px"
                      }}
                    />

                  </td>

                  <td>
                    $
                    {subtotal.toLocaleString(
                      "es-CO"
                    )}
                  </td>

                  <td>

                    <Boton
                      texto="Quitar"
                      tipo="eliminar"
                      type="button"
                      onClick={() =>
                        eliminarDelCarrito(
                          item.id_producto
                        )
                      }
                    />

                  </td>

                </tr>
              )
            })
          )}

        </tbody>

      </table>

      {/* ============================================= */}
      {/* TOTAL */}
      {/* ============================================= */}

      <div
        style={{
          marginTop: "25px",
          textAlign: "center"
        }}
      >

        <h2>
          Total de la venta: $
          {totalVenta.toLocaleString("es-CO")}
        </h2>

        <div
          style={{
            marginTop: "15px"
          }}
        >

          <Boton
            texto={
              procesandoVenta
                ? "Registrando venta..."
                : "Finalizar Venta"
            }
            tipo="primario"
            type="button"
            onClick={finalizarVenta}
            disabled={procesandoVenta}
          />

          {carrito.length > 0 && (

            <button
              type="button"
              onClick={limpiarVenta}
              disabled={procesandoVenta}
              style={{
                marginLeft: "10px"
              }}
            >
              Cancelar venta
            </button>

          )}

        </div>

      </div>

      {/* ============================================= */}
      {/* FACTURA GENERADA */}
      {/* ============================================= */}

      {facturaGenerada && (

        <div
          style={{
            margin: "40px auto",
            maxWidth: "900px",
            padding: "30px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "10px",
            boxShadow:
              "0 4px 15px rgba(0,0,0,0.15)"
          }}
        >

          <div
            style={{
              textAlign: "center",
              marginBottom: "20px"
            }}
          >

            <img
              src={logo}
              alt="SoftwareAxel"
              style={{
                width: "100px",
                marginBottom: "10px"
              }}
            />

            <h2>
              SoftwareAxel
            </h2>

            <h2>
              FACTURA DE VENTA
            </h2>

          </div>

          <hr />

          <div
            style={{
              textAlign: "left",
              marginTop: "20px",
              marginBottom: "20px"
            }}
          >

            <p>
              <strong>
                Número de factura:
              </strong>{" "}
              {facturaGenerada.id_venta}
            </p>

            <p>
              <strong>
                Fecha:
              </strong>{" "}
              {new Date(
                facturaGenerada.fecha
              ).toLocaleString("es-CO")}
            </p>

            <p>
              <strong>
                Cliente:
              </strong>{" "}
              {obtenerNombreCliente(
                facturaGenerada.cliente
              )}
            </p>

            <p>
              <strong>
                Empleado:
              </strong>{" "}
              {obtenerNombreEmpleado()}
            </p>

            {empleadoGuardado?.cargo && (
              <p>
                <strong>
                  Cargo:
                </strong>{" "}
                {empleadoGuardado.cargo}
              </p>
            )}

          </div>

          <table>

            <thead>

              <tr>
                <th>Código</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio</th>
                <th>Subtotal</th>
              </tr>

            </thead>

            <tbody>

              {facturaGenerada.productos.map(
                (item) => {

                  const subtotal =
                    Number(
                      item.precio_unitario
                    ) *
                    Number(
                      item.cantidad
                    )

                  return (

                    <tr key={item.id_producto}>

                      <td>
                        {item.codigo}
                      </td>

                      <td>
                        {item.nombre}
                      </td>

                      <td>
                        {item.cantidad}
                      </td>

                      <td>
                        $
                        {Number(
                          item.precio_unitario
                        ).toLocaleString(
                          "es-CO"
                        )}
                      </td>

                      <td>
                        $
                        {subtotal.toLocaleString(
                          "es-CO"
                        )}
                      </td>

                    </tr>
                  )
                }
              )}

            </tbody>

          </table>

          <div
            style={{
              textAlign: "right",
              marginTop: "25px"
            }}
          >

            <h2>
              TOTAL: $
              {Number(
                facturaGenerada.total
              ).toLocaleString("es-CO")}
            </h2>

          </div>

          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              fontWeight: "bold"
            }}
          >
            Gracias por su compra
          </p>

          <div
            style={{
              textAlign: "center",
              marginTop: "25px"
            }}
          >

            <button
              type="button"
              onClick={imprimirFactura}
              style={{
                padding: "10px 20px",
                marginRight: "10px",
                cursor: "pointer"
              }}
            >
              🖨️ Imprimir factura
            </button>

            <button
              type="button"
              onClick={cerrarFactura}
              style={{
                padding: "10px 20px",
                cursor: "pointer"
              }}
            >
              Cerrar factura
            </button>

          </div>

        </div>

      )}

    </div>
  )
}

export default Ventas