function Boton({ texto, tipo, type = "button", onClick }) {
  return (
    <button
      type={type}
      className={`boton ${tipo}`}
      onClick={onClick}
    >
      {texto}
    </button>
  )
}

export default Boton