import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ItemDetail from './ItemDetail';

const products = [
  { id: 1, name: "Zapatillas Running", category: "zapatillas", price: 100, img: "https://placehold.co/400" },
  { id: 2, name: "Zapatillas Training", category: "zapatillas", price: 120, img: "https://placehold.co/400" },
  { id: 3, name: "Polera Deportiva", category: "ropa", price: 50, img: "https://placehold.co/400" },
  { id: 4, name: "Mancuernas", category: "accesorios", price: 80, img: "https://placehold.co/400" }
];

const ItemDetailContainer = () => {
  const [item, setItem] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // Buscamos directamente sin promesas para probar
    const productFound = products.find((p) => String(p.id) === String(id));
    setItem(productFound);
  }, [id]);

  // Si después de buscar no hay nada, avisamos qué ID está llegando
  if (!item) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>No se encontró el producto</h2>
        <p>Estás intentando ver el ID: <strong>{id}</strong></p>
        <a href="/">Volver al inicio</a>
      </div>
    );
  }

  return <ItemDetail item={item} />;
};

export default ItemDetailContainer;
