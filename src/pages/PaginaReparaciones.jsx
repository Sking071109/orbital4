import { reparaciones } from "../data/reparaciones.js";

function PaginaReparaciones() {
    return (
        <section>
            <h2>Reparaciones</h2>
            <ul className="lista-reparaciones">
                {reparaciones.map((reparacion) => (
                    <li className="reparacion" key={reparacion.id}>
                        <img
                            src={reparacion.imagen}
                            alt={reparacion.nave}
                            className="reparacion-nave"
                        />
                        <div>
                            <strong>{reparacion.nave}</strong>
                            <span>{reparacion.pieza}</span>
                        </div>
                        <span className="reparacion-estado">{reparacion.estado}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default PaginaReparaciones;
