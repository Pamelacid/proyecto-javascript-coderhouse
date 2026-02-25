import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#eee' }}>
      <Link name="logo" to="/"><h2>Mi Tienda</h2></Link>
      
      <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none' }}>
        <li><Link to="/">Inicio</Link></li>
        {/* Estos links deben coincidir con tus categorías: "zapatillas", "ropa", "accesorios" */}
        <li><Link to="/category/zapatillas">Zapatillas</Link></li>
        <li><Link to="/category/ropa">Ropa</Link></li>
        <li><Link to="/category/accesorios">Accesorios</Link></li>
        <li><Link to="/cart">🛒 Carrito</Link></li>
      </ul>
    </nav>
  );
};

// ESTA ES LA LÍNEA QUE TE FALTA Y POR ESO DA ERROR:
export default Navbar;