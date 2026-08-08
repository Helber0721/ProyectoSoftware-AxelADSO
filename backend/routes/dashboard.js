const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

router.get("/", (req, res) => {
  const consultas = {
    productos: `
      SELECT COUNT(*) AS total
      FROM producto
    `,

    clientes: `
      SELECT COUNT(*) AS total
      FROM cliente
    `,

    ventasHoy: `
      SELECT COUNT(*) AS total
      FROM venta
      WHERE DATE(fecha) = CURDATE()
    `,

    proveedores: `
      SELECT COUNT(*) AS total
      FROM proveedor
    `,

    inventario: `
      SELECT COUNT(*) AS total
      FROM producto
      WHERE stock > 0
    `,

    bajoStock: `
      SELECT COUNT(*) AS total
      FROM producto
      WHERE stock > 0 AND stock <= 5
    `
  }

  conexion.query(consultas.productos, (errorProductos, resultadoProductos) => {
    if (errorProductos) {
      console.error(errorProductos)

      return res.status(500).json({
        mensaje: "Error al consultar productos"
      })
    }

    conexion.query(consultas.clientes, (errorClientes, resultadoClientes) => {
      if (errorClientes) {
        console.error(errorClientes)

        return res.status(500).json({
          mensaje: "Error al consultar clientes"
        })
      }

      conexion.query(consultas.ventasHoy, (errorVentas, resultadoVentas) => {
        if (errorVentas) {
          console.error(errorVentas)

          return res.status(500).json({
            mensaje: "Error al consultar ventas"
          })
        }

        conexion.query(
          consultas.proveedores,
          (errorProveedores, resultadoProveedores) => {
            if (errorProveedores) {
              console.error(errorProveedores)

              return res.status(500).json({
                mensaje: "Error al consultar proveedores"
              })
            }

            conexion.query(
              consultas.inventario,
              (errorInventario, resultadoInventario) => {
                if (errorInventario) {
                  console.error(errorInventario)

                  return res.status(500).json({
                    mensaje: "Error al consultar inventario"
                  })
                }

                conexion.query(
                  consultas.bajoStock,
                  (errorBajoStock, resultadoBajoStock) => {
                    if (errorBajoStock) {
                      console.error(errorBajoStock)

                      return res.status(500).json({
                        mensaje: "Error al consultar productos con bajo stock"
                      })
                    }

                    res.json({
                      productos: resultadoProductos[0].total,
                      clientes: resultadoClientes[0].total,
                      ventasHoy: resultadoVentas[0].total,
                      proveedores: resultadoProveedores[0].total,
                      inventario: resultadoInventario[0].total,
                      bajoStock: resultadoBajoStock[0].total
                    })
                  }
                )
              }
            )
          }
        )
      })
    })
  })
})

module.exports = router