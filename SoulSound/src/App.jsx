import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Contador from './components/Contador';
import AgregarProducto from './pages/AgregarProducto';
import Inventario from './pages/Inventario';
import EditarProducto from './pages/EditarProducto';

function App() {
    return (
        <div>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">
                    <Dashboard />
                    <Contador />
                    <hr />
                    <AgregarProducto />
                    <hr />
                    <Inventario />
                    <hr />
                    <EditarProducto />
                </main>

            </div>
        </div>
    );
}

export default App;