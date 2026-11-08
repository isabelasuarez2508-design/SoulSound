import { useState } from 'react';

function Contador() {

    const [numero, setNumero] = useState(0);

    return (
        <div>
            <h2>Productos: {numero}</h2>

            <button onClick={() => setNumero(numero + 1)}>
                Agregar producto
            </button>
        </div>
    );
}

export default Contador;