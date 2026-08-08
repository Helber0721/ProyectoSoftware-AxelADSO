const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

// Consultar todas las ventas
router.get("/", (req, res) => {
  const sql = `
    SELECT
      v.id_venta,
      v.fecha,
      v.total,
      v.id_cliente,
      v.id_empleado,
      CONCAT(c.nombre, ' ', c.apellido) AS cliente
    FROM venta v
    INNER JOIN cliente c
      ON v.id_cliente = c.id_cliente
    ORDER BY v.id_venta DESC
  `

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar ventas:", error)

      return res.status(500).json({
        mensaje: "Error al consultar las ventas"
      })
    }

    res.json(resultados)
  })
})

// Registrar una venta completa
router.post("/", (req, res) => {
  const {
    id_cliente,
    id_empleado,
    productos
  } = req.body

  if (!id_cliente) {
    return res.status(400).json({
      mensaje: "Debe seleccionar un cliente"
    })
  }

  if (!id_empleado) {
    return res.status(400).json({
      mensaje: "Debe indicar el empleado"
    })
  }

  if (!Array.isArray(productos) || productos.length === 0) {
    return res.status(400).json({
      mensaje: "La venta debe contener al menos un producto"
    })
  }

  const total = productos.reduce(
    (acumulado, producto) =>
      acumulado +
      Number(producto.precio_unitario) *
        Number(producto.cantidad),
    0
  )

  conexion.beginTransaction((errorTransaccion) => {
    if (errorTransaccion) {
      console.error(errorTransaccion)

      return res.status(500).json({
        mensaje: "No fue posible iniciar la transacción"
      })
    }

    const sqlVenta = `
      INSERT INTO venta
      (fecha, total, id_cliente, id_empleado)
      VALUES (NOW(), ?, ?, ?)
    `

    conexion.query(
      sqlVenta,
      [total, id_cliente, id_empleado],
      (errorVenta, resultadoVenta) => {
        if (errorVenta) {
          return conexion.rollback(() => {
            console.error("Error al guardar venta:", errorVenta)

            res.status(500).json({
              mensaje: "Error al registrar la venta"
            })
          })
        }

        const idVenta = resultadoVenta.insertId

        procesarProducto(0)

        function procesarProducto(indice) {
          if (indice >= productos.length) {
            return conexion.commit((errorCommit) => {
              if (errorCommit) {
                return conexion.rollback(() => {
                  console.error(errorCommit)

                  res.status(500).json({
                    mensaje: "Error al confirmar la venta"
                  })
                })
              }

              res.status(201).json({
                mensaje: "Venta registrada correctamente",
                id_venta: idVenta,
                total
              })
            })
          }

          const producto = productos[indice]
          const cantidad = Number(producto.cantidad)
          const precioUnitario = Number(
            producto.precio_unitario
          )
          const subtotal = cantidad * precioUnitario

          if (
            !producto.id_producto ||
            !Number.isInteger(cantidad) ||
            cantidad <= 0
          ) {
            return conexion.rollback(() => {
              res.status(400).json({
                mensaje: "Producto o cantidad no válidos"
              })
            })
          }

          const sqlStock = `
            SELECT nombre, stock
            FROM producto
            WHERE id_producto = ?
            FOR UPDATE
          `

          conexion.query(
            sqlStock,
            [producto.id_producto],
            (errorStock, resultadosStock) => {
              if (errorStock) {
                return conexion.rollback(() => {
                  console.error(errorStock)

                  res.status(500).json({
                    mensaje:
                      "Error al consultar las existencias"
                  })
                })
              }

              if (resultadosStock.length === 0) {
                return conexion.rollback(() => {
                  res.status(404).json({
                    mensaje: "Producto no encontrado"
                  })
                })
              }

              const productoBD = resultadosStock[0]

              if (Number(productoBD.stock) < cantidad) {
                return conexion.rollback(() => {
                  res.status(409).json({
                    mensaje:
                      `Existencias insuficientes para ` +
                      productoBD.nombre
                  })
                })
              }

              const sqlDetalle = `
                INSERT INTO detalle_venta
                (
                  id_venta,
                  id_producto,
                  cantidad,
                  precio_unitario,
                  subtotal
                )
                VALUES (?, ?, ?, ?, ?)
              `

              conexion.query(
                sqlDetalle,
                [
                  idVenta,
                  producto.id_producto,
                  cantidad,
                  precioUnitario,
                  subtotal
                ],
                (errorDetalle) => {
                  if (errorDetalle) {
                    return conexion.rollback(() => {
                      console.error(errorDetalle)

                      res.status(500).json({
                        mensaje:
                          "Error al guardar el detalle"
                      })
                    })
                  }

                  const sqlActualizarStock = `
                    UPDATE producto
                    SET stock = stock - ?
                    WHERE id_producto = ?
                  `

                  conexion.query(
                    sqlActualizarStock,
                    [
                      cantidad,
                      producto.id_producto
                    ],
                    (errorActualizar) => {
                      if (errorActualizar) {
                        return conexion.rollback(() => {
                          console.error(errorActualizar)

                          res.status(500).json({
                            mensaje:
                              "Error al actualizar el inventario"
                          })
                        })
                      }

                      procesarProducto(indice + 1)
                    }
                  )
                }
              )
            }
          )
        }
      }
    )
  })
})

// Consultar el detalle de una venta
router.get("/:id/detalle", (req, res) => {
  const { id } = req.params

  const sql = `
    SELECT
      d.id_detalle,
      d.id_venta,
      d.id_producto,
      p.codigo,
      p.nombre AS producto,
      d.cantidad,
      d.precio_unitario,
      d.subtotal
    FROM detalle_venta d
    INNER JOIN producto p
      ON d.id_producto = p.id_producto
    WHERE d.id_venta = ?
  `

  conexion.query(sql, [id], (error, resultados) => {
    if (error) {
      console.error(error)

      return res.status(500).json({
        mensaje: "Error al consultar el detalle"
      })
    }

    res.json(resultados)
  })
})

module.exports = router