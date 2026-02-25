import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeItem, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return <h2>El carrito está vacío</h2>;
  }

  return (
    <div>
      <h2>Carrito de compras</h2>

      {cart.map((prod) => (
        <div key={prod.id}>
          <p>{prod.title}</p>
          <p>Cantidad: {prod.quantity}</p>
          <p>Precio: ${prod.price}</p>
          <button onClick={() => removeItem(prod.id)}>Eliminar</button>
        </div>
      ))}

      <h3>Total: ${totalPrice()}</h3>
      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
};

export default Cart;