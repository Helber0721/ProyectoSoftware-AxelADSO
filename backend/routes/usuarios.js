/*********************************************************************
 * Proyecto: SoftwareAxel
 * Módulo: Usuarios y autenticación
 * Descripción:
 * Rutas del backend para consultar, registrar, actualizar y eliminar
 * usuarios. El inicio de sesión se realiza con la tabla empleado,
 * porque las ventas necesitan un id_empleado válido.
 *********************************************************************/

const express = require("express")
const router = express.Router()
const conexion = require("../config/conexion")

// Obtener todos los usuarios
router.get("/", (req, res) => {
  const sql = `
    SELECT
      id_usuario,
      nombre_completo,
      correo,
      usuario
    FROM usuario
    ORDER BY id_usuario DESC
  `

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar usuarios:", error)

      return res.status(500).json({
        mensaje: "Error al consultar usuarios"
      })
    }

    res.json(resultados)
  })
})

// Registrar usuario
router.post("/registro", (req, res) => {
  const {
    nombre_completo,
    correo,
    usuario,
    contrasena
  } = req.body

  if (
    !nombre_completo?.trim() ||
    !correo?.trim() ||
    !usuario?.trim() ||
    !contrasena?.trim()
  ) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    })
  }

  const sqlValidar = `
    SELECT id_usuario
    FROM usuario
    WHERE correo = ? OR usuario = ?
    LIMIT 1
  `

  conexion.query(
    sqlValidar,
    [correo.trim(), usuario.trim()],
    (errorValidar, resultados) => {
      if (errorValidar) {
        console.error(
          "Error al validar usuario:",
          errorValidar
        )

        return res.status(500).json({
          mensaje: "Error al validar el usuario"
        })
      }

      if (resultados.length > 0) {
        return res.status(409).json({
          mensaje:
            "El correo o el nombre de usuario ya están registrados"
        })
      }

      const sqlInsertar = `
        INSERT INTO usuario
        (
          nombre_completo,
          correo,
          usuario,
          contrasena
        )
        VALUES (?, ?, ?, ?)
      `

      conexion.query(
        sqlInsertar,
        [
          nombre_completo.trim(),
          correo.trim(),
          usuario.trim(),
          contrasena.trim()
        ],
        (errorInsertar, resultado) => {
          if (errorInsertar) {
            console.error(
              "Error al registrar usuario:",
              errorInsertar
            )

            return res.status(500).json({
              mensaje:
                errorInsertar.sqlMessage ||
                "Error al registrar usuario"
            })
          }

          res.status(201).json({
            mensaje: "Usuario registrado correctamente",
            id_usuario: resultado.insertId
          })
        }
      )
    }
  )
})

// Iniciar sesión
router.post("/login", (req, res) => {
  const { usuario, contrasena } = req.body

  if (!usuario?.trim() || !contrasena?.trim()) {
    return res.status(400).json({
      mensaje: "Usuario y contraseña son obligatorios"
    })
  }

  const sql = `
    SELECT
      u.id_usuario,
      u.nombre_completo,
      u.correo,
      u.usuario,
      e.id_empleado,
      e.nombre,
      e.apellido,
      e.cargo
    FROM usuario u
    INNER JOIN empleado e
      ON u.id_empleado = e.id_empleado
    WHERE u.usuario = ?
      AND u.contrasena = ?
    LIMIT 1
  `

  conexion.query(
    sql,
    [usuario.trim(), contrasena.trim()],
    (error, resultados) => {
      if (error) {
        console.error("Error al iniciar sesión:", error)

        return res.status(500).json({
          mensaje: "Error al iniciar sesión"
        })
      }

      if (resultados.length === 0) {
        return res.status(401).json({
          mensaje:
            "Usuario o contraseña incorrectos, o la cuenta no está vinculada a un empleado"
        })
      }

      const datos = resultados[0]

      const empleado = {
        id_empleado: datos.id_empleado,
        id_usuario: datos.id_usuario,
        nombre_completo: datos.nombre_completo,
        correo: datos.correo,
        nombre: datos.nombre,
        apellido: datos.apellido,
        usuario: datos.usuario,
        cargo: datos.cargo
      }

      res.json({
        mensaje: "Inicio de sesión correcto",
        empleado
      })
    }
  )
})

// Actualizar usuario
router.put("/:id", (req, res) => {
  const { id } = req.params

  const {
    nombre_completo,
    correo,
    usuario,
    contrasena
  } = req.body

  if (
    !nombre_completo?.trim() ||
    !correo?.trim() ||
    !usuario?.trim() ||
    !contrasena?.trim()
  ) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    })
  }

  const sql = `
    UPDATE usuario
    SET
      nombre_completo = ?,
      correo = ?,
      usuario = ?,
      contrasena = ?
    WHERE id_usuario = ?
  `

  conexion.query(
    sql,
    [
      nombre_completo.trim(),
      correo.trim(),
      usuario.trim(),
      contrasena.trim(),
      id
    ],
    (error, resultado) => {
      if (error) {
        console.error(
          "Error al actualizar usuario:",
          error
        )

        return res.status(500).json({
          mensaje:
            error.sqlMessage ||
            "Error al actualizar usuario"
        })
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "Usuario no encontrado"
        })
      }

      res.json({
        mensaje: "Usuario actualizado correctamente"
      })
    }
  )
})

// Eliminar usuario
router.delete("/:id", (req, res) => {
  const { id } = req.params

  const sql = `
    DELETE FROM usuario
    WHERE id_usuario = ?
  `

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar usuario:", error)

      return res.status(500).json({
        mensaje:
          error.sqlMessage ||
          "Error al eliminar usuario"
      })
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado"
      })
    }

    res.json({
      mensaje: "Usuario eliminado correctamente"
    })
  })
})

module.exports = router