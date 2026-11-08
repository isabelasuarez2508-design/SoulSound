import { useState, useEffect } from 'react';
import './Inventario.css';

function Inventario() {

    function eliminarProducto(id) {

        const productosActualizados = productos.filter(
            (producto) => producto.id !== id
        );

        localStorage.setItem(
            'soulsound_products',
            JSON.stringify(productosActualizados)
        );

        setProductos(productosActualizados);

        window.dispatchEvent(
            new Event('productosActualizados')
        );

    }

    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState('');

    useEffect(() => {

        function cargarProductos() {

            const datosGuardados = JSON.parse(
                localStorage.getItem('soulsound_products') || '[]'
            );

            setProductos(datosGuardados);

        }

        // Cargar productos al entrar
        cargarProductos();

        // Escuchar cambios en los productos
        window.addEventListener(
            'productosActualizados',
            cargarProductos
        );

        // Limpiar el evento al salir
        return () => {
            window.removeEventListener(
                'productosActualizados',
                cargarProductos
            );
        };

    }, []);

    const productosFiltrados = productos.filter((producto) =>
        producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.categoria.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <section className="inventory-page">

            <div className="inventory-header">
                <h2>Inventario</h2>
                <p>Consulta los productos registrados en SoulSound.</p>
            </div>

            <input
                type="text"
                placeholder="Buscar producto..."
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                className="inventory-search"
            />

            <div className="inventory-table-container">

                <table className="inventory-table">

                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Precio compra</th>
                            <th>Precio venta</th>
                            <th>Cantidad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {productosFiltrados.map((producto) => (
                            <tr key={producto.id}>
                                <td>{producto.nombre}</td>
                                <td>{producto.categoria}</td>
                                <td>${producto.precioCompra.toLocaleString('es-CO')}</td>
                                <td>${producto.precioVenta.toLocaleString('es-CO')}</td>
                                <td>{producto.cantidad}</td>
                                <td>
                                    <button
                                        className="delete-button"
                                        onClick={() => eliminarProducto(producto.id)}>
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}

                    </tbody>

                </table>

                {productos.length === 0 && (
                    <p className="empty-message">
                        No hay productos registrados.
                    </p>
                )}

            </div>

        </section>
    );
}

export default Inventario;