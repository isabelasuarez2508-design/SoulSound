import './Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-title">
                <h2>Menú principal</h2>
            </div>

            <nav className="sidebar-menu">
                <a href="#">Dashboard</a>
                <a href="#">Inventario</a>
                <a href="#">Agregar producto</a>
                <a href="#">Surtido</a>
                <a href="#">Ventas</a>
                <a href="#">Historial</a>
            </nav>

        </aside>
    );
}

export default Sidebar;