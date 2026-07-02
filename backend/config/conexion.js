const mysql = require("mysql2")

const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Axelfelipe0721",
  database: "sistema_ventas" ,
})

conexion.connect((error) => {
  if (error) {
    console.error("Error al conectar con MySQL:", error)
    return
  }

  console.log("Conexión exitosa a MySQL")
})

module.exports = conexion