
import { useState } from 'react';
import './AgregarProducto.css';

function AgregarProducto() {

    const [producto, setProducto] = useState({
        nombre: '',
        categoria: '',
        precioCompra: '',
        precioVenta: '',
        cantidad: ''
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setProducto((datosAnteriores) => ({
            ...datosAnteriores,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        const nuevoProducto = {
            id: Date.now(),
            nombre: producto.nombre.trim(),
            categoria: producto.categoria.trim(),
            precioCompra: Number(producto.precioCompra),
            precioVenta: Number(producto.precioVenta),
            cantidad: Number(producto.cantidad),
        };

        const productosGuardados = JSON.parse(
            localStorage.getItem('soulsound_products') || '[]'
        );

        const productosActualizados = [
            ...productosGuardados,
            nuevoProducto
        ];

        localStorage.setItem(
            'soulsound_products',
            JSON.stringify(productosActualizados)
        );

        alert('¡Producto registrado correctamente!');

        window.dispatchEvent(
            new Event('productosActualizados')
        );

        setProducto({
            nombre: '',
            categoria: '',
            precioCompra: '',
            precioVenta: '',
            cantidad: ''
        });
    }

    return (
        <section className="form-page">

            <h2>Agregar producto</h2>
            <p>Registra un nuevo producto en tu inventario.</p>

            <form onSubmit={handleSubmit}>

                <label>Nombre del producto</label>
                <input
                    type="text"
                    name="nombre"
                    value={producto.nombre}
                    onChange={handleChange}
                    placeholder="Ej. Base líquida"
                    required
                />

                <label>Categoría</label>
                <input
                    type="text"
                    name="categoria"
                    value={producto.categoria}
                    onChange={handleChange}
                    placeholder="Ej. Maquillaje"
                    required
                />

                <label>Precio de compra</label>
                <input
                    type="number"
                    name="precioCompra"
                    value={producto.precioCompra}
                    onChange={handleChange}
                    min="1"
                    placeholder="Ej. 25000"
                    required
                />

                <label>Precio de venta</label>
                <input
                    type="number"
                    name="precioVenta"
                    value={producto.precioVenta}
                    onChange={handleChange}
                    min="1"
                    placeholder="Ej. 35000"
                    required
                />

                <label>Cantidad</label>
                <input
                    type="number"
                    name="cantidad"
                    value={producto.cantidad}
                    onChange={handleChange}
                    min="0"
                    placeholder="Ej. 10"
                    required
                />

                <button type="submit">
                    Guardar producto
                </button>

            </form>

        </section>
    );
}

export default AgregarProducto;