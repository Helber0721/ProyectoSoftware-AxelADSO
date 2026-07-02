import { useState, useEffect } from "react"
import axios from "axios"

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [editandoId, setEditandoId] = useState(null)

  const [form, setForm] = useState({
    cedula: "",
    nombre: "",
    apellido: "",
    telefono: "",
    direccion: "",
    correo: ""
  })

  useEffect(() => {
    cargarClientes()
  }, [])

  function cargarClientes() {
    axios.get("http://localhost:3000/clientes")
      .then(res => setClientes(res.data))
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
      cedula: "",
      nombre: "",
      apellido: "",
      telefono: "",
      direccion: "",
      correo: ""
    })
    setEditandoId(null)
  }

  function guardarCliente(e) {
    e.preventDefault()

    if (editandoId === null) {
      axios.post("http://localhost:3000/clientes/", form)
        .then(() => {
          cargarClientes()
          limpiarFormulario()
        })
        .catch(err => {
          console.log(err)
          alert("Error al guardar cliente")
        })
    } else {
      axios.put(`http://localhost:3000/clientes/${editandoId}`, form)
        .then(() => {
          cargarClientes()
          limpiarFormulario()
        })
        .catch(err => {
          console.log(err)
          alert("Error al actualizar cliente")
        })
    }
  }

  function editarCliente(cliente) {
    setEditandoId(cliente.id_cliente)

    setForm({
      cedula: cliente.cedula || "",
      nombre: cliente.nombre || "",
      apellido: cliente.apellido || "",
      telefono: cliente.telefono || "",
      direccion: cliente.direccion || "",
      correo: cliente.correo || ""
    })
  }

  function eliminarCliente(id) {
    if (!confirm("¿Desea eliminar este cliente?")) return

    axios.delete(`http://localhost:3000/clientes/${id}`)
      .then(() => cargarClientes())
      .catch(err => console.log(err))
  }

  return (
    <div className="pagina">
      <h1>👥 Gestión de Clientes</h1>

      <form className="formulario-clientes" onSubmit={guardarCliente}>
        <input name="cedula" placeholder="Cédula" value={form.cedula} onChange={manejarCambio} required />
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={manejarCambio} required />
        <input name="apellido" placeholder="Apellido" value={form.apellido} onChange={manejarCambio} required />
        <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={manejarCambio} required />
        <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={manejarCambio} required />
        <input name="correo" type="email" placeholder="Correo" value={form.correo} onChange={manejarCambio} required />

        <button className="btn-guardar-cliente" type="submit">
          {editandoId === null ? "💾 Guardar Cliente" : "✏️ Actualizar Cliente"}
        </button>
      </form>

      <div className="tabla-contenedor">
        <table className="tabla-clientes">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cédula</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map(cliente => (
              <tr key={cliente.id_cliente}>
                <td>{cliente.id_cliente}</td>
                <td>{cliente.cedula}</td>
                <td>{cliente.nombre}</td>
                <td>{cliente.apellido}</td>
                <td>{cliente.telefono}</td>
                <td>{cliente.direccion}</td>
                <td>{cliente.correo}</td>
                <td className="acciones-tabla">
                  <button className="btn-editar" type="button" onClick={() => editarCliente(cliente)}>
                    Editar
                  </button>

                  <button className="btn-eliminar" type="button" onClick={() => eliminarCliente(cliente.id_cliente)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Clientes