const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

// Obtener todos los productos
router.get("/", (req, res) => {

    const sql = "SELECT * FROM producto"

    conexion.query(sql, (error, resultados) => {

        if (error) {
            console.error("Error al consultar productos:", error)
            return res.status(500).json({ mensaje: "Error al consultar productos" })
        }

        res.json(resultados)

    })

})

// Registrar un producto
router.post("/", (req, res) => {

    const {
        nombre,
        descripcion,
        precio_compra,
        precio_venta,
        stock,
        id_categoria,
        id_proveedor
    } = req.body

    const sql = `
        INSERT INTO producto
        (nombre, descripcion, precio_compra, precio_venta, stock, id_categoria, id_proveedor)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `

    conexion.query(
        sql,
        [
            nombre,
            descripcion,
            precio_compra,
            precio_venta,
            stock,
            id_categoria,
            id_proveedor
        ],
        (error, resultado) => {

            if (error) {
                console.error(error)
                return res.status(500).json({
                    mensaje: "Error al guardar producto"
                })
            }

            res.json({
                mensaje: "Producto guardado correctamente"
            })

        }
    )

})
// Actualizar un producto
router.put("/:id", (req, res) => {
  const { id } = req.params

  const {
    nombre,
    descripcion,
    precio_compra,
    precio_venta,
    stock,
    id_categoria,
    id_proveedor
  } = req.body

  const sql = `
    UPDATE producto
    SET nombre = ?, descripcion = ?, precio_compra = ?, precio_venta = ?,
        stock = ?, id_categoria = ?, id_proveedor = ?
    WHERE id_producto = ?
  `

  conexion.query(
    sql,
    [
      nombre,
      descripcion,
      precio_compra,
      precio_venta,
      stock,
      id_categoria,
      id_proveedor,
      id
    ],
    (error, resultado) => {
      if (error) {
        console.error(error)
        return res.status(500).json({ mensaje: "Error al actualizar producto" })
      }

      res.json({ mensaje: "Producto actualizado correctamente" })
    }
  )
})
// Eliminar un producto
router.delete("/:id", (req, res) => {
    const { id } = req.params

    const sql = "DELETE FROM producto WHERE id_producto = ?"

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error(error)
            return res.status(500).json({
                mensaje: "Error al eliminar producto"
            })
        }

        res.json({
            mensaje: "Producto eliminado correctamente"
        })
    })
})
module.exports = router