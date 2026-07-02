import { useState, useEffect } from "react"
import axios from "axios"
import Boton from "../components/Boton"

function Proveedores() {
  const [proveedores, setProveedores] = useState([])
  const [editandoId, setEditandoId] = useState(null)

  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    direccion: "",
    email: ""
  })

  useEffect(() => {
    cargarProveedores()
  }, [])

  function cargarProveedores() {
    axios.get("http://localhost:3000/proveedores")
      .then(res => setProveedores(res.data))
      .catch(err => console.log(err))
  }

  function manejarCambio(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function limpiarFormulario() {
    setForm({
      nombre: "",
      telefono: "",
      direccion: "",
      email: ""
    })
    setEditandoId(null)
  }

  function guardarProveedor(e) {
    e.preventDefault()

    if (editandoId === null) {
      axios.post("http://localhost:3000/proveedores", form)
        .then(() => {
          cargarProveedores()
          limpiarFormulario()
        })
        .catch(err => {
          console.log(err)
          alert("Error al guardar proveedor")
        })
    } else {
      axios.put(`http://localhost:3000/proveedores/${editandoId}`, form)
        .then(() => {
          cargarProveedores()
          limpiarFormulario()
        })
        .catch(err => {
          console.log(err)
          alert("Error al actualizar proveedor")
        })
    }
  }

  function editarProveedor(proveedor) {
    setEditandoId(proveedor.id_proveedor)

    setForm({
      nombre: proveedor.nombre || "",
      telefono: proveedor.telefono || "",
      direccion: proveedor.direccion || "",
      email: proveedor.email || ""
    })
  }

  function eliminarProveedor(id) {
    if (!confirm("¿Desea eliminar este proveedor?")) return

    axios.delete(`http://localhost:3000/proveedores/${id}`)
      .then(() => cargarProveedores())
      .catch(err => console.log(err))
  }

  return (
    <div className="pagina">
      <h1>🚚 Gestión de Proveedores</h1>

      <form className="formulario-clientes" onSubmit={guardarProveedor}>
        <input
          name="nombre"
          type="text"
          placeholder="Nombre del proveedor"
          value={form.nombre}
          onChange={manejarCambio}
          required
        />

        <input
          name="telefono"
          type="text"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={manejarCambio}
          required
        />

        <input
          name="direccion"
          type="text"
          placeholder="Dirección"
          value={form.direccion}
          onChange={manejarCambio}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={manejarCambio}
          required
        />

        <Boton
          texto={editandoId === null ? "Guardar Proveedor" : "Actualizar Proveedor"}
          tipo="primario"
          type="submit"
        />
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Proveedor</th>
            <th>Teléfono</th>
            <th>Dirección</th>
            <th>Correo</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {proveedores.map((proveedor) => (
            <tr key={proveedor.id_proveedor}>
              <td>{proveedor.id_proveedor}</td>
              <td>{proveedor.nombre}</td>
              <td>{proveedor.telefono}</td>
              <td>{proveedor.direccion}</td>
              <td>{proveedor.email}</td>
              <td>
                <Boton
                  texto="Editar"
                  tipo="editar"
                  onClick={() => editarProveedor(proveedor)}
                />

                <Boton
                  texto="Eliminar"
                  tipo="eliminar"
                  onClick={() => eliminarProveedor(proveedor.id_proveedor)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Proveedores