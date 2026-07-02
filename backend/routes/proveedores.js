const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

router.get("/", (req, res) => {
  conexion.query("SELECT * FROM proveedor", (error, resultados) => {
    if (error) {
      return res.status(500).json({ mensaje: "Error al consultar proveedores" })
    }

    res.json(resultados)
  })
})

router.post("/", (req, res) => {
  const { nombre, telefono, direccion, email } = req.body

  const sql = `
    INSERT INTO proveedor (nombre, telefono, direccion, email)
    VALUES (?, ?, ?, ?)
  `

  conexion.query(sql, [nombre, telefono, direccion, email], (error, resultado) => {
    if (error) {
      return res.status(500).json({ mensaje: "Error al guardar proveedor" })
    }

    res.json({ mensaje: "Proveedor guardado correctamente", id: resultado.insertId })
  })
})

router.put("/:id", (req, res) => {
  const { id } = req.params
  const { nombre, telefono, direccion, email } = req.body

  const sql = `
    UPDATE proveedor
    SET nombre=?, telefono=?, direccion=?, email=?
    WHERE id_proveedor=?
  `

  conexion.query(sql, [nombre, telefono, direccion, email, id], (error) => {
    if (error) {
      return res.status(500).json({ mensaje: "Error al actualizar proveedor" })
    }

    res.json({ mensaje: "Proveedor actualizado correctamente" })
  })
})

router.delete("/:id", (req, res) => {
  const { id } = req.params

  conexion.query("DELETE FROM proveedor WHERE id_proveedor=?", [id], (error) => {
    if (error) {
      return res.status(500).json({ mensaje: "Error al eliminar proveedor" })
    }

    res.json({ mensaje: "Proveedor eliminado correctamente" })
  })
})

module.exports = router