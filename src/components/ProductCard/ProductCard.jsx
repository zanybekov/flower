import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from '../../context/CartContext';

function ProductCard({ id, name, desc, image, price }) {
  const { favorites, addToFavorites, removeFromFavorites, addToCart } = useCart();

  // Проверяем, есть ли товар в избранном
  const isFavorite = favorites.some(item => item.id === id);

  const toggleFavorite = (e) => {
    e.preventDefault();    // отменяем переход по ссылке
    e.stopPropagation();   // отменяем всплытие клика

    if (isFavorite) {
      removeFromFavorites(id);
    } else {
      addToFavorites({ id, name, desc, image, price });
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, desc, image, price });
  };

  return (
    <div className="card">
      <Link to={`/flower/${id}`} className="card-link">
        <img src={image} alt={name} />
        <h1>{name}</h1>
        <p>{desc}</p>
        <span>{price} сом</span>
      </Link>

      <div className="buttons">
        <button onClick={handleAddToCart}>В корзину</button>
        <img
          style={{ width: '30px', cursor: 'pointer' }}
          onClick={toggleFavorite}
          src={
            isFavorite
              ? 'https://cdn-icons-png.flaticon.com/512/833/833472.png' // красное сердечко
              : 'https://cdn-icons-png.flaticon.com/512/1077/1077035.png' // серое сердечко
          }
          alt="favorite"
          className="favorite-icon"
        />
      </div>

      <Link to={`/flower/${id}`}>Подробнее</Link>
    </div>
  );
}

export default ProductCard;
