import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, clear, removeItem } = useContext(CartContext);
    const [orderId, setOrderId] = useState(null); // Para guardar el ID de compra simulado

    // Datos del formulario
    const [buyer, setBuyer] = useState({
        name: '',
        phone: '',
        email: ''
    });

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handleCheckout = (e) => {
        e.preventDefault();
        // Aquí es donde luego conectarás con Firebase
        // Por ahora, simulamos una orden exitosa
        const idGenerado = Math.floor(Math.random() * 1000000);
        setOrderId(idGenerado);
        clear(); // Vaciamos el carrito tras la compra
    };

    // Si ya compró y tenemos un ID de orden
    if (orderId) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
                <h1>¡Gracias por tu compra! 🎉</h1>
                <p>Tu número de orden es: <strong>{orderId}</strong></p>
                <Link to="/">Volver a la tienda</Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>El carrito está vacío 🛒</h2>
                <Link to="/">Volver a la tienda</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', display: 'flex', gap: '50px' }}>
            {/* Lista de productos */}
            <div style={{ flex: 1 }}>
                <h2>Tu Carrito</h2>
                {cart.map(item => (
                    <div key={item.id} style={{ borderBottom: '1px solid #eee', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{item.name} (x{item.quantity})</span>
                        <span>${item.price * item.quantity}</span>
                        <button onClick={() => removeItem(item.id)}>X</button>
                    </div>
                ))}
                <h3>Total: ${total}</h3>
            </div>

            {/* Formulario de Checkout */}
            <div style={{ flex: 1, background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
                <h2>Datos de Envío</h2>
                <form onSubmit={handleCheckout}>
                    <input 
                        type="text" 
                        placeholder="Nombre completo" 
                        required 
                        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
                        onChange={(e) => setBuyer({...buyer, name: e.target.value})}
                    />
                    <input 
                        type="email" 
                        placeholder="Email" 
                        required 
                        style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
                        onChange={(e) => setBuyer({...buyer, email: e.target.value})}
                    />
                    <input 
                        type="tel" 
                        placeholder="Teléfono" 
                        required 
                        style={{ display: 'block', width: '100%', marginBottom: '20px', padding: '8px' }}
                        onChange={(e) => setBuyer({...buyer, phone: e.target.value})}
                    />
                    <button type="submit" style={{ width: '100%', padding: '10px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
                        Generar Orden de Compra
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Cart;