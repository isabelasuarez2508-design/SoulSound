import { useState, useEffect } from 'react';
import './EditarProducto.css';

function EditarProducto() {

    const [productos, setProductos] = useState([]);
    const [productoEditando, setProductoEditando] = useState(null);

    useEffect(() => {

        function cargarProductos() {
            const datosGuardados = JSON.parse(
                localStorage.getItem('soulsound_products') || '[]'
            );

            setProductos(datosGuardados);
        }

        cargarProductos();

        window.addEventListener(
            'productosActualizados',
            cargarProductos
        );

        return () => {
            window.removeEventListener(
                'productosActualizados',
                cargarProductos
            );
        };

    }, []);

    function seleccionarProducto(producto) {
        setProductoEditando({ ...producto });
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setProductoEditando((datosAnteriores) => ({
            ...datosAnteriores,
            [name]: value
        }));
    }

    function guardarCambios(event) {
        event.preventDefault();

        // Validar los precios
        if (Number(productoEditando.precioVenta) < Number(productoEditando.precioCompra)) {
            alert('El precio de venta no puede ser inferior al precio de compra.');
            return;
        }

        // Actualizar el producto seleccionado
        const productosActualizados = productos.map((producto) =>
            producto.id === productoEditando.id
                ? {
                    ...productoEditando,
                    nombre: productoEditando.nombre.trim(),
                    categoria: productoEditando.categoria.trim(),
                    precioCompra: Number(productoEditando.precioCompra),
                    precioVenta: Number(productoEditando.precioVenta),
                    cantidad: Number(productoEditando.cantidad)
                }
                : producto
        );

        // Guardar los cambios en localStorage
        localStorage.setItem(
            'soulsound_products',
            JSON.stringify(productosActualizados)
        );

        // Actualizar el estado de React
        setProductos(productosActualizados);

        // Notificar a los demás componentes
        window.dispatchEvent(
            new Event('productosActualizados')
        );

        // Limpiar el producto seleccionado
        setProductoEditando(null);

        alert('¡Producto actualizado correctamente!');
    }

    return (
        <section className="edit-page">

            <div className="edit-header">
                <h2>Editar productos</h2>
                <p>Selecciona un producto para modificar su información.</p>
            </div>

            <div className="edit-products-list">

                {productos.map((producto) => (
                    <div className="edit-product-item" key={producto.id}>

                        <div>
                            <h3>{producto.nombre}</h3>
                            <p>{producto.categoria}</p>
                        </div>

                        <button
                            onClick={() => seleccionarProducto(producto)}
                        >
                            Editar
                        </button>

                    </div>
                ))}

                {productos.length === 0 && (
                    <p>No hay productos registrados.</p>
                )}

            </div>

                {productoEditando && (
                    <form className="edit-form" onSubmit={guardarCambios}>

                        <h3>Modificar información</h3>

                        <label>Nombre del producto</label>
                        <input
                            type="text"
                            name="nombre"
                            value={productoEditando.nombre}
                            onChange={handleChange}
                        />

                        <label>Categoría</label>
                        <input
                            type="text"
                            name="categoria"
                            value={productoEditando.categoria}
                            onChange={handleChange}
                        />

                        <label>Precio de compra</label>
                        <input
                            type="number"
                            name="precioCompra"
                            value={productoEditando.precioCompra}
                            onChange={handleChange}
                        />

                        <label>Precio de venta</label>
                        <input
                            type="number"
                            name="precioVenta"
                            value={productoEditando.precioVenta}
                            onChange={handleChange}
                        />

                        <label>Cantidad</label>
                        <input
                            type="number"
                            name="cantidad"
                            value={productoEditando.cantidad}
                            onChange={handleChange}
                        />

                        <button type="submit">
                            Guardar cambios
                        </button>

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => setProductoEditando(null)}>
                            Cancelar
                        </button>

                    </form>
                )}

        </section>
    );
}

export default EditarProducto;