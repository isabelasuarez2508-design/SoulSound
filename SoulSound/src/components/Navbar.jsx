import './Navbar.css';
function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-logo">
                <h1>SoulSound</h1>
            </div>

            <nav className="navbar-menu">
                <a href="#">Inicio</a>
                <a href="#">Inventario</a>
                <a href="#">Ventas</a>
                <a href="#">Historial</a>
            </nav>

            <div className="navbar-user">
                <span>Administradora</span>
            </div>
        </header>
    );
}

export default Navbar;