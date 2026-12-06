import { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import PaginaInicio from "./pages/PaginaInicio.jsx";
import PaginaCatalogo from "./pages/PaginaCatalogo.jsx";
import PaginaTaller from "./pages/PaginaTaller.jsx";
import PaginaNoEncontrada from "./pages/PaginaNoEncontrada.jsx";
import PaginaHangar from "./pages/PaginaHangar.jsx";
import PaginaReparaciones from "./pages/PaginaReparaciones.jsx";
import PaginaHangarNoEncontrada from "./pages/PaginaHangarNoEncontrada.jsx";
import PaginaProducto from "./pages/PaginaProducto.jsx";
import LayoutTienda from "./components/LayoutTienda.jsx";
import LayoutHangar from "./components/LayoutHangar.jsx";
import PanelCarrito from "./components/PanelCarrito.jsx";
import Aviso from "./components/Aviso.jsx";

// El catálogo lo publica el servidor de la estación en esta URL.
// Para probar error y vacío, cámbiala por "/api/productos-roto.json" o "/api/productos-vacio.json".
const URL_CATALOGO = "/api/productos.json";

function App() {
    // Estado de la tienda. Todo el estado sigue en App: las páginas lo reciben por props.
    const [carrito, setCarrito] = useState([]);
    const [aviso, setAviso] = useState("");
    const [carritoAbierto, setCarritoAbierto] = useState(false);

    // ===== INICIO · L2, Ticket 1 =====
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // ===== FIN · L2, Ticket 1 =====

    // ===== INICIO · L2, Extra =====
    const [url, setUrl] = useState(URL_CATALOGO);
    // ===== FIN · L2, Extra =====

    // ===== INICIO · L2, Ticket 1 =====
    // Pide el catálogo al servidor de la estación (con cargando, error y response.ok de los Tickets 2 y 3)
    async function cargarCatalogo() {
        setCargando(true);
        setError("");

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setProductos(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }

    // El pedido sale cada vez que cambia la url (Extra)
    useEffect(() => {
        cargarCatalogo();
    }, [url]);
    // ===== FIN · L2, Ticket 1 =====

    // Valores calculados a partir del carrito
    const totalUnidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    const totalPrecio = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

    // Si el producto ya está en el carrito, le sube la cantidad; si no, lo agrega con cantidad 1
    function agregarAlCarrito(producto) {
        const yaEsta = carrito.some((item) => item.id === producto.id);

        if (yaEsta) {
            setCarrito(carrito.map((item) =>
                item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
            ));
        } else {
            setCarrito([...carrito, { ...producto, cantidad: 1 }]);
        }

        setAviso(`Agregaste ${producto.nombre} al carrito`);
    }

    function quitarDelCarrito(id) {
        setCarrito(carrito.filter((item) => item.id !== id));
    }

    // ===== INICIO · L1, Ticket 1 =====
    // La pestaña muestra cuántas unidades hay en el carrito
    useEffect(() => {
        document.title = `(${totalUnidades}) Mercado Orbital`;
    }, [totalUnidades]);
    // ===== FIN · L1, Ticket 1 =====

    // ===== INICIO · L1, Ticket 2 =====
    // El aviso se borra solo a los 2,5 segundos
    useEffect(() => {
        if (aviso === "") return;

        const id = setTimeout(() => {
            setAviso("");
        }, 2500);

        return () => clearTimeout(id);
    }, [aviso]);
    // ===== FIN · L1, Ticket 2 =====

    // ===== INICIO · L1, Ticket 3 =====
    // La tecla Escape cierra el panel del carrito
    useEffect(() => {
        function manejarTecla(e) {
            if (e.key === "Escape") {
                setCarritoAbierto(false);
            }
        }

        window.addEventListener("keydown", manejarTecla);

        return () => window.removeEventListener("keydown", manejarTecla);
    }, []);
    // ===== FIN · L1, Ticket 3 =====

    // ===== INICIO · L1, Extra =====
    // La tecla C abre y cierra el carrito. Lee carritoAbierto, así que va en el arreglo
    useEffect(() => {
        function alternarConC(e) {
            if (e.key === "c" || e.key === "C") {
                setCarritoAbierto(!carritoAbierto);
            }
        }

        window.addEventListener("keydown", alternarConC);

        return () => window.removeEventListener("keydown", alternarConC);
    }, [carritoAbierto]);
    // ===== FIN · L1, Extra =====

    return (
        <>
            <Routes>
                <Route
                    element={
                        <LayoutTienda
                            totalUnidades={totalUnidades}
                            onAbrirCarrito={() => setCarritoAbierto(true)}
                        />
                    }
                >
                    <Route
                        index
                        element={
                            <PaginaInicio
                                productos={productos}
                                cargando={cargando}
                                error={error}
                                onReintentar={cargarCatalogo}
                                onAgregar={agregarAlCarrito}
                            />
                        }
                    />
                    <Route
                        path="catalogo"
                        element={
                            <PaginaCatalogo
                                productos={productos}
                                cargando={cargando}
                                error={error}
                                onReintentar={cargarCatalogo}
                                onAgregar={agregarAlCarrito}
                                url={url}
                                onCambiarUrl={setUrl}
                            />
                        }
                    />
                    <Route path="taller" element={<PaginaTaller />} />
                    <Route
                        path="producto/:id"
                        element={<PaginaProducto productos={productos} onAgregar={agregarAlCarrito} />}
                    />
                    <Route path="*" element={<PaginaNoEncontrada />} />
                </Route>
                <Route path="hangar" element={<LayoutHangar />}>
                    <Route index element={<PaginaHangar />} />
                    <Route path="reparaciones" element={<PaginaReparaciones />} />
                    <Route path="*" element={<PaginaHangarNoEncontrada />} />
                </Route>
            </Routes>

            <Aviso mensaje={aviso} />

            {carritoAbierto && (
                <PanelCarrito
                    items={carrito}
                    total={totalPrecio}
                    onCerrar={() => setCarritoAbierto(false)}
                    onQuitar={quitarDelCarrito}
                />
            )}

        </>
    );
}

export default App;
