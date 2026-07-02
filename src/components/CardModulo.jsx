import { Link } from "react-router-dom"

function CardModulo({ icono, titulo, descripcion, ruta }) {
  return (
    <Link to={ruta} className="card-link">
      <div className="card">
        <h3>{icono} {titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </Link>
  )
}

export default CardModulo