import { Outlet } from "react-router";
import Encabezado from "./Encabezado.jsx";

// Lo que se repite en todas las páginas de la tienda: el encabezado.
// La página de cada ruta se pinta en el hueco de <Outlet />.
function LayoutTienda({ totalUnidades, onAbrirCarrito }) {
    return (
        <div className="app">
            <Encabezado totalUnidades={totalUnidades} onAbrirCarrito={onAbrirCarrito} />
            <Outlet />
        </div>
    );
}

export default LayoutTienda;
