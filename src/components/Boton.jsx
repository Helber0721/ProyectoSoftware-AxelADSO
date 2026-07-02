function Boton({ texto, tipo = "primario", onClick, type = "button" }) {
  return (
    <button
      type={type}
      className={`btn ${tipo}`}
      onClick={onClick}
    >
      {texto}
    </button>
  )
}

export default Boton