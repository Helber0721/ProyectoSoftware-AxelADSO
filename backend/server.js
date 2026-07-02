const express = require("express")
const cors = require("cors")

const productosRoutes = require("./routes/productos")
const clientesRoutes = require("./routes/clientes")
const usuariosRoutes = require("./routes/usuarios")
const proveedoresRoutes = require("./routes/proveedores")
const app = express()

app.use(cors())
app.use(express.json())

app.use("/productos", productosRoutes)
app.use("/clientes", clientesRoutes)
app.use("/proveedores", proveedoresRoutes)
app.use("/usuarios", usuariosRoutes)

app.get("/", (req, res) => {
  res.send("Servidor de SoftwareAxel funcionando correctamente 🚀")
})

app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000")
})