import { useSearchParams } from "react-router";
import Catalogo from "../components/Catalogo.jsx";
import PanelPruebas from "../components/PanelPruebas.jsx";

const CATEGORIAS = ["Propulsión", "Defensa", "Energía", "Equipo", "Navegación", "Armamento"];

// Ya viene lista. Recibe del padre lo mismo que recibía Catalogo y se lo pasa.
// url y onCambiarUrl son opcionales: solo se usan si hiciste el Extra de la semana pasada (PanelPruebas).
function PaginaCatalogo({ productos, cargando, error, onReintentar, onAgregar, url, onCambiarUrl }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoria = searchParams.get("categoria");
    const lista = categoria ? productos.filter((p) => p.categoria === categoria) : productos;

    return (
        <section>
            <h2 className="titulo-pagina">Catálogo de repuestos</h2>

            {onCambiarUrl !== undefined && <PanelPruebas url={url} onCambiarUrl={onCambiarUrl} />}

            <div className="filtros">
                <button
                    className={categoria === null ? "activo" : ""}
                    onClick={() => setSearchParams({})}
                >
                    Todas
                </button>
                {CATEGORIAS.map((nombre) => (
                    <button
                        key={nombre}
                        className={categoria === nombre ? "activo" : ""}
                        onClick={() => setSearchParams({ categoria: nombre })}
                    >
                        {nombre}
                    </button>
                ))}
            </div>

            <Catalogo
                productos={lista}
                cargando={cargando}
                error={error}
                onReintentar={onReintentar}
                onAgregar={onAgregar}
            />
        </section>
    );
}

export default PaginaCatalogo;
