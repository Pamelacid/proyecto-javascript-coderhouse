import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addItem = (item, quantity) => {
        if (isInCart(item.id)) {
            // Si ya está, sumamos la cantidad
            setCart(cart.map(prod => 
                prod.id === item.id 
                ? { ...prod, quantity: prod.quantity + quantity } 
                : prod
            ));
        } else {
            // Si es nuevo, lo agregamos
            setCart([...cart, { ...item, quantity }]);
        }
    };

    const isInCart = (id) => {
        return cart.some(prod => prod.id === id);
    };

    const clear = () => setCart([]);

    const removeItem = (id) => {
        setCart(cart.filter(prod => prod.id !== id));
    };

    return (
        <CartContext.Provider value={{ cart, addItem, removeItem, clear }}>
            {children}
        </CartContext.Provider>
    );
};