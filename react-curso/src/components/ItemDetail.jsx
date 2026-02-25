import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';
import ItemCount from './ItemCount'; // Importamos el contador

const ItemDetail = ({ item }) => {
    const [quantityAdded, setQuantityAdded] = useState(0);
    const { addItem } = useContext(CartContext);

    const handleOnAdd = (quantity) => {
        setQuantityAdded(quantity);
        addItem(item, quantity); // Ahora enviamos la cantidad elegida
    };

    return (
        <div style={{ padding: "20px", display: "flex", gap: "20px" }}>
            <img src={item.img} alt={item.name} style={{ width: "300px" }} />
            <div>
                <h1>{item.name}</h1>
                <p>Categoría: {item.category}</p>
                <p style={{ fontSize: "24px", fontWeight: "bold" }}>Precio: ${item.price}</p>
                
                {/* LÓGICA DE INTERCAMBIO: */}
                {quantityAdded > 0 ? (
                    <Link to="/cart" style={{ backgroundColor: "black", color: "white", padding: "10px", textDecoration: "none" }}>
                        Ir al carrito ({quantityAdded} unidades)
                    </Link>
                ) : (
                    <ItemCount stock={10} initial={1} onAdd={handleOnAdd} />
                )}
            </div>
        </div>
    );
};

export default ItemDetail;