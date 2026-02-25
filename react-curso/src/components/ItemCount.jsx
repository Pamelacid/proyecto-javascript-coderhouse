import React, { useState } from 'react';

const ItemCount = ({ stock, initial, onAdd }) => {
    const [count, setCount] = useState(initial);

    const increment = () => {
        if (count < stock) {
            setCount(count + 1);
        }
    };

    const decrement = () => {
        if (count > 1) {
            setCount(count - 1);
        }
    };

    return (
        <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <button onClick={decrement} style={{ padding: '5px 15px' }}>-</button>
                <span style={{ fontSize: '20px' }}>{count}</span>
                <button onClick={increment} style={{ padding: '5px 15px' }}>+</button>
            </div>
            <button 
                onClick={() => onAdd(count)} 
                style={{ backgroundColor: '#007bff', color: 'white', padding: '10px 20px', border: 'none', cursor: 'pointer' }}
            >
                Agregar al carrito
            </button>
        </div>
    );
};

export default ItemCount;
