const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

// Consultar todos los proveedores
router.get("/", (req, res) => {
  const sql = `
    SELECT *
    FROM proveedor
    ORDER BY id_proveedor DESC
  `

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar proveedores:", error)

      return res.status(500).json({
        mensaje: "Error al consultar proveedores"
      })
    }

    res.json(resultados)
  })
})

// Registrar proveedor
router.post("/", (req, res) => {
  const { nombre, telefono, direccion, email } = req.body

  if (
    !nombre?.trim() ||
    !telefono?.trim() ||
    !direccion?.trim() ||
    !email?.trim()
  ) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    })
  }

  const sql = `
    INSERT INTO proveedor
    (nombre, telefono, direccion, email)
    VALUES (?, ?, ?, ?)
  `

  conexion.query(
    sql,
    [
      nombre.trim(),
      telefono.trim(),
      direccion.trim(),
      email.trim()
    ],
    (error, resultado) => {
      if (error) {
        console.error("Error al guardar proveedor:", error)

        return res.status(500).json({
          mensaje:
            error.sqlMessage ||
            "Error al guardar proveedor"
        })
      }

      res.status(201).json({
        mensaje: "Proveedor guardado correctamente",
        id_proveedor: resultado.insertId
      })
    }
  )
})

// Actualizar proveedor
router.put("/:id", (req, res) => {
  const { id } = req.params
  const { nombre, telefono, direccion, email } = req.body

  if (
    !nombre?.trim() ||
    !telefono?.trim() ||
    !direccion?.trim() ||
    !email?.trim()
  ) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    })
  }

  const sql = `
    UPDATE proveedor
    SET
      nombre = ?,
      telefono = ?,
      direccion = ?,
      email = ?
    WHERE id_proveedor = ?
  `

  conexion.query(
    sql,
    [
      nombre.trim(),
      telefono.trim(),
      direccion.trim(),
      email.trim(),
      id
    ],
    (error, resultado) => {
      if (error) {
        console.error("Error al actualizar proveedor:", error)

        return res.status(500).json({
          mensaje:
            error.sqlMessage ||
            "Error al actualizar proveedor"
        })
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "Proveedor no encontrado"
        })
      }

      res.json({
        mensaje: "Proveedor actualizado correctamente"
      })
    }
  )
})

// Eliminar proveedor
router.delete("/:id", (req, res) => {
  const { id } = req.params

  const sql = `
    DELETE FROM proveedor
    WHERE id_proveedor = ?
  `

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar proveedor:", error)

      if (error.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
          mensaje:
            "No se puede eliminar el proveedor porque tiene productos relacionados"
        })
      }

      return res.status(500).json({
        mensaje:
          error.sqlMessage ||
          "Error al eliminar proveedor"
      })
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Proveedor no encontrado"
      })
    }

    res.json({
      mensaje: "Proveedor eliminado correctamente"
    })
  })
})

module.exports = router