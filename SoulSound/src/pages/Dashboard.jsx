import { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import './Dashboard.css';

function Dashboard() {

    // 1. Recuperar los datos guardados
    const [statistics, setStatistics] = useState(() => {

        const savedStatistics = localStorage.getItem('soulsound_statistics');

        if (savedStatistics) {
            return JSON.parse(savedStatistics);
        }

        return [
            {
                id: 1,
                title: 'Productos',
                value: 120,
                description: 'Productos registrados'
            },
            {
                id: 2,
                title: 'Ventas del día',
                value: 15,
                description: 'Ventas realizadas hoy'
            },
            {
                id: 3,
                title: 'Ingresos del mes',
                value: '$850.000',
                description: 'Total de ingresos'
            },
            {
                id: 4,
                title: 'Poco inventario',
                value: 8,
                description: 'Productos por reabastecer'
            }
        ];

    });

    // 2. Guardar los datos cuando cambien
    useEffect(() => {

        localStorage.setItem(
            'soulsound_statistics',
            JSON.stringify(statistics)
        );

    }, [statistics]);

    // 3. Agregar un producto
    function agregarProducto() {

        setStatistics((datosActuales) =>
            datosActuales.map((stat) =>
                stat.id === 1
                    ? { ...stat, value: stat.value + 1 }
                    : stat
            )
        );

    }

    return (
        <section className="dashboard">

            <div className="dashboard-header">
                <h2>Dashboard</h2>
                <p>Resumen general de SoulSound</p>
            </div>

            <button onClick={agregarProducto}>
                + Agregar producto
            </button>

            <div className="statistics-grid">

                {statistics.map((stat) => (
                    <StatCard
                        key={stat.id}
                        title={stat.title}
                        value={stat.value}
                        description={stat.description}
                    />
                ))}

            </div>

        </section>
    );
}

export default Dashboard;