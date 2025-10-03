import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import basketImg from '../../images/basket.jpg';
import favoriteImg from '../../images/favorite.jpg';
import { useCart } from '../../context/CartContext'; // импортируем хук

function Header() {
  // Получаем данные из контекста
  const { cartItems, favorites } = useCart();

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-links">
          <Link className="li" to="/">Home</Link>
          <Link className="li" to="/about">About</Link>
          <Link className="li" to="/catalog">Catalog</Link>
          <Link className="li" to="/gallery">Gallery</Link>
          <Link className="li" to="/team">Team</Link>
          <Link className="li" to="/news">News</Link>
          <Link className="li" to="/contact">Contact</Link>
        </div>

        <div className="nav-controls">
          <Link className="li" to="/favorite" style={{ position: 'relative' }}>
            <img src={favoriteImg} alt="Favorites" />
            {favorites.length > 0 && (
              <span className="count-badge">{favorites.length}</span>
            )}
          </Link>

          <Link className="li" to="/basket" style={{ position: 'relative' }}>
            <img src={basketImg} alt="Cart" />
            {cartItems.length > 0 && (
              <span className="count-badge">{cartItems.length}</span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
