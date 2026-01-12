import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const products = [
  { id: 1, name: "Zapatillas Running", description: "Ideales para correr" },
  { id: 2, name: "Zapatillas Training", description: "Para entrenamientos" },
  { id: 3, name: "Polera Deportiva", description: "Transpirable" },
  { id: 4, name: "Mancuernas", description: "Entrena fuerza" }
]

function ItemDetailContainer() {
  const { itemId } = useParams()
  const [item, setItem] = useState(null)

  useEffect(() => {
    const getItem = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products.find(p => p.id === Number(itemId)))
      }, 800)
    })

    getItem.then(res => setItem(res))
  }, [itemId])

  if (!item) return <p>Cargando...</p>

  return (
    <div>
      <h2>{item.name}</h2>
      <p>{item.description}</p>

      <button>Agregar al carrito</button>
    </div>
  )
}

export default ItemDetailContainer
