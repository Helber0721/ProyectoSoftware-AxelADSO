/*********************************************************************
 * Proyecto: SoftwareAxel
 * Módulo: Usuarios
 * Descripción:
 * Rutas del backend para registrar usuarios e iniciar sesión.
 *********************************************************************/

const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

// Registrar usuario
router.post("/registro", (req, res) => {
  const {
    nombre_completo,
    correo,
    usuario,
    contrasena
  } = req.body

  const sql = `
    INSERT INTO usuario
    (nombre_completo, correo, usuario, contrasena)
    VALUES (?, ?, ?, ?)
  `

  conexion.query(
    sql,
    [nombre_completo, correo, usuario, contrasena],
    (error, resultado) => {
      if (error) {
        console.log(error)
        return res.status(500).json({
          mensaje: "Error al registrar usuario"
        })
      }

      res.json({
        mensaje: "Usuario registrado correctamente",
        id: resultado.insertId
      })
    }
  )
})

// Iniciar sesión
router.post("/login", (req, res) => {
  const { usuario, contrasena } = req.body

  const sql = `
    SELECT *
    FROM usuario
    WHERE usuario = ? AND contrasena = ?
  `

  conexion.query(sql, [usuario, contrasena], (error, resultados) => {
    if (error) {
      console.log(error)
      return res.status(500).json({
        mensaje: "Error al iniciar sesión"
      })
    }

    if (resultados.length === 0) {
      return res.status(401).json({
        mensaje: "Usuario o contraseña incorrectos"
      })
    }

    res.json({
      mensaje: "Inicio de sesión correcto",
      usuario: resultados[0]
    })
  })
})

module.exports = router