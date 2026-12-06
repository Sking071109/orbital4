import { Link } from "react-router";

function PaginaHangarNoEncontrada() {
    return (
        <section>
            <h2>Esta sección del hangar no existe</h2>
            <img
                src="/img/hangar/kuma-perdido.webp"
                alt="Kuma buscando la sección solicitada"
                className="kuma-perdido"
            />
            <Link to="/hangar">Volver al estado del hangar</Link>
        </section>
    );
}

export default PaginaHangarNoEncontrada;
