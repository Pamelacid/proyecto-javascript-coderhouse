import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext"

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext)

  const [buyer, setBuyer] = useState({
    name: "",
    phone: "",
    email: ""
  })

  const handleChange = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const order = {
      buyer,
      items: cart,
      total: totalPrice()
    }

    console.log("ORDEN GENERADA:", order)

    clearCart()
    alert("Orden generada (luego la guardamos en Firebase)")
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="phone"
          name="phone"
          placeholder="Teléfono"
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">Crear orden</button>
      </form>
    </div>
  )
}

export default Checkout