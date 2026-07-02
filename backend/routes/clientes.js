const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

router.get("/", (req, res) => {
  conexion.query("SELECT * FROM cliente", (error, resultados) => {
    if (error) return res.status(500).json({ mensaje: "Error al consultar clientes" })
    res.json(resultados)
  })
})

router.post("/", (req, res) => {
  const { cedula, nombre, apellido, telefono, direccion, correo } = req.body

  const sql = `
    INSERT INTO cliente
    (cedula, nombre, apellido, telefono, direccion, correo)
    VALUES (?, ?, ?, ?, ?, ?)
  `

  conexion.query(sql, [cedula, nombre, apellido, telefono, direccion, correo], (error, resultado) => {
    if (error) {
  console.log("ERROR MYSQL:", error)

  return res.status(500).json({
    mensaje: error.sqlMessage,
    codigo: error.code,
    errno: error.errno
  })
}
    res.json({ mensaje: "Cliente guardado correctamente", id: resultado.insertId })
  })
})

router.put("/:id", (req, res) => {
  const { id } = req.params
  const { cedula, nombre, apellido, telefono, direccion, correo } = req.body

  const sql = `
    UPDATE cliente
    SET cedula=?, nombre=?, apellido=?, telefono=?, direccion=?, correo=?
    WHERE id_cliente=?
  `

  conexion.query(sql, [cedula, nombre, apellido, telefono, direccion, correo, id], (error) => {
    if (error) return res.status(500).json({ mensaje: "Error al actualizar cliente" })
    res.json({ mensaje: "Cliente actualizado correctamente" })
  })
})

router.delete("/:id", (req, res) => {
  const { id } = req.params

  conexion.query("DELETE FROM cliente WHERE id_cliente=?", [id], (error) => {
    if (error) return res.status(500).json({ mensaje: "Error al eliminar cliente" })
    res.json({ mensaje: "Cliente eliminado correctamente" })
  })
})

module.exports = router