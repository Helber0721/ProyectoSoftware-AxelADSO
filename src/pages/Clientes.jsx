import { useEffect, useState } from "react"
import axios from "axios"

const API_URL = "http://localhost:3000"

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [editandoId, setEditandoId] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [procesando, setProcesando] = useState(false)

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

  async function cargarClientes() {
    try {
      setCargando(true)

      const respuesta = await axios.get(
        `${API_URL}/clientes`
      )

      setClientes(respuesta.data)
    } catch (error) {
      console.error("Error al cargar clientes:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible cargar los clientes"
      )
    } finally {
      setCargando(false)
    }
  }

  function manejarCambio(e) {
    const { name, value } = e.target

    setForm((formAnterior) => ({
      ...formAnterior,
      [name]: value
    }))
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

  async function guardarCliente(e) {
    e.preventDefault()

    const cliente = {
      cedula: form.cedula.trim(),
      nombre: form.nombre.trim(),
      apellido: form.apellido.trim(),
      telefono: form.telefono.trim(),
      direccion: form.direccion.trim(),
      correo: form.correo.trim()
    }

    if (
      !cliente.cedula ||
      !cliente.nombre ||
      !cliente.apellido ||
      !cliente.telefono ||
      !cliente.direccion ||
      !cliente.correo
    ) {
      alert("Complete todos los campos")
      return
    }

    const estabaEditando = editandoId !== null

    try {
      setProcesando(true)

      if (estabaEditando) {
        await axios.put(
          `${API_URL}/clientes/${editandoId}`,
          cliente
        )
      } else {
        await axios.post(
          `${API_URL}/clientes`,
          cliente
        )
      }

      await cargarClientes()
      limpiarFormulario()

      alert(
        estabaEditando
          ? "Cliente actualizado correctamente"
          : "Cliente registrado correctamente"
      )
    } catch (error) {
      console.error("Error al guardar cliente:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible guardar el cliente"
      )
    } finally {
      setProcesando(false)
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

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  async function eliminarCliente(id) {
    const confirmar = window.confirm(
      "¿Desea eliminar este cliente?"
    )

    if (!confirmar) {
      return
    }

    try {
      await axios.delete(
        `${API_URL}/clientes/${id}`
      )

      await cargarClientes()

      if (editandoId === id) {
        limpiarFormulario()
      }

      alert("Cliente eliminado correctamente")
    } catch (error) {
      console.error("Error al eliminar cliente:", error)

      alert(
        error.response?.data?.mensaje ||
          "No fue posible eliminar el cliente"
      )
    }
  }

  if (cargando) {
    return (
      <div className="pagina">
        <h1>👥 Gestión de Clientes</h1>
        <p>Cargando clientes...</p>
      </div>
    )
  }

  return (
    <div className="pagina">
      <h1>👥 Gestión de Clientes</h1>

      <form
        className="formulario-clientes"
        onSubmit={guardarCliente}
      >
        <input
          name="cedula"
          type="text"
          placeholder="Cédula"
          value={form.cedula}
          onChange={manejarCambio}
          required
        />

        <input
          name="nombre"
          type="text"
          placeholder="Nombre"
          value={form.nombre}
          onChange={manejarCambio}
          required
        />

        <input
          name="apellido"
          type="text"
          placeholder="Apellido"
          value={form.apellido}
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
          name="correo"
          type="email"
          placeholder="Correo"
          value={form.correo}
          onChange={manejarCambio}
          required
        />

        <button
          className="btn-guardar-cliente"
          type="submit"
          disabled={procesando}
        >
          {procesando
            ? "Procesando..."
            : editandoId === null
              ? "💾 Guardar Cliente"
              : "✏️ Actualizar Cliente"}
        </button>

        {editandoId !== null && (
          <button
            type="button"
            onClick={limpiarFormulario}
          >
            Cancelar edición
          </button>
        )}
      </form>

      <div className="tabla-contenedor">
        <table className="tabla-clientes">
          <thead>
            <tr>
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
            {clientes.length === 0 ? (
              <tr>
                <td colSpan="7">
                  No hay clientes registrados
                </td>
              </tr>
            ) : (
              clientes.map((cliente) => (
                <tr key={cliente.id_cliente}>
                  <td>{cliente.cedula}</td>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.apellido}</td>
                  <td>{cliente.telefono}</td>
                  <td>{cliente.direccion}</td>
                  <td>{cliente.correo}</td>

                  <td className="acciones-tabla">
                    <button
                      className="btn-editar"
                      type="button"
                      onClick={() =>
                        editarCliente(cliente)
                      }
                    >
                      Editar
                    </button>

                    <button
                      className="btn-eliminar"
                      type="button"
                      onClick={() =>
                        eliminarCliente(
                          cliente.id_cliente
                        )
                      }
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Clientes