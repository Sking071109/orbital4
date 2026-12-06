import "./PaginaProducto.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

// Página de la dirección "/producto/:id". Una sola página sirve para todas las piezas:
// lo que cambia es el número que viene en la URL.
// Recibe la lista del catálogo (para el precio y la imagen) y la función del carrito.
function PaginaProducto({ productos, onAgregar }) {
    const { id } = useParams();
    const [ficha, setFicha] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    async function cargarFicha() {
        setCargando(true);
        setError("");
        setFicha(null);

        try {
            const response = await fetch(`/api/fichas/${id}.json`);
            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setFicha(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarFicha();
    }, [id]);

    const producto = productos.find((p) => p.id === Number(id));
    const navigate = useNavigate();

    function agregarYSeguir() {
        onAgregar(producto);
        navigate("/catalogo");
    }

    if (cargando) return <p className="pagina-estado">Cargando ficha...</p>;

    if (error !== "") {
        return (
            <div className="pagina-estado">
                <p>Esa pieza no está en el almacén ({error}).</p>
                <Link to="/catalogo" className="enlace-volver">Volver al catálogo</Link>
            </div>
        );
    }

    return (
        <article className="pagina-producto">
            {producto && <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />}

            <div className="producto-datos">
                <h2>{ficha.nombre}</h2>
                {producto && (
                    <Link
                        to={`/catalogo?categoria=${encodeURIComponent(producto.categoria)}`}
                        className="etiqueta"
                    >
                        {producto.categoria}
                    </Link>
                )}
                <p className="producto-fabricante">Fabricante: {ficha.fabricante}</p>
                <p>{ficha.descripcion}</p>

                <h3>Compatibilidad</h3>
                <ul>
                    {ficha.compatibilidad.map((nave) => (
                        <li key={nave}>{nave}</li>
                    ))}
                </ul>

                <p>Stock: {ficha.stock} unidades</p>
                {ficha.stock === 0 && <span className="agotado">Agotado</span>}
                {producto && <p className="precio">{producto.precio} cr</p>}

                <button
                    className="boton-agregar"
                    disabled={ficha.stock === 0 || !producto}
                    onClick={agregarYSeguir}
                >
                    Agregar y seguir comprando
                </button>

                <div className="navegacion-pieza">
                    {Number(id) > 1 && <Link to={`/producto/${Number(id) - 1}`}>Pieza anterior</Link>}
                    {Number(id) < productos.length && <Link to={`/producto/${Number(id) + 1}`}>Pieza siguiente</Link>}
                </div>
            </div>
        </article>
    );
}

export default PaginaProducto;
