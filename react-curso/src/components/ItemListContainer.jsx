import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Zapatillas Running", category: "zapatillas" },
  { id: 2, name: "Zapatillas Training", category: "zapatillas" },
  { id: 3, name: "Polera Deportiva", category: "ropa" },
  { id: 4, name: "Mancuernas", category: "accesorios" }
];

function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          resolve(products.filter((p) => p.category === categoryId));
        } else {
          resolve(products);
        }
      }, 800);
    });

    getProducts.then((res) => setItems(res));
  }, [categoryId]);

  return (
    <div>
      <h1>Tienda Deportiva</h1>

      <nav>
        <Link to="/">Todos</Link> |{" "}
        <Link to="/category/zapatillas">Zapatillas</Link> |{" "}
        <Link to="/category/ropa">Ropa</Link> |{" "}
        <Link to="/category/accesorios">Accesorios</Link>
      </nav>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - <Link to={`/item/${item.id}`}>Ver detalle</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ItemListContainer;