const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

// Obtener todas las categorías
router.get("/", (req, res) => {
  const sql = "SELECT * FROM categoria"

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar categorías:", error)
      return res.status(500).json({
        mensaje: "Error al consultar categorías"
      })
    }

    res.json(resultados)
  })
})

// Registrar una categoría
router.post("/", (req, res) => {
  const { nombre, descripcion } = req.body

  if (!nombre) {
    return res.status(400).json({
      mensaje: "El nombre de la categoría es obligatorio"
    })
  }

  const sql = `
    INSERT INTO categoria (nombre, descripcion)
    VALUES (?, ?)
  `

  conexion.query(sql, [nombre, descripcion], (error, resultado) => {
    if (error) {
      console.error("Error al guardar categoría:", error)
      return res.status(500).json({
        mensaje: "Error al guardar categoría"
      })
    }

    res.status(201).json({
      mensaje: "Categoría guardada correctamente",
      id: resultado.insertId
    })
  })
})

// Actualizar una categoría
router.put("/:id", (req, res) => {
  const { id } = req.params
  const { nombre, descripcion } = req.body

  const sql = `
    UPDATE categoria
    SET nombre = ?, descripcion = ?
    WHERE id_categoria = ?
  `

  conexion.query(sql, [nombre, descripcion, id], (error, resultado) => {
    if (error) {
      console.error("Error al actualizar categoría:", error)
      return res.status(500).json({
        mensaje: "Error al actualizar categoría"
      })
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Categoría no encontrada"
      })
    }

    res.json({
      mensaje: "Categoría actualizada correctamente"
    })
  })
})

// Eliminar una categoría
router.delete("/:id", (req, res) => {
  const { id } = req.params

  const sql = "DELETE FROM categoria WHERE id_categoria = ?"

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar categoría:", error)
      return res.status(500).json({
        mensaje: "Error al eliminar categoría"
      })
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Categoría no encontrada"
      })
    }

    res.json({
      mensaje: "Categoría eliminada correctamente"
    })
  })
})

module.exports = router